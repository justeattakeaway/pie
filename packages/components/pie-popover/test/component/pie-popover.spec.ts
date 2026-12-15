import { test, expect, type Page } from '@playwright/test';
import { BasePage } from '@justeattakeaway/pie-webc-testing/src/helpers/page-object/base-page.ts';

const disableTriggerFocusDelegation = (page: Page, componentName: 'pie-button' | 'pie-icon-button') => page.addInitScript((targetName) => {
    const { attachShadow: nativeAttachShadow } = Element.prototype;

    Element.prototype.attachShadow = function attachShadowWithoutTriggerDelegation (options: ShadowRootInit): ShadowRoot {
        return nativeAttachShadow.call(this, this.localName === targetName
            ? { ...options, delegatesFocus: false }
            : options);
    };
}, componentName);

declare global {
    interface Window {
        __popoverEvents: Array<{
            bubbles: boolean;
            composed: boolean;
            constructor: string;
            hasDetail: boolean;
        }>;
    }
}

const loadPopover = async (page: Page, queries: Record<string, unknown> = {}) => {
    const basePage = new BasePage(page, 'popover--default');
    await basePage.load(queries);
    return basePage;
};

test.describe('PiePopover - Component tests', () => {
    test('should render the default slotted surface and remain closed by default', async ({ page }) => {
        await loadPopover(page, { respondToRequests: false });

        const popover = page.locator('pie-popover').locator('[data-test-id="pie-popover"]');
        await expect(popover).toBeHidden();
        await expect(popover).toHaveAttribute('aria-hidden', 'true');
        await expect(page.getByTestId('popover-content-button')).not.toBeVisible();
        await page.getByTestId('popover-content-button').locator('button').focus();
        await expect(page.getByTestId('popover-content-button').locator('button')).not.toBeFocused();
    });

    test('should render visible content when isOpen is true and keep focus on the PIE trigger', async ({ page }) => {
        await loadPopover(page, { isOpen: true, respondToRequests: false });

        await expect(page.locator('pie-popover').locator('[data-test-id="pie-popover"]')).toBeVisible();
        await expect.poll(() => page.getByTestId('popover-trigger').locator('button').evaluate((element) => element.ariaControlsElements?.[0]?.id)).toBe('popover-test-panel');
        await expect(page.getByTestId('popover-trigger').locator('button')).toHaveAttribute('aria-expanded', 'true');
    });

    test('should synchronise ARIA and handle activation on a pie-icon-button trigger', async ({ page }) => {
        const basePage = await loadPopover(page, { isOpen: false, respondToRequests: false, triggerType: 'icon-button' });
        await basePage.listenForEvent('pie-popover-open');

        const triggerButton = page.getByTestId('popover-trigger').locator('button');
        await expect.poll(() => triggerButton.evaluate((element) => element.ariaControlsElements?.[0]?.id)).toBe('popover-test-panel');
        await expect(triggerButton).toHaveAttribute('aria-expanded', 'false');
        await triggerButton.click();
        await page.waitForFunction(() => window.__eventsArray.length > 0);

        expect(await basePage.getCapturedEvents()).toEqual(['pie-popover-open']);
        await expect(triggerButton).toHaveAttribute('aria-expanded', 'false');
        await expect(page.locator('pie-popover').locator('[data-test-id="pie-popover"]')).toBeHidden();
    });

    test('should preserve keyboard activation and keep focus on the trigger when requesting open', async ({ page }) => {
        const basePage = await loadPopover(page, { respondToRequests: false });
        await basePage.listenForEvent('pie-popover-open');

        const triggerButton = page.getByTestId('popover-trigger').locator('button');
        await triggerButton.focus();
        await page.keyboard.press('Enter');
        await page.waitForFunction(() => window.__eventsArray.length > 0);

        expect(await basePage.getCapturedEvents()).toEqual(['pie-popover-open']);
        await expect(triggerButton).toBeFocused();
        await expect(page.locator('pie-popover').locator('[data-test-id="pie-popover"]')).toBeHidden();
    });

    test('should emit a composed open request on trigger activation without changing controlled state', async ({ page }) => {
        await loadPopover(page, { respondToRequests: false });
        await page.evaluate(() => {
            window.__popoverEvents = [];
            document.querySelector('pie-popover')?.addEventListener('pie-popover-open', (event) => {
                window.__popoverEvents.push({
                    bubbles: event.bubbles,
                    composed: event.composed,
                    constructor: event.constructor.name,
                    hasDetail: 'detail' in event,
                });
            });
        });

        await page.getByTestId('popover-trigger').click();
        await page.waitForFunction(() => window.__popoverEvents?.length > 0);

        const eventDetails = await page.evaluate(() => window.__popoverEvents);
        expect(eventDetails).toEqual([{
            bubbles: true,
            composed: true,
            constructor: 'Event',
            hasDetail: false,
        }]);
        await expect(page.locator('pie-popover').locator('[data-test-id="pie-popover"]')).toBeHidden();
    });

    test('should request close when the trigger is activated while open', async ({ page }) => {
        const basePage = await loadPopover(page, { isOpen: true, respondToRequests: false });
        await basePage.listenForEvent('pie-popover-close');

        await page.getByTestId('popover-trigger').click();
        await page.waitForFunction(() => window.__eventsArray.length > 0);

        expect(await basePage.getCapturedEvents()).toEqual(['pie-popover-close']);
        await expect(page.locator('pie-popover').locator('[data-test-id="pie-popover"]')).toBeVisible();
    });

    test('should request close on an outside interaction without closing on an internal control click', async ({ page }) => {
        const basePage = await loadPopover(page, { isOpen: true, respondToRequests: false });

        await basePage.listenForEvent('pie-popover-close');
        await page.getByTestId('popover-content-button').click();
        await expect.poll(() => basePage.getCapturedEvents()).toEqual([]);

        await page.mouse.click(10, 10);
        await page.waitForFunction(() => window.__eventsArray.length > 0);

        expect(await basePage.getCapturedEvents()).toEqual(['pie-popover-close']);
    });

    (['auto', 'manual'] as const).forEach((focusManagement) => {
        (['button', 'icon-button'] as const).forEach((triggerType) => {
            test(`should leave the closed ${triggerType} trigger focused on Escape in ${focusManagement} mode`, async ({ page }) => {
                const basePage = await loadPopover(page, {
                    isOpen: false, focusManagement, respondToRequests: false, triggerType,
                });
                await basePage.listenForEvent('pie-popover-close');
                const triggerButton = page.getByTestId('popover-trigger').locator('button');
                await expect(page.locator('pie-popover')).toHaveJSProperty('focusManagement', focusManagement);
                await triggerButton.focus();
                await expect(triggerButton).toBeFocused();

                await page.keyboard.press('Escape');

                await expect(triggerButton).toBeFocused();
                await expect(page.locator('pie-popover')).toHaveJSProperty('isOpen', false);
                expect(await basePage.getCapturedEvents()).toEqual([]);
            });
        });
    });

    test('should ignore Escape on a closed trigger when another popover is open', async ({ page }) => {
        const basePage = await loadPopover(page, { isOpen: false, respondToRequests: false });
        await page.evaluate(async () => {
            const trigger = document.createElement('pie-button');
            trigger.id = 'other-trigger';
            document.body.append(trigger);
            const popover = document.createElement('pie-popover');
            popover.id = 'other-popover';
            popover.trigger = trigger.id;
            popover.isOpen = true;
            document.body.append(popover);
            await popover.updateComplete;
        });
        await basePage.listenForEvent('pie-popover-close');
        const triggerButton = page.getByTestId('popover-trigger').locator('button');
        await triggerButton.focus();
        await page.keyboard.press('Escape');

        await expect(triggerButton).toBeFocused();
        await expect(page.locator('#other-popover')).toHaveJSProperty('isOpen', true);
        expect(await basePage.getCapturedEvents()).toEqual([]);
    });

    test('should ignore Escape as soon as the consumer closes the popover', async ({ page }) => {
        const basePage = await loadPopover(page, { isOpen: true, respondToRequests: false });
        await basePage.listenForEvent('pie-popover-close');
        const contentButton = page.getByTestId('popover-content-button').locator('button');
        await contentButton.focus();

        await page.evaluate(() => {
            const popover = document.querySelector('pie-popover');
            if (!popover) throw new Error('Expected the popover to be present');
            popover.isOpen = false;
            document.activeElement?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, composed: true }));
        });

        await expect(contentButton).not.toBeFocused();
        await expect(page.getByTestId('popover-trigger').locator('button')).not.toBeFocused();
        expect(await basePage.getCapturedEvents()).toEqual([]);
    });

    test('should request close on Escape when the open popover trigger is focused', async ({ page }) => {
        const basePage = await loadPopover(page, { isOpen: true, respondToRequests: false });
        await basePage.listenForEvent('pie-popover-close');
        const trigger = page.getByTestId('popover-trigger').locator('button');
        await trigger.focus();
        await page.keyboard.press('Escape');

        await expect(trigger).toBeFocused();
        expect(await basePage.getCapturedEvents()).toEqual(['pie-popover-close']);
    });

    test('should ignore Escape when focus is outside an open popover and its trigger', async ({ page }) => {
        const basePage = await loadPopover(page, { isOpen: true, respondToRequests: false });
        await basePage.listenForEvent('pie-popover-close');
        const outside = page.getByTestId('outside-focus-target').locator('button');
        await outside.focus();
        await page.keyboard.press('Escape');

        await expect(outside).toBeFocused();
        expect(await basePage.getCapturedEvents()).toEqual([]);
    });

    test('should request close on Escape and restore focus in auto mode', async ({ page }) => {
        const basePage = await loadPopover(page, { isOpen: true, focusManagement: 'auto', respondToRequests: false });
        await basePage.listenForEvent('pie-popover-close');

        await page.getByTestId('popover-trigger').focus();
        await page.keyboard.press('Tab');
        await expect(page.getByTestId('popover-content-button').locator('button')).toBeFocused();
        await page.keyboard.press('Escape');
        await page.waitForFunction(() => window.__eventsArray.length > 0);

        expect(await basePage.getCapturedEvents()).toEqual(['pie-popover-close']);
        await expect(page.getByTestId('popover-trigger').locator('button')).toBeFocused();
        await expect(page.locator('pie-popover').locator('[data-test-id="pie-popover"]')).toBeVisible();
    });

    test('should not restore focus on Escape in manual mode', async ({ page }) => {
        const basePage = await loadPopover(page, { isOpen: true, focusManagement: 'manual', respondToRequests: false });
        await basePage.listenForEvent('pie-popover-close');
        await expect(page.locator('pie-popover')).toHaveJSProperty('focusManagement', 'manual');

        await page.getByTestId('popover-trigger').focus();
        await page.keyboard.press('Tab');
        await expect(page.getByTestId('popover-content-button').locator('button')).toBeFocused();
        await page.keyboard.press('Escape');
        await page.waitForFunction(() => window.__eventsArray.length > 0);

        expect(await basePage.getCapturedEvents()).toEqual(['pie-popover-close']);
        await expect(page.getByTestId('popover-content-button').locator('button')).toBeFocused();
    });

    test('should not request close when focus moves outside', async ({ page }) => {
        const basePage = await loadPopover(page, { isOpen: true, respondToRequests: false });
        await basePage.listenForEvent('pie-popover-close');

        await page.getByTestId('popover-trigger').focus();
        await page.keyboard.press('Tab');
        await page.keyboard.press('Tab');
        await expect.poll(() => basePage.getCapturedEvents()).toEqual([]);
        await expect(page.getByTestId('outside-focus-target').locator('button')).toBeFocused();
        await expect(page.locator('pie-popover').locator('[data-test-id="pie-popover"]')).toBeVisible();
    });

    test('should synchronise ARIA and reattach after disconnection', async ({ page }) => {
        const basePage = await loadPopover(page, { isOpen: true, respondToRequests: false });

        await page.evaluate(() => {
            const popover = document.querySelector('pie-popover');
            if (!popover) throw new Error('Expected the popover to be present');
            const parent = popover.parentElement;
            if (!parent) throw new Error('Expected the popover to have a parent');
            popover.remove();
            parent.append(popover);
        });

        await expect(page.getByTestId('popover-trigger').locator('button')).toHaveAttribute('aria-expanded', 'true');
        await expect.poll(() => page.getByTestId('popover-trigger').locator('button').evaluate((element) => element.ariaControlsElements?.[0]?.id)).toBe('popover-test-panel');
        await expect(page.locator('pie-popover').locator('[data-test-id="pie-popover"]')).toBeVisible();

        await basePage.listenForEvent('pie-popover-close');
        await page.getByTestId('popover-trigger').locator('button').click();
        await page.waitForFunction(() => window.__eventsArray.length > 0);
        expect(await basePage.getCapturedEvents()).toEqual(['pie-popover-close']);

        await page.evaluate(() => { window.__eventsArray = []; });
        await page.getByTestId('popover-content-button').locator('button').focus();
        await expect(page.getByTestId('popover-content-button').locator('button')).toBeFocused();
        await page.keyboard.press('Escape');
        await page.waitForFunction(() => window.__eventsArray.length > 0);
        expect(await basePage.getCapturedEvents()).toEqual(['pie-popover-close']);
        await expect(page.getByTestId('popover-trigger').locator('button')).toBeFocused();
    });

    test('should restore the PIE trigger ARIA relationship after disconnection', async ({ page }) => {
        await loadPopover(page, { isOpen: true, respondToRequests: false });
        const trigger = page.getByTestId('popover-trigger');
        await expect.poll(() => trigger.locator('button').evaluate((element) => element.ariaControlsElements?.[0]?.id)).toBe('popover-test-panel');

        await page.locator('pie-popover').evaluate((element) => element.remove());

        await expect(trigger.locator('button')).toHaveAttribute('aria-expanded', 'true');
        await expect.poll(() => trigger.locator('button').evaluate((element) => element.ariaControlsElements?.length ?? 0)).toBe(0);
    });

    test('should use an ID reference for a native trigger', async ({ page }) => {
        await loadPopover(page, { respondToRequests: false });
        await page.evaluate(async () => {
            const link = document.createElement('a');
            link.id = 'native-trigger';
            link.href = '#native';
            link.textContent = 'Native trigger';
            document.body.append(link);
            const popover = document.querySelector('pie-popover') as HTMLElement & { trigger: string; updateComplete: Promise<unknown> };
            popover.trigger = link.id;
            await popover.updateComplete;
        });

        await expect(page.locator('#native-trigger')).toHaveAttribute('aria-controls', 'popover-test-panel');
        await expect(page.locator('#native-trigger')).toHaveAttribute('aria-expanded', 'false');
    });

    test('should omit the PIE trigger relationship when element references are unsupported', async ({ page }) => {
        await page.addInitScript(() => {
            delete (Element.prototype as Partial<Element>).ariaControlsElements;
        });
        await loadPopover(page, { isOpen: true, respondToRequests: false });
        const triggerButton = page.getByTestId('popover-trigger').locator('button');
        await expect(triggerButton).toHaveAttribute('aria-expanded', 'true');
        await expect(triggerButton).not.toHaveAttribute('aria-controls');
    });

    test('should update the PIE trigger relationship when the popover ID changes', async ({ page }) => {
        await loadPopover(page, { isOpen: true, respondToRequests: false });
        const triggerButton = page.getByTestId('popover-trigger').locator('button');
        await expect.poll(() => triggerButton.evaluate((element) => element.ariaControlsElements?.[0]?.id)).toBe('popover-test-panel');

        await page.locator('pie-popover').evaluate(async (element) => {
            const popover = element as HTMLElement & { updateComplete: Promise<unknown> };
            popover.id = '';
            await popover.updateComplete;
        });
        await expect.poll(() => triggerButton.evaluate((element) => element.ariaControlsElements?.length ?? 0)).toBe(0);

        await page.locator('pie-popover').evaluate(async (element) => {
            const popover = element as HTMLElement & { updateComplete: Promise<unknown> };
            popover.id = 'new-popover-id';
            await popover.updateComplete;
        });
        await expect.poll(() => triggerButton.evaluate((element) => element.ariaControlsElements?.[0]?.id)).toBe('new-popover-id');
    });

    test('should hide the slotted content and update the trigger when the consumer changes isOpen', async ({ page }) => {
        await loadPopover(page, { respondToRequests: false });

        await page.evaluate(async () => {
            const popover = document.querySelector('pie-popover') as (HTMLElement & { isOpen: boolean; updateComplete: Promise<unknown> }) | null;
            if (!popover) throw new Error('Expected the popover to be present');
            popover.isOpen = true;
            await popover.updateComplete;
        });

        await expect(page.locator('pie-popover').locator('[data-test-id="pie-popover"]')).toBeVisible();
        await expect(page.getByTestId('popover-trigger').locator('button')).toHaveAttribute('aria-expanded', 'true');

        await page.evaluate(async () => {
            const popover = document.querySelector('pie-popover') as (HTMLElement & { isOpen: boolean; updateComplete: Promise<unknown> }) | null;
            if (!popover) throw new Error('Expected the popover to be present');
            popover.isOpen = false;
            await popover.updateComplete;
        });

        await expect(page.locator('pie-popover').locator('[data-test-id="pie-popover"]')).toBeHidden();
        await expect(page.getByTestId('popover-trigger').locator('button')).toHaveAttribute('aria-expanded', 'false');
    });

    test('should resolve a trigger from the popover host shadow root', async ({ page }) => {
        await loadPopover(page, { respondToRequests: false });
        await page.evaluate(async () => {
            const host = document.createElement('div');
            host.id = 'shadow-host';
            const root = host.attachShadow({ mode: 'open' });
            root.innerHTML = '<div style="position: relative"><pie-button id="shadow-trigger" type="button">Open</pie-button><pie-popover id="shadow-panel" trigger="shadow-trigger" isopen><pie-button type="button">Action</pie-button></pie-popover></div>';
            document.body.append(host);
            await Promise.all(Array.from(root.querySelectorAll<HTMLElement>('*')).map((element) => (element as HTMLElement & { updateComplete: Promise<unknown> }).updateComplete));
        });

        const shadowButton = page.locator('#shadow-host').locator('#shadow-trigger');
        await expect.poll(() => shadowButton.locator('button').evaluate((element) => element.ariaControlsElements?.[0]?.id)).toBe('shadow-panel');
        await expect(shadowButton.locator('button')).toHaveAttribute('aria-expanded', 'true');

        const basePage = new BasePage(page, 'popover--default');
        await basePage.listenForEvent('pie-popover-close');
        await page.getByText('Open', { exact: true }).click();
        await page.waitForFunction(() => window.__eventsArray.length > 0);
        expect(await basePage.getCapturedEvents()).toEqual(['pie-popover-close']);
    });

    // Nuxt SSR can hydrate trigger shadow roots without focus delegation, so verify Escape restores focus inside each PIE trigger.
    test.describe('Escape focus restoration when delegation is unavailable', () => {
        (['pie-button', 'pie-icon-button'] as const).forEach((triggerTag) => {
            test(`should return focus to the internal control of ${triggerTag}`, async ({ page }) => {
                const basePage = new BasePage(page, 'popover--default');
                await disableTriggerFocusDelegation(page, triggerTag);
                await basePage.load({
                    isOpen: false,
                    respondToRequests: true,
                    triggerType: triggerTag === 'pie-button' ? 'button' : 'icon-button',
                });
                const trigger = page.getByTestId('popover-trigger');
                const internalTrigger = trigger.locator('button');
                const popover = page.locator('pie-popover');
                const contentButton = page.getByTestId('popover-content-button').locator('button');

                await expect.poll(() => trigger.evaluate((element) => element.shadowRoot?.delegatesFocus)).toBe(false);
                await basePage.freezeAnimations();
                await internalTrigger.click();
                await expect(popover).toHaveJSProperty('isOpen', true);
                await contentButton.focus();
                await expect(contentButton).toBeFocused();

                await basePage.listenForEvent('pie-popover-close');
                await page.keyboard.press('Escape');
                await page.waitForFunction(() => window.__eventsArray.length > 0);

                expect(await basePage.getCapturedEvents()).toEqual(['pie-popover-close']);
                await expect(internalTrigger).toBeFocused();
                await expect(popover).toHaveJSProperty('isOpen', false);
            });
        });
    });
});
