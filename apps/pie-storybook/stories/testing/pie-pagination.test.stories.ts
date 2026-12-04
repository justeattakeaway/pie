import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { type Meta } from '@storybook/web-components';

import '@justeattakeaway/pie-webc/components/pagination';
import {
    type PaginationProps, defaultProps,
} from '@justeattakeaway/pie-webc/components/pagination';

import { createStory, type TemplateFunction } from '../../utilities';

type PaginationStoryMeta = Meta<PaginationProps>;

const defaultArgs: PaginationProps = {
    ...defaultProps,
    totalPages: 10,
    aria: {
        label: 'Pagination',
        previousPage: 'Previous page',
        nextPage: 'Next page',
        page: 'Page {page}',
    },
};

const paginationStoryMeta: PaginationStoryMeta = {
    title: 'Pagination',
    component: 'pie-pagination',
    argTypes: {
        currentPage: {
            description: 'The currently active page (1-based).',
            control: 'number',
        },
        totalPages: {
            description: 'The total number of pages to render.',
            control: 'number',
        },
        disabled: {
            description: 'When true, all pagination controls are disabled.',
            control: 'boolean',
        },
        aria: {
            description: 'The ARIA attributes for the pagination. Offers `label` for the wrapping `<nav>` landmark, `previousPage` and `nextPage` for the icon buttons (both required, as the buttons have no visible text), and `page` for the page-number buttons (supports a `{page}` placeholder).',
            control: 'object',
        },
        hrefTemplate: {
            description: 'When provided, the controls render as links instead of buttons, using this template as the `href`. A `{page}` placeholder is replaced with the page number.',
            control: 'text',
        },
    },
    args: defaultArgs,
};

export default paginationStoryMeta;

const Template: TemplateFunction<PaginationProps> = ({
    currentPage,
    totalPages,
    disabled,
    aria,
    hrefTemplate,
}) => html`
    <pie-pagination
        currentPage="${ifDefined(currentPage)}"
        totalPages="${ifDefined(totalPages)}"
        ?disabled="${disabled}"
        .aria="${aria}"
        hrefTemplate="${ifDefined(hrefTemplate)}">
    </pie-pagination>
`;

const createPaginationStory = createStory<PaginationProps>(Template, defaultArgs);

export const Default = createPaginationStory();

export const LinkMode = createPaginationStory({
    currentPage: 3,
    totalPages: 10,
    hrefTemplate: '/results?page={page}',
});

export const LinkModeNavigation = createPaginationStory({
    currentPage: 3,
    totalPages: 10,
    hrefTemplate: '#page={page}',
});
