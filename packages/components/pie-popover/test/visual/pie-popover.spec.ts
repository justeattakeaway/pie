import { test } from '@playwright/test';
import percySnapshot from '@percy/playwright';
import { BasePage } from '@justeattakeaway/pie-webc-testing/src/helpers/page-object/base-page.ts';

test.describe('PiePopover - Visual tests`', () => {
    test('should display the PiePopover component successfully', async ({ page }) => {
        const basePage = new BasePage(page, 'popover--default');
        await basePage.load();

        await percySnapshot(page, 'PiePopover - Visual Test');
    });
});
