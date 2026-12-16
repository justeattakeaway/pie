import { type Locator, type Page } from '@playwright/test';
import { BasePage } from '@justeattakeaway/pie-webc-testing/src/helpers/page-object/base-page.ts';

export class PieSkeletonButtonHeightParityPage extends BasePage {
    constructor (page: Page) {
        super(page, 'skeleton--button-height-parity');
    }

    /**
     * Returns the row holding the pill skeleton and the real pie-button for the given button size.
     */
    pairFor (size: string): Locator {
        return this.page.locator(`[data-button-pair="${size}"]`);
    }

    /**
     * Returns the row holding the responsive pill skeleton and the real responsive pie-button for
     * the given button size.
     */
    responsivePairFor (size: string): Locator {
        return this.page.locator(`[data-button-pair-responsive="${size}"]`);
    }
}
