import { type Page } from '@playwright/test';
import { BasePage } from '@justeattakeaway/pie-webc-testing/src/helpers/page-object/base-page.ts';
import { PieSkeletonComponent } from './pie-skeleton.component.ts';

export class PieSkeletonDefaultPage extends BasePage {
    readonly skeletonComponent: PieSkeletonComponent;

    constructor (page: Page) {
        super(page, 'skeleton--default');
        this.skeletonComponent = new PieSkeletonComponent(page);
    }
}
