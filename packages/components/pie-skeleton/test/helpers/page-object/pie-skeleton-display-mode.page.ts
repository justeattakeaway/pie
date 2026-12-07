import { type Locator, type Page } from '@playwright/test';
import { BasePage } from '@justeattakeaway/pie-webc-testing/src/helpers/page-object/base-page.ts';

export class PieSkeletonDisplayModePage extends BasePage {
    constructor (page: Page, mode: string) {
        super(page, `skeleton--display-mode-${mode}`);
    }

    /**
     * Returns the container using the display mode for the given variant.
     */
    containerFor (variant: string): Locator {
        return this.page.locator(`[data-mode-container="${variant}"]`);
    }

    /**
     * Returns a skeleton host for the given variant. `kind` is `fixed` or `percent` for the box,
     * text and pill variants; omit it for the circle and star shapes.
     */
    hostFor (variant: string, kind?: string): Locator {
        return this.page.locator(`[data-mode-shape="${kind ? `${variant}-${kind}` : variant}"]`);
    }

    /**
     * Returns a skeleton's inner shape element for the given variant.
     */
    innerFor (variant: string, kind?: string): Locator {
        return this.hostFor(variant, kind).locator('[data-test-id="pie-skeleton"]');
    }
}
