import { test } from '@playwright/test';
import percySnapshot from '@percy/playwright';
import { BasePage } from '@justeattakeaway/pie-webc-testing/src/helpers/page-object/base-page.ts';

test.describe('PiePopover - Visual tests', () => {
    test('should display the closed PiePopover and trigger successfully', async ({ page }) => {
        const basePage = new BasePage(page, 'popover--default');
        await basePage.load({ respondToRequests: false });

        await percySnapshot(page, 'PiePopover - Closed');
    });

    test('should display the open PiePopover surface successfully', async ({ page }) => {
        const basePage = new BasePage(page, 'popover--default');
        await basePage.load({ isOpen: true, respondToRequests: false });

        await percySnapshot(page, 'PiePopover - Open');
    });
});
