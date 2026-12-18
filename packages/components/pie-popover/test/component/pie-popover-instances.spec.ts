import { test, expect, type Page } from '@playwright/test';
import { PopoverInstancesPage } from '../helpers/page-object/pie-popover-instances.page.ts';

const setup = async (page: Page, nested = false, focusManagement: 'auto' | 'manual' = 'auto') => {
    const instancesPage = new PopoverInstancesPage(page);
    await instancesPage.load({ respondToRequests: false });
    await page.evaluate(async ({ nested: isNested, focusManagement: mode }) => {
        const fixture = document.createElement('div');
        fixture.id = 'instance-fixture';
        fixture.innerHTML = isNested
            ? '<a id="trigger-a" href="#a">A</a><pie-popover id="panel-a" trigger="trigger-a"><a id="trigger-b" href="#b">B</a><pie-popover id="panel-b" trigger="trigger-b"><pie-button id="content-b" type="button">Content B</pie-button></pie-popover><pie-button id="content-a" type="button">Content A</pie-button></pie-popover><pie-button id="outside" type="button">Outside</pie-button>'
            : '<a id="trigger-a" href="#a">A</a><pie-popover id="panel-a" trigger="trigger-a"><pie-button id="content-a" type="button">Content A</pie-button></pie-popover><a id="trigger-b" href="#b">B</a><pie-popover id="panel-b" trigger="trigger-b"><pie-button id="content-b" type="button">Content B</pie-button></pie-popover><pie-button id="outside" type="button">Outside</pie-button>';
        fixture.addEventListener('click', (event) => {
            if (event.target instanceof HTMLAnchorElement) event.preventDefault();
        });
        document.body.append(fixture);
        const popovers = Array.from(fixture.querySelectorAll('pie-popover'));
        popovers.forEach((popover) => {
            popover.focusManagement = mode;
            popover.isOpen = true;
        });
        await Promise.all(popovers.map((popover) => popover.updateComplete));
        window.__eventsArray = [];
        fixture.addEventListener('pie-popover-close', (event) => {
            window.__eventsArray.push((event.target as HTMLElement).id);
        });
    }, { nested, focusManagement });
    return instancesPage;
};

