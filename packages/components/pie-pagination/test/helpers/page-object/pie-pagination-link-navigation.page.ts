import { type Page } from '@playwright/test';
import { BasePage } from '@justeattakeaway/pie-webc-testing/src/helpers/page-object/base-page.ts';
import { PaginationComponent } from './pie-pagination.component.ts';

export class PaginationLinkNavigationPage extends BasePage {
    readonly paginationComponent: PaginationComponent;

    constructor (page: Page) {
        super(page, 'pagination--link-mode-navigation');
        this.paginationComponent = new PaginationComponent(page);
    }
}
