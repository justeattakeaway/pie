import { type Locator, type Page } from '@playwright/test';
import { BasePage } from '@justeattakeaway/pie-webc-testing/src/helpers/page-object/base-page.ts';

export class PieSkeletonFlexRowPage extends BasePage {
    readonly skeletonRowLocator: Locator;
    readonly divRowLocator: Locator;

    constructor (page: Page) {
        super(page, 'skeleton--flex-row');
        this.skeletonRowLocator = page.locator('[data-flex-row="skeleton"]');
        this.divRowLocator = page.locator('[data-flex-row="div"]');
    }

    /**
     * Returns the skeleton host (the flex item) for the given case name.
     */
    hostIn (caseName: string): Locator {
        return this.page.locator(`[data-flex-row-case="${caseName}"]`);
    }
}
