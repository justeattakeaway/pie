import { test, expect } from '@justeattakeaway/pie-webc-testing/src/playwright/playwright-fixtures.ts';
import { PopoverDefaultPage } from '../helpers/page-object/pie-popover-default.page.ts';
import { PopoverPlacementPage } from '../helpers/page-object/pie-popover-placement.page.ts';

test.describe('PiePopover - Accessibility tests', () => {
    test('a11y - should test the PiePopover component WCAG compliance', async ({ page, makeAxeBuilder }) => {
        // Arrange
        const basePage = new PopoverDefaultPage(page);

        await basePage.load({ respondToRequests: false });

        // Act
        const results = await makeAxeBuilder().analyze();

        expect(results.violations).toEqual([]);
    });

    test('a11y - should test the open PiePopover and its interactive content', async ({ page, makeAxeBuilder }) => {
        const basePage = new PopoverDefaultPage(page);

        await basePage.load({ isOpen: true, respondToRequests: false });

        const results = await makeAxeBuilder().analyze();

        expect(results.violations).toEqual([]);
    });

    test('a11y - should test the open PiePopover with an icon button trigger', async ({ page, makeAxeBuilder }) => {
        const basePage = new PopoverDefaultPage(page);
        await basePage.load({ isOpen: true, respondToRequests: false, triggerType: 'icon-button' });

        const results = await makeAxeBuilder().analyze();
        expect(results.violations).toEqual([]);
    });

    test('a11y - should test constrained interactive content', async ({ page, makeAxeBuilder }) => {
        const basePage = new PopoverPlacementPage(page);
        await basePage.load({ position: 'top-end' });
        await basePage.contentButton(9).focus();
        const results = await makeAxeBuilder().analyze();
        expect(results.violations).toEqual([]);
    });
});
