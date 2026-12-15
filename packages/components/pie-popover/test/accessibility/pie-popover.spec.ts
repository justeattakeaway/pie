import { test, expect } from '@justeattakeaway/pie-webc-testing/src/playwright/playwright-fixtures.ts';
import { BasePage } from '@justeattakeaway/pie-webc-testing/src/helpers/page-object/base-page.ts';

test.describe('PiePopover - Accessibility tests', () => {
    test('a11y - should test the PiePopover component WCAG compliance', async ({ page, makeAxeBuilder }) => {
        // Arrange
        const basePage = new BasePage(page, 'popover--default');

        await basePage.load({ respondToRequests: false });

        // Act
        const results = await makeAxeBuilder().analyze();

        expect(results.violations).toEqual([]);
    });

    test('a11y - should test the open PiePopover and its interactive content', async ({ page, makeAxeBuilder }) => {
        const basePage = new BasePage(page, 'popover--default');

        await basePage.load({ isOpen: true, respondToRequests: false });

        const results = await makeAxeBuilder().analyze();

        expect(results.violations).toEqual([]);
    });

    test('a11y - should test the open PiePopover with an icon button trigger', async ({ page, makeAxeBuilder }) => {
        const basePage = new BasePage(page, 'popover--default');
        await basePage.load({ isOpen: true, respondToRequests: false, triggerType: 'icon-button' });

        const results = await makeAxeBuilder().analyze();
        expect(results.violations).toEqual([]);
    });

    test('a11y - should test constrained interactive content', async ({ page, makeAxeBuilder }) => {
        const basePage = new BasePage(page, 'popover--placement');
        await basePage.load({ position: 'top-end' });
        await page.getByTestId('long-content-9').locator('button').focus();
        const results = await makeAxeBuilder().analyze();
        expect(results.violations).toEqual([]);
    });
});