test.describe('PiePopover - instance isolation', () => {
    test('should not close another open popover when interacting with a trigger or content', async ({ page }) => {
        const instancesPage = await setup(page);
        await instancesPage.triggerB.click();
        expect(await page.evaluate(() => window.__eventsArray)).toEqual(['panel-b']);
        await page.evaluate(() => { window.__eventsArray = []; });
        await instancesPage.contentB.click();
        expect(await page.evaluate(() => window.__eventsArray)).toEqual([]);
        await expect(instancesPage.first.componentLocator).toHaveJSProperty('isOpen', true);
    });

    test('should request closure independently for all popovers on a genuinely outside click', async ({ page }) => {
        const instancesPage = await setup(page);
        await instancesPage.outside.click();
        expect((await page.evaluate(() => window.__eventsArray)).sort()).toEqual(['panel-a', 'panel-b']);
    });

    (['auto', 'manual'] as const).forEach((mode) => {
        test(`should only request closure of the innermost nested popover on Escape in ${mode} mode`, async ({ page }) => {
            const instancesPage = await setup(page, true, mode);
            await instancesPage.contentBButton.focus();
            await page.keyboard.press('Escape');
            expect(await page.evaluate(() => window.__eventsArray)).toEqual(['panel-b']);
            if (mode === 'auto') await expect(instancesPage.triggerB).toBeFocused();
            else await expect(instancesPage.contentBButton).toBeFocused();
            await expect(instancesPage.first.componentLocator).toHaveJSProperty('isOpen', true);
        });
    });

    test('should not request outer closure when interacting with a nested trigger or content', async ({ page }) => {
        const instancesPage = await setup(page, true);
        await instancesPage.triggerB.click();
        expect(await page.evaluate(() => window.__eventsArray)).toEqual(['panel-b']);
        await page.evaluate(() => { window.__eventsArray = []; });
        await instancesPage.contentB.click();
        expect(await page.evaluate(() => window.__eventsArray)).toEqual([]);
    });

    test('should identify the originating popover in events received by an ancestor', async ({ page }) => {
        await setup(page, true);
        const events = await page.evaluate(() => {
            const outer = document.querySelector('#panel-a');
            const seen: Array<{ target: string; currentTarget: string }> = [];
            outer?.addEventListener('pie-popover-close', (event) => {
                seen.push({ target: (event.target as HTMLElement).id, currentTarget: (event.currentTarget as HTMLElement).id });
            });
            const content = document.querySelector<HTMLElement>('#content-b');
            content?.focus();
            content?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, composed: true }));
            return seen;
        });
        expect(events).toEqual([{ target: 'panel-b', currentTarget: 'panel-a' }]);
    });

    test('should isolate popovers in separate open shadow roots', async ({ page }) => {
        const instancesPage = await setup(page);
        await page.evaluate(async () => {
            const host = document.createElement('div');
            host.id = 'shadow-instance';
            const root = host.attachShadow({ mode: 'open' });
            root.innerHTML = '<a id="shadow-trigger" href="#shadow">Shadow trigger</a><pie-popover id="shadow-panel" trigger="shadow-trigger"><pie-button id="shadow-content" type="button">Shadow content</pie-button></pie-popover>';
            root.addEventListener('click', (event) => {
                if (event.target instanceof HTMLAnchorElement) event.preventDefault();
            });
            document.body.append(host);
            const popover = root.querySelector('pie-popover');
            if (!popover) throw new Error('Expected shadow popover');
            popover.isOpen = true;
            await popover.updateComplete;
            window.__eventsArray = [];
        });
        await instancesPage.shadowContent.click();
        expect(await page.evaluate(() => window.__eventsArray)).toEqual([]);
        await instancesPage.shadowTrigger.click();
        expect(await page.evaluate(() => window.__eventsArray)).toEqual([]);
        await expect(instancesPage.first.componentLocator).toHaveJSProperty('isOpen', true);
        await expect(instancesPage.second.componentLocator).toHaveJSProperty('isOpen', true);
    });

    test('should keep the owner of a shared trigger until it disconnects', async ({ page }) => {
        const instancesPage = await setup(page);
        const warning = page.waitForEvent('console', (message) => message.type() === 'warning' && message.text().includes('already associated'));
        await instancesPage.second.componentLocator.evaluate(async (element) => {
            const popover = element as HTMLElement & { trigger: string; updateComplete: Promise<unknown> };
            popover.trigger = 'trigger-a';
            await popover.updateComplete;
        });
        await warning;
        await expect(instancesPage.triggerA).toHaveAttribute('aria-controls', 'panel-a');
        await instancesPage.triggerA.click();
        expect(await page.evaluate(() => window.__eventsArray)).toEqual(['panel-a']);

        await instancesPage.first.componentLocator.evaluate((element) => element.remove());
        await expect(instancesPage.triggerA).toHaveAttribute('aria-controls', 'panel-b');
        await page.evaluate(() => { window.__eventsArray = []; });
        await instancesPage.triggerA.click();
        expect(await page.evaluate(() => window.__eventsArray)).toEqual(['panel-b']);
    });

    test('should release a trigger when its waiting popover changes trigger or disconnects', async ({ page }) => {
        const instancesPage = await setup(page);
        await instancesPage.second.componentLocator.evaluate(async (element) => {
            const popover = element as HTMLElement & { trigger: string; updateComplete: Promise<unknown> };
            popover.trigger = 'trigger-a';
            await popover.updateComplete;
            popover.trigger = 'trigger-b';
            await popover.updateComplete;
        });
        await expect(instancesPage.triggerA).toHaveAttribute('aria-controls', 'panel-a');
        await expect(instancesPage.triggerB).toHaveAttribute('aria-controls', 'panel-b');
        await instancesPage.first.componentLocator.evaluate((element) => element.remove());
        await expect(instancesPage.triggerB).toHaveAttribute('aria-controls', 'panel-b');
        await instancesPage.second.componentLocator.evaluate((element) => element.remove());
        await expect(instancesPage.triggerB).not.toHaveAttribute('aria-controls');
    });

    test('should transfer ownership when the owner changes trigger', async ({ page }) => {
        const instancesPage = await setup(page);
        await instancesPage.second.componentLocator.evaluate(async (element) => {
            const popover = element as HTMLElement & { trigger: string; updateComplete: Promise<unknown> };
            popover.trigger = 'trigger-a';
            await popover.updateComplete;
        });
        await instancesPage.first.componentLocator.evaluate(async (element) => {
            const popover = element as HTMLElement & { trigger: string; updateComplete: Promise<unknown> };
            popover.trigger = 'trigger-b';
            await popover.updateComplete;
        });
        await expect(instancesPage.triggerA).toHaveAttribute('aria-controls', 'panel-b');
        await expect(instancesPage.triggerB).toHaveAttribute('aria-controls', 'panel-a');
    });

    test('should not transfer ownership to a disconnected waiting popover', async ({ page }) => {
        const instancesPage = await setup(page);
        await instancesPage.second.componentLocator.evaluate(async (element) => {
            const popover = element as HTMLElement & { trigger: string; updateComplete: Promise<unknown> };
            popover.trigger = 'trigger-a';
            await popover.updateComplete;
            popover.remove();
        });
        await instancesPage.first.componentLocator.evaluate((element) => element.remove());
        await expect(instancesPage.triggerA).not.toHaveAttribute('aria-controls');
    });

    test('should resolve trigger IDs containing CSS selector characters', async ({ page }) => {
        const instancesPage = await setup(page);
        await instancesPage.triggerA.evaluate((element) => { element.id = 'trigger:with.special[characters]'; });
        await instancesPage.first.componentLocator.evaluate(async (element) => {
            const popover = element as HTMLElement & { trigger: string; updateComplete: Promise<unknown> };
            popover.trigger = 'trigger:with.special[characters]';
            await popover.updateComplete;
        });
        await expect(instancesPage.specialTrigger).toHaveAttribute('aria-controls', 'panel-a');
    });
});
