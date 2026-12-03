import { type Locator, type Page } from '@playwright/test';
import { BasePage } from '@justeattakeaway/pie-webc-testing/src/helpers/page-object/base-page.ts';

export class PieSkeletonFlexSizingPage extends BasePage {
    readonly containerLocator: Locator;

    constructor (page: Page) {
        super(page, 'skeleton--flex-sizing');
        this.containerLocator = page.locator('[data-flex-container]');
    }

    /**
     * Returns the skeleton inside the flex container with the given case name.
     */
    skeletonIn (caseName: string): Locator {
        return this.page.locator(`[data-flex-case="${caseName}"] [data-test-id="pie-skeleton"]`);
    }

    /**
     * Returns the skeleton host element (the flex item) for the given case name.
     */
    hostIn (caseName: string): Locator {
        return this.page.locator(`[data-flex-case="${caseName}"]`);
    }
}
