import type { Locator, Page } from '@playwright/test';
import { BasePage } from '@justeattakeaway/pie-webc-testing/src/helpers/page-object/base-page.ts';
import { PopoverComponent } from './pie-popover.component.ts';

export class PopoverDefaultPage extends BasePage {
    readonly popover: PopoverComponent;
    readonly trigger: Locator;
    readonly triggerButton: Locator;
    readonly content: Locator;
    readonly contentButton: Locator;
    readonly outsideButton: Locator;
    readonly otherPopover: Locator;
    readonly nativeTrigger: Locator;
    readonly shadowTriggerButton: Locator;

    constructor (page: Page) {
        super(page, 'popover--default');
        this.popover = new PopoverComponent(page.locator('pie-popover'));
        this.trigger = page.getByTestId('popover-trigger');
        this.triggerButton = this.trigger.locator('button');
        this.content = page.getByTestId('popover-content-button');
        this.contentButton = this.content.locator('button');
        this.outsideButton = page.getByTestId('outside-focus-target').locator('button');
        this.otherPopover = page.locator('#other-popover');
        this.nativeTrigger = page.locator('#native-trigger');
        this.shadowTriggerButton = page.locator('#shadow-host').locator('#shadow-trigger').locator('button');
    }
}
