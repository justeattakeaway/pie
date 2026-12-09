import { type Locator, type Page } from '@playwright/test';
import { BasePage } from '@justeattakeaway/pie-webc-testing/src/helpers/page-object/base-page.ts';

export class PieSkeletonStarMinWidthPage extends BasePage {
    readonly hostLocator: Locator;
    readonly starLocator: Locator;

    constructor (page: Page) {
        super(page, 'skeleton--star-min-width');
        this.hostLocator = page.locator('[data-star-min-width]');
        this.starLocator = this.hostLocator.locator('.c-skeleton-star');
    }

    /**
     * Returns the skeleton's inner star row element.
     */
    get starRowLocator (): Locator {
        return this.hostLocator.locator('[data-test-id="pie-skeleton"]');
    }
}
