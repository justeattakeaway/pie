import type { Locator } from '@playwright/test';

export class PopoverComponent {
    readonly surface: Locator;

    constructor (readonly componentLocator: Locator) {
        this.surface = componentLocator.getByTestId('pie-popover');
    }
}
