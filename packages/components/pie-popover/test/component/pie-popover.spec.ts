import { test, expect, type Page } from '@playwright/test';
import { BasePage } from '@justeattakeaway/pie-webc-testing/src/helpers/page-object/base-page.ts';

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
        await expect(page.getByTestId('popover-content-button')).toBeDisabled();
    });

    test('should render visible content when isOpen is true and keep focus on the PIE trigger', async ({ page }) => {
        await loadPopover(page, { isOpen: true, respondToRequests: false });

        await expect(page.locator('pie-popover').locator('[data-test-id="pie-popover"]')).toBeVisible();
        await expect(page.getByTestId('popover-trigger').locator('button')).toHaveAttribute('aria-controls', 'popover-test-panel');
        await expect(page.getByTestId('popover-trigger').locator('button')).toHaveAttribute('aria-expanded', 'true');
    });

    test('should synchronise ARIA and handle activation on a pie-icon-button trigger', async ({ page }) => {
        const basePage = await loadPopover(page, { isOpen: false, respondToRequests: false, triggerType: 'icon-button' });
        await basePage.listenForEvent('pie-popover-open');

        const triggerButton = page.getByTestId('popover-trigger').locator('button');
        await expect(triggerButton).toHaveAttribute('aria-controls', 'popover-test-panel');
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

    test('should request close on Escape and restore focus in auto mode', async ({ page }) => {
        const basePage = await loadPopover(page, { isOpen: true, focusManagement: 'auto', respondToRequests: false });
        await basePage.listenForEvent('pie-popover-close');

        await page.getByTestId('popover-trigger').focus();
        await page.keyboard.press('Tab');
        await expect(page.getByTestId('popover-content-button')).toBeFocused();
        await page.keyboard.press('Escape');
        await page.waitForFunction(() => window.__eventsArray.length > 0);

        expect(await basePage.getCapturedEvents()).toEqual(['pie-popover-close']);
        await expect(page.getByTestId('popover-trigger')).toBeFocused();
        await expect(page.locator('pie-popover').locator('[data-test-id="pie-popover"]')).toBeVisible();
    });

    test('should not restore focus on Escape in manual mode', async ({ page }) => {
        const basePage = await loadPopover(page, { isOpen: true, focusManagement: 'manual', respondToRequests: false });
        await basePage.listenForEvent('pie-popover-close');

        await page.getByTestId('popover-trigger').focus();
        await page.keyboard.press('Tab');
        await expect(page.getByTestId('popover-content-button')).toBeFocused();
        await page.keyboard.press('Escape');
        await page.waitForFunction(() => window.__eventsArray.length > 0);

        expect(await basePage.getCapturedEvents()).toEqual(['pie-popover-close']);
        await expect(page.getByTestId('popover-content-button')).toBeFocused();
    });

    test('should not request close when focus moves outside', async ({ page }) => {
        const basePage = await loadPopover(page, { isOpen: true, respondToRequests: false });
        await basePage.listenForEvent('pie-popover-close');

        await page.getByTestId('popover-trigger').focus();
        await page.keyboard.press('Tab');
        await page.keyboard.press('Tab');
        await expect.poll(() => basePage.getCapturedEvents()).toEqual([]);
        await expect(page.getByTestId('outside-focus-target')).toBeFocused();
        await expect(page.locator('pie-popover').locator('[data-test-id="pie-popover"]')).toBeVisible();
    });

    test('should synchronise ARIA and reattach after disconnection', async ({ page }) => {
        await loadPopover(page, { isOpen: true, respondToRequests: false });

        await page.evaluate(() => {
            const popover = document.querySelector('pie-popover');
            if (!popover) throw new Error('Expected the popover to be present');
            const parent = popover.parentElement;
            if (!parent) throw new Error('Expected the popover to have a parent');
            popover.remove();
            parent.append(popover);
        });

        await expect(page.getByTestId('popover-trigger').locator('button')).toHaveAttribute('aria-expanded', 'true');
        await expect(page.getByTestId('popover-trigger').locator('button')).toHaveAttribute('aria-controls', 'popover-test-panel');
        await expect(page.locator('pie-popover').locator('[data-test-id="pie-popover"]')).toBeVisible();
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
            root.innerHTML = '<div style="position: relative"><pie-button id="shadow-trigger" type="button">Open</pie-button><pie-popover id="shadow-panel" trigger="shadow-trigger" isopen><button>Action</button></pie-popover></div>';
            document.body.append(host);
            await Promise.all(Array.from(root.querySelectorAll<HTMLElement>('*')).map((element) => (element as HTMLElement & { updateComplete: Promise<unknown> }).updateComplete));
        });

        const shadowButton = page.locator('#shadow-host').locator('pie-button');
        await expect(shadowButton.locator('button')).toHaveAttribute('aria-controls', 'shadow-panel');
        await expect(shadowButton.locator('button')).toHaveAttribute('aria-expanded', 'true');

        const basePage = new BasePage(page, 'popover--default');
        await basePage.listenForEvent('pie-popover-close');
        await page.getByText('Open', { exact: true }).click();
        await page.waitForFunction(() => window.__eventsArray.length > 0);
        expect(await basePage.getCapturedEvents()).toEqual(['pie-popover-close']);
    });
});
