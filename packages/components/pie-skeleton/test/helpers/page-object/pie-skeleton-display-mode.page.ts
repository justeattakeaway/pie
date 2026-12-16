import { type Locator, type Page } from '@playwright/test';
import { BasePage } from '@justeattakeaway/pie-webc-testing/src/helpers/page-object/base-page.ts';

export class PieSkeletonDisplayModePage extends BasePage {
    constructor (page: Page, mode: string) {
        super(page, `skeleton--display-mode-${mode}`);
    }

    /**
     * Returns the container using the display mode for the given shape.
     */
    containerFor (shape: string): Locator {
        return this.page.locator(`[data-mode-container="${shape}"]`);
    }

    /**
     * Returns a skeleton host for the given shape. `kind` is `fixed` or `percent` for the box,
     * text and pill shapes; omit it for the circle and star shapes.
     */
    hostFor (shape: string, kind?: string): Locator {
        return this.page.locator(`[data-mode-shape="${kind ? `${shape}-${kind}` : shape}"]`);
    }

    /**
     * Returns a skeleton's inner shape element for the given shape.
     */
    innerFor (shape: string, kind?: string): Locator {
        return this.hostFor(shape, kind).locator('[data-test-id="pie-skeleton"]');
    }
}
