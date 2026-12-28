import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { action } from 'storybook/actions';
import { type Meta } from '@storybook/web-components';

import '@justeattakeaway/pie-webc/components/pagination';
import {
    type PaginationProps,
    type PiePagination,
    defaultProps,
} from '@justeattakeaway/pie-webc/components/pagination';

import { createStory, type TemplateFunction } from '../utilities';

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
    title: 'Components/Pagination',
    component: 'pie-pagination',
    argTypes: {
        currentPage: {
            description: 'The currently active page (1-based). This component is controlled, so it never updates this value itself.',
            control: 'number',
            defaultValue: {
                summary: defaultProps.currentPage,
            },
        },
        totalPages: {
            description: 'The total number of pages to render.',
            control: 'number',
            defaultValue: {
                summary: defaultProps.totalPages,
            },
        },
        disabled: {
            description: 'When true, all pagination controls are disabled.',
            control: 'boolean',
            defaultValue: {
                summary: defaultProps.disabled,
            },
        },
        aria: {
            description: 'The ARIA attributes for the pagination. Offers `label` for the wrapping `<nav>` landmark, `previousPage` and `nextPage` for the icon buttons (both required, as the buttons have no visible text), and `page` for the page-number buttons (supports a `{page}` placeholder).',
            control: 'object',
        },
        hrefTemplate: {
            description: 'When provided, the controls render as links instead of buttons, using this template as the `href`. A `{page}` placeholder is replaced with the page number, e.g. `/results?page={page}`.',
            control: 'text',
        },
    },
    args: defaultArgs,
    parameters: {
        design: {
            type: 'figma',
            url: 'https://www.figma.com/design/a7sChPmzJ0SgDwjlMCuJlo/DSW-4237-Pagination?node-id=1607-133900&m=dev',
        },
    },
};

export default paginationStoryMeta;

const pageChangeAction = action('pie-pagination-page-change');
const prevAction = action('pie-pagination-prev');
const nextAction = action('pie-pagination-next');

const handlePageEvent = (logAction: (detail: unknown) => void) => (event: CustomEvent<{ currentPage: number }>) => {
    // In link mode the controls are real anchors; cancelling the event stops the
    // browser navigation so this handler can act as the client-side router.
    event.preventDefault();

    const pagination = event.target as PiePagination;
    pagination.currentPage = event.detail.currentPage;
    logAction(event.detail);
};

const handlePageChange = handlePageEvent(pageChangeAction);
const handlePrev = handlePageEvent(prevAction);
const handleNext = handlePageEvent(nextAction);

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
        hrefTemplate="${ifDefined(hrefTemplate)}"
        @pie-pagination-page-change="${handlePageChange}"
        @pie-pagination-prev="${handlePrev}"
        @pie-pagination-next="${handleNext}">
    </pie-pagination>
`;

const createPaginationStory = createStory<PaginationProps>(Template, defaultArgs);

export const Default = createPaginationStory();

export const LargePageRange = createPaginationStory({
    currentPage: 25,
    totalPages: 50,
});

export const LinkMode = createPaginationStory({
    currentPage: 3,
    totalPages: 10,
    hrefTemplate: '/results?page={page}',
});
