import type { Locator, Page } from '@playwright/test';
import { BasePage } from '@justeattakeaway/pie-webc-testing/src/helpers/page-object/base-page.ts';
import { PopoverComponent } from './pie-popover.component.ts';

export class PopoverInstancesPage extends BasePage {
    readonly first: PopoverComponent;
    readonly second: PopoverComponent;
    readonly triggerA: Locator;
    readonly triggerB: Locator;
    readonly contentB: Locator;
    readonly contentBButton: Locator;
    readonly outside: Locator;
    readonly shadowTrigger: Locator;
    readonly shadowContent: Locator;
    readonly specialTrigger: Locator;

    constructor (page: Page) {
        super(page, 'popover--default');
        this.first = new PopoverComponent(page.locator('#panel-a'));
        this.second = new PopoverComponent(page.locator('#panel-b'));
        this.triggerA = page.locator('#trigger-a');
        this.triggerB = page.locator('#trigger-b');
        this.contentB = page.locator('#content-b');
        this.contentBButton = this.contentB.locator('button');
        this.outside = page.locator('#outside');
        this.shadowTrigger = page.locator('#shadow-instance').locator('#shadow-trigger');
        this.shadowContent = page.locator('#shadow-instance').locator('#shadow-content');
        this.specialTrigger = page.locator('[id="trigger:with.special[characters]"]');
    }
}
