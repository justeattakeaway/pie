import type { Locator, Page } from '@playwright/test';
import { BasePage } from '@justeattakeaway/pie-webc-testing/src/helpers/page-object/base-page.ts';
import { PopoverComponent } from './pie-popover.component.ts';

export class PopoverPlacementPage extends BasePage {
    readonly popover: PopoverComponent;
    readonly anchor: Locator;
    readonly trigger: Locator;
    readonly triggerButton: Locator;
    readonly actions: Locator;
    readonly afterButton: Locator;

    constructor (page: Page) {
        super(page, 'popover--placement');
        this.popover = new PopoverComponent(page.locator('#placement-panel'));
        this.anchor = page.getByTestId('placement-anchor');
        this.trigger = page.getByTestId('placement-trigger');
        this.triggerButton = this.trigger.locator('button');
        this.actions = page.getByTestId('long-content-actions');
        this.afterButton = page.locator('#after-popover').locator('button');
    }

    contentButton (index: number): Locator {
        return this.page.getByTestId(`long-content-${index}`).locator('button');
    }
}
