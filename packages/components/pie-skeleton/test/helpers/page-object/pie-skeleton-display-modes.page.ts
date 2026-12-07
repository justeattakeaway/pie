import { type Locator, type Page } from '@playwright/test';
import { BasePage } from '@justeattakeaway/pie-webc-testing/src/helpers/page-object/base-page.ts';

export class PieSkeletonDisplayModesPage extends BasePage {
    constructor (page: Page) {
        super(page, 'skeleton--display-modes');
    }

    /**
     * Returns the container for the given display mode.
     */
    containerFor (mode: string): Locator {
        return this.page.locator(`[data-display-mode="${mode}"]`);
    }

    /**
     * Returns the skeleton host for the given display mode and shape.
     */
    hostIn (mode: string, shape: string): Locator {
        return this.page.locator(`[data-display-mode-shape="${mode}-${shape}"]`);
    }

    /**
     * Returns the skeleton's inner shape element for the given display mode and shape.
     */
    innerIn (mode: string, shape: string): Locator {
        return this.hostIn(mode, shape).locator('[data-test-id="pie-skeleton"]');
    }
}
