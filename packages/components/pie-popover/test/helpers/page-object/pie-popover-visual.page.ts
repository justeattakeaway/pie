import type { Locator, Page } from '@playwright/test';
import { BasePage } from '@justeattakeaway/pie-webc-testing/src/helpers/page-object/base-page.ts';
import { PopoverComponent } from './pie-popover.component.ts';

export class PopoverVisualPage extends BasePage {
    readonly popover: PopoverComponent;
    readonly anchor: Locator;
    readonly trigger: Locator;
    readonly triggerButton: Locator;
    readonly actions: Locator;

    constructor (page: Page) {
        super(page, 'popover--visual');
        this.popover = new PopoverComponent(page.locator('#visual-panel'));
        this.anchor = page.getByTestId('visual-anchor');
        this.trigger = page.getByTestId('visual-trigger');
        this.triggerButton = this.trigger.locator('button');
        this.actions = page.getByTestId('visual-actions');
    }

    optionButton (index: number): Locator {
        return this.page.getByTestId(`visual-option-${index}`).locator('button');
    }
}
