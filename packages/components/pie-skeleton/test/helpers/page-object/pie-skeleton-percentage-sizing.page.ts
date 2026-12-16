import { type Locator, type Page } from '@playwright/test';
import { BasePage } from '@justeattakeaway/pie-webc-testing/src/helpers/page-object/base-page.ts';

export class PieSkeletonPercentageSizingPage extends BasePage {
    constructor (page: Page) {
        super(page, 'skeleton--percentage-sizing');
    }

    /**
     * Returns the skeleton inside the fixed-size container with the given case name.
     */
    skeletonIn (caseName: string): Locator {
        return this.page.locator(`[data-percentage-container="${caseName}"] [data-test-id="pie-skeleton"]`);
    }
}
