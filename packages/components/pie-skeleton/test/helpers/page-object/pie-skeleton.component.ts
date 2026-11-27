import { type Locator, type Page } from '@playwright/test';
import { skeleton } from './selectors.ts';

export class PieSkeletonComponent {
    readonly containerLocator: Locator;
    readonly lineLocator: Locator;
    readonly starLocator: Locator;

    constructor (page: Page) {
        this.containerLocator = page.getByTestId(skeleton.selectors.container.dataTestId);
        this.lineLocator = this.containerLocator.locator(skeleton.selectors.line.css);
        this.starLocator = this.containerLocator.locator(skeleton.selectors.star.css);
    }
}
