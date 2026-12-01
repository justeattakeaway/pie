import { type Locator, type Page } from '@playwright/test';
import { BasePage } from '@justeattakeaway/pie-webc-testing/src/helpers/page-object/base-page.ts';

export class PieSkeletonAccessibleLoadingRegionPage extends BasePage {
    readonly regionLocator: Locator;
    readonly messageLocator: Locator;
    readonly skeletonContentLocator: Locator;
    readonly loadedContentLocator: Locator;
    readonly loadButtonLocator: Locator;

    constructor (page: Page) {
        super(page, 'skeleton--accessible-loading-region');
        this.regionLocator = page.locator('[data-loading-region]');
        this.messageLocator = this.regionLocator.locator('[data-loading-message]');
        this.skeletonContentLocator = this.regionLocator.locator('[data-skeleton-content]');
        this.loadedContentLocator = this.regionLocator.locator('[data-loaded-content]');
        this.loadButtonLocator = page.locator('[data-load-button]');
    }
}
