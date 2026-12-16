import {
    html, unsafeCSS,
} from 'lit';
import { property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';

import { PieElement } from '@justeattakeaway/pie-webc-core/src/internals/PieElement';
import {
    dispatchCustomEvent,
    RtlMixin,
    safeCustomElement,
} from '@justeattakeaway/pie-webc-core';

import '@justeattakeaway/pie-icon-button';
import '@justeattakeaway/pie-icons-webc/dist/IconChevronLeft.js';
import '@justeattakeaway/pie-icons-webc/dist/IconChevronRight.js';

import styles from './pagination.scss?inline';
import {
    type PaginationProps,
    defaultProps,
    ON_PAGE_CHANGE_EVENT,
    ON_PREV_EVENT,
    ON_NEXT_EVENT,
} from './defs';

// Valid values available to consumers
export * from './defs';

const componentSelector = 'pie-pagination';

/**
 * @tagname pie-pagination
 * @event {CustomEvent} pie-pagination-page-change - when the user interacts with a pagination control.
 * @event {CustomEvent} pie-pagination-prev - when the user clicks the "previous" control.
 * @event {CustomEvent} pie-pagination-next - when the user clicks the "next" control.
 */
@safeCustomElement('pie-pagination')
export class PiePagination extends RtlMixin(PieElement) implements PaginationProps {
    @property({ type: Object })
    public aria!: PaginationProps['aria'];

    @property({ type: Number })
    public currentPage = defaultProps.currentPage;

    @property({ type: Number })
    public totalPages = defaultProps.totalPages;

    @property({ type: Boolean })
    public disabled = defaultProps.disabled;

    @property({ type: String })
    public hrefTemplate: PaginationProps['hrefTemplate'];

    private _emitPageChange (currentPage: number) {
        return dispatchCustomEvent(this, ON_PAGE_CHANGE_EVENT, { currentPage }, { cancelable: true });
    }

    private _getHref (page: number): string | undefined {
        return this.hrefTemplate ? this.hrefTemplate.replace('{page}', String(page)) : undefined;
    }

    private _getSafeTotalPages (): number {
        const parsed = Number(this.totalPages);

        return Number.isFinite(parsed) ? Math.max(0, Math.floor(parsed)) : 0;
    }

    private _getSafeCurrentPage (): number {
        const parsed = Number(this.currentPage);
        const totalPages = this._getSafeTotalPages();

        if (!Number.isFinite(parsed)) {
            return 1;
        }

        return Math.min(Math.max(Math.floor(parsed), 1), Math.max(totalPages, 1));
    }

    private _handlePreviousClick (event: MouseEvent) {
        const currentPage = this._getSafeCurrentPage();

        if (this.disabled || currentPage <= 1) return;

        const requestedPage = currentPage - 1;

        const prevEvent = dispatchCustomEvent(this, ON_PREV_EVENT, { currentPage: requestedPage }, { cancelable: true });

        if (prevEvent.defaultPrevented) {
            this._cancelNavigationIfPrevented(event, prevEvent);
            return;
        }

        const pageChangeEvent = this._emitPageChange(requestedPage);

        this._cancelNavigationIfPrevented(event, pageChangeEvent);
    }

    private _handleNextClick (event: MouseEvent) {
        const totalPages = this._getSafeTotalPages();
        const currentPage = this._getSafeCurrentPage();

        if (this.disabled || currentPage >= totalPages) return;

        const requestedPage = currentPage + 1;

        const nextEvent = dispatchCustomEvent(this, ON_NEXT_EVENT, { currentPage: requestedPage }, { cancelable: true });

        if (nextEvent.defaultPrevented) {
            this._cancelNavigationIfPrevented(event, nextEvent);
            return;
        }

        const pageChangeEvent = this._emitPageChange(requestedPage);

        this._cancelNavigationIfPrevented(event, pageChangeEvent);
    }

    private _handlePageClick (page: number, event: MouseEvent) {
        if (this.disabled || page === this._getSafeCurrentPage()) return;

        const pageChangeEvent = this._emitPageChange(page);

        this._cancelNavigationIfPrevented(event, pageChangeEvent);
    }

    /**
     * In link mode the controls are real anchors, so a consumer cancelling any of the
     * dispatched events must also cancel the browser's default navigation. In button
     * mode this is a no-op.
     */
    private _cancelNavigationIfPrevented (event: MouseEvent, ...dispatchedEvents: CustomEvent[]) {
        if (dispatchedEvents.some((dispatchedEvent) => dispatchedEvent.defaultPrevented)) {
            event.preventDefault();
        }
    }

    /**
     * The current page never sits directly against an ellipsis — the window
     * sizes and anchors below guarantee that. See the README for the rendered
     * sequences.
     */
    private _getVisiblePages (currentPage: number, totalPages: number): Array<number | 'ellipsis'> {
        // Ellipses only save space when there are more than 7 pages, so below that we just show them all.
        if (totalPages <= 7) {
            return Array.from({ length: Math.max(totalPages, 0) }, (_, index) => index + 1);
        }

        const edgeWindowSize = 5;

        if (currentPage <= edgeWindowSize - 1) {
            return [
                ...Array.from({ length: edgeWindowSize }, (_, index) => index + 1),
                'ellipsis',
                totalPages,
            ];
        }

        if (currentPage >= totalPages - (edgeWindowSize - 2)) {
            return [
                1,
                'ellipsis',
                ...Array.from({ length: edgeWindowSize }, (_, index) => totalPages - edgeWindowSize + 1 + index),
            ];
        }

        return [
            1,
            'ellipsis',
            currentPage - 1,
            currentPage,
            currentPage + 1,
            'ellipsis',
            totalPages,
        ];
    }

    private _renderChevronIcon (direction: 'previous' | 'next') {
        const pointsLeft = direction === 'previous' ? !this.isRTL : this.isRTL;

        return pointsLeft
            ? html`<icon-chevron-left></icon-chevron-left>`
            : html`<icon-chevron-right></icon-chevron-right>`;
    }

    private _renderNavLink (options: {
        direction: 'previous' | 'next';
        testId: string;
        label?: string;
        page: number;
        isDisabled: boolean;
        onClick: (event: MouseEvent) => void;
    }) {
        const {
            direction, testId, label, page, isDisabled, onClick,
        } = options;

        const classes = {
            'c-pagination-navControl': true,
            'is-disabled': isDisabled,
        };

        return html`
            <a
                class="${classMap(classes)}"
                data-test-id="${testId}"
                href="${ifDefined(isDisabled ? undefined : this._getHref(page))}"
                aria-label="${ifDefined(label)}"
                aria-disabled="${ifDefined(isDisabled ? 'true' : undefined)}"
                @click="${onClick}">
                ${this._renderChevronIcon(direction)}
            </a>`;
    }

    private _renderPreviousControl () {
        const currentPage = this._getSafeCurrentPage();
        const isDisabled = this.disabled || currentPage <= 1;

        if (this.hrefTemplate) {
            return this._renderNavLink({
                direction: 'previous',
                testId: 'pie-pagination-previous',
                label: this.aria?.previousPage,
                page: currentPage - 1,
                isDisabled,
                onClick: this._handlePreviousClick,
            });
        }

        return html`
            <pie-icon-button
                data-test-id="pie-pagination-previous"
                size="xsmall"
                variant="ghost-secondary"
                ?disabled="${isDisabled}"
                .aria="${{ label: this.aria?.previousPage }}"
                @click="${this._handlePreviousClick}">
                ${this._renderChevronIcon('previous')}
            </pie-icon-button>`;
    }

    private _renderNextControl () {
        const totalPages = this._getSafeTotalPages();
        const currentPage = this._getSafeCurrentPage();
        const isDisabled = this.disabled || currentPage >= totalPages;

        if (this.hrefTemplate) {
            return this._renderNavLink({
                direction: 'next',
                testId: 'pie-pagination-next',
                label: this.aria?.nextPage,
                page: currentPage + 1,
                isDisabled,
                onClick: this._handleNextClick,
            });
        }

        return html`
            <pie-icon-button
                data-test-id="pie-pagination-next"
                size="xsmall"
                variant="ghost-secondary"
                ?disabled="${isDisabled}"
                .aria="${{ label: this.aria?.nextPage }}"
                @click="${this._handleNextClick}">
                ${this._renderChevronIcon('next')}
            </pie-icon-button>`;
    }

    render () {
        const { aria, disabled } = this;
        const totalPages = this._getSafeTotalPages();
        const currentPage = this._getSafeCurrentPage();

        const visiblePages = this._getVisiblePages(currentPage, totalPages);

        const navClasses = {
            'c-pagination': true,
            'c-pagination--disabled': disabled,
        };

        return html`
            <nav
                class="${classMap(navClasses)}"
                aria-label="${ifDefined(aria?.label)}"
                data-test-id="pie-pagination">
                <ol class="c-pagination-list" data-test-id="pie-pagination-list">
                    <li class="c-pagination-item">
                        ${this._renderPreviousControl()}
                    </li>

                    ${visiblePages.map((pageItem) => {
            if (pageItem === 'ellipsis') {
                return html`
                            <li class="c-pagination-item" aria-hidden="true">
                                <span
                                    class="c-pagination-ellipsis"
                                    data-test-id="pie-pagination-ellipsis">
                                    …
                                </span>
                            </li>`;
            }

            const page = pageItem;
            const isCurrent = page === currentPage;
            const classes = {
                'c-pagination-control': true,
                'c-pagination-control--current': isCurrent,
            };

            if (this.hrefTemplate) {
                const linkClasses = {
                    ...classes,
                    'is-disabled': disabled,
                };

                return html`
                            <li class="c-pagination-item">
                                <a
                                    class="${classMap(linkClasses)}"
                                    data-test-id="pie-pagination-page"
                                    href="${ifDefined(isCurrent || disabled ? undefined : this._getHref(page))}"
                                    aria-current="${ifDefined(isCurrent ? 'page' : undefined)}"
                                    aria-label="${ifDefined(aria?.page?.replace('{page}', String(page)))}"
                                    aria-disabled="${ifDefined(disabled ? 'true' : undefined)}"
                                    @click="${(event: MouseEvent) => this._handlePageClick(page, event)}">
                                    ${page}
                                </a>
                            </li>`;
            }

            return html`
                            <li class="c-pagination-item">
                                <button
                                    type="button"
                                    class="${classMap(classes)}"
                                    data-test-id="pie-pagination-page"
                                    ?disabled="${disabled}"
                                    aria-current="${ifDefined(isCurrent ? 'page' : undefined)}"
                                    aria-label="${ifDefined(aria?.page?.replace('{page}', String(page)))}"
                                    @click="${(event: MouseEvent) => this._handlePageClick(page, event)}">
                                    ${page}
                                </button>
                            </li>`;
        })}

                    <li class="c-pagination-item">
                        ${this._renderNextControl()}
                    </li>
                </ol>
            </nav>`;
    }

    static styles = unsafeCSS(styles);
}

declare global {
    interface HTMLElementTagNameMap {
        [componentSelector]: PiePagination;
    }
}
