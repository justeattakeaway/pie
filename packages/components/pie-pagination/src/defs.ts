import { type ComponentDefaultProps } from '@justeattakeaway/pie-webc-core';

/**
 * The event name dispatched when the user interacts with a pagination control.
 * The component is fully controlled: it never changes `currentPage` itself, it
 * only tells the consumer which page the user wants to navigate to.
 * @constant
 */
export const ON_PAGE_CHANGE_EVENT = 'pie-pagination-page-change';

/**
 * The event name dispatched when the user clicks the "previous" control.
 * @constant
 */
export const ON_PREV_EVENT = 'pie-pagination-prev';

/**
 * The event name dispatched when the user clicks the "next" control.
 * @constant
 */
export const ON_NEXT_EVENT = 'pie-pagination-next';

type AriaProps = {
    /**
     * The accessible name for the wrapping `<nav>` landmark.
     * No accessible name is set when unset.
     */
    label?: string;

    /**
     * The accessible name for the "previous" icon button.
     * Required — the button has no visible text.
     */
    previousPage: string;

    /**
     * The accessible name for the "next" icon button.
     * Required — the button has no visible text.
     */
    nextPage: string;

    /**
     * The accessible name for each page-number button. A `{page}` placeholder
     * is replaced with the page number, e.g. `"Page {page}"` becomes `"Page 3"`.
     * When unset, the button's visible page number is used as its accessible name.
     */
    page?: string;
};

export interface PaginationProps {
    /**
     * The ARIA attributes for the pagination. Offers `label` for the wrapping `<nav>`
     * landmark, `previousPage` and `nextPage` for the icon buttons, and `page` for the
     * page-number buttons (supports a `{page}` placeholder). `previousPage` and
     * `nextPage` are required, as the icon buttons have no visible text.
     */
    aria: AriaProps;

    /**
     * The currently active page (1-based). This component is fully controlled, so
     * it never updates this value itself; the consumer is responsible for updating
     * it in response to the `pie-pagination-page-change` event.
     * @default 1
     */
    currentPage?: number;

    /**
     * The total number of pages to render.
     * @default 1
     */
    totalPages?: number;

    /**
     * When true, all pagination controls are disabled.
     * @default false
     */
    disabled?: boolean;

    /**
     * When provided, the pagination controls render as links (`<a>` elements) instead
     * of buttons, using this template as the `href`. A `{page}` placeholder is
     * replaced with the page number, e.g. `"/results?page={page}"`.
     *
     * The current page, and controls that are disabled or at the start/end of the
     * range, render without an `href` so they cannot be activated.
     *
     * The pagination events stay cancelable in both modes, so client-side routers
     * can call `preventDefault()` on the event to stop the browser navigation.
     */
    hrefTemplate?: string;
}

export type DefaultProps = ComponentDefaultProps<PaginationProps, 'currentPage' | 'totalPages' | 'disabled'>;

export const defaultProps: DefaultProps = {
    currentPage: 1,
    totalPages: 1,
    disabled: false,
};
