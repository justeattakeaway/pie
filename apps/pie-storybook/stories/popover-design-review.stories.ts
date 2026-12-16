import { html } from 'lit';
import { type Meta } from '@storybook/web-components';

import '@justeattakeaway/pie-webc/components/popover';
import '@justeattakeaway/pie-webc/components/button';
import '@justeattakeaway/pie-webc/components/list';
import '@justeattakeaway/pie-webc/components/list-item';
import { type PopoverPosition } from '@justeattakeaway/pie-webc/components/popover';

import { createStory } from '../utilities';

/**
 * TEMPORARY: a designer-facing review of the popover placement and sizing work
 * (DSW-4596 / PR #3406). Not intended to be merged.
 *
 * Each example is a realistic scenario rather than a technical test, so a designer
 * can review placement, alignment, spacing and scrolling at a glance.
 */

type ReviewProps = { position?: PopoverPosition };

const reviewDefaults: ReviewProps = { position: 'bottom-start' };

const popoverReviewMeta: Meta<ReviewProps> = {
    title: 'Popover design review',
    component: 'pie-popover',
    parameters: {
        controls: { disable: true },
        design: { disable: true },
    },
};

export default popoverReviewMeta;

const handleOpen = (event: Event): void => {
    if (event.target !== event.currentTarget) return;
    (event.currentTarget as HTMLElement & { isOpen: boolean }).isOpen = true;
};

const handleClose = (event: Event): void => {
    if (event.target !== event.currentTarget) return;
    (event.currentTarget as HTMLElement & { isOpen: boolean }).isOpen = false;
};

const reviewStyles = `
    .popoverReview {
        box-sizing: border-box;
        color: var(--dt-color-content-default);
    }
    .popoverReview-heading {
        margin: 0 0 var(--dt-spacing-b);
        font-size: 16px;
        line-height: 24px;
    }
    .popoverReview-note {
        margin: 0 0 var(--dt-spacing-e);
        max-inline-size: 640px;
        color: var(--dt-color-content-subdued);
        font-size: 14px;
        line-height: 20px;
    }
    .popoverReview-anchor {
        position: relative;
        display: inline-block;
        align-self: start;
    }
    /* Top placements need the space above the trigger, bottom placements the space below. */
    .popoverReview-cell.is-top .popoverReview-anchor {
        align-self: end;
    }
    .popoverReview-grid {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: var(--dt-spacing-f);
    }
    .popoverReview-grid--two {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .popoverReview-cell {
        display: grid;
        grid-template-rows: auto 1fr;
        gap: var(--dt-spacing-b);
        justify-items: center;
        min-block-size: 320px;
    }
    .popoverReview-caption {
        margin: 0;
        color: var(--dt-color-content-subdued);
        font-size: 14px;
        line-height: 20px;
    }
    .popoverReview-listHeading {
        margin: 0;
        padding: var(--dt-spacing-b) var(--dt-spacing-d);
        font-size: 14px;
        font-weight: 700;
        line-height: 20px;
    }
`;

/** A list of options, styled like the "Best match / Distance / …" examples in Figma. */
const optionsList = (label: string, options: string[], compact = false) => html`
    <pie-list aria-label="${label}">
        ${options.map((option, index) => html`
            <pie-list-item
                interactionType="button"
                ?isCompact=${compact}
                ?hasDivider=${index < options.length - 1}
                primaryText="${option}"></pie-list-item>
        `)}
    </pie-list>
`;

const sortingOptions = ['Best match', 'Distance', 'Customer rating', 'Minimum order', 'Delivery fee'];

const countries = [
    'United Kingdom', 'Australia', 'Austria', 'Belgium', 'Bulgaria', 'Canada', 'Canada (FR)',
    'Denmark', 'France', 'Germany', 'Ireland', 'Israel', 'Italy', 'Luxembourg', 'Netherlands',
    'New Zealand', 'Norway', 'Poland', 'Portugal', 'Romania', 'Spain', 'Switzerland',
];

const FilterOptionsTemplate = () => html`
    <style>${reviewStyles}</style>
    <div class="popoverReview">
        <h3 class="popoverReview-heading">Filter options</h3>
        <p class="popoverReview-note">
            Click the button to open and close the popover. By default it opens below the trigger,
            aligned to the start edge.
        </p>
        <div class="popoverReview-anchor">
            <pie-button id="review-filter-trigger" type="button">Filters</pie-button>
            <pie-popover
                id="review-filter-popover"
                trigger="review-filter-trigger"
                position="bottom-start"
                style="--popover-inline-size: 14rem;"
                ?isOpen=${true}
                @pie-popover-open="${handleOpen}"
                @pie-popover-close="${handleClose}">
                ${optionsList('Sort restaurants', sortingOptions)}
            </pie-popover>
        </div>
    </div>
`;

export const FilterOptions = createStory<ReviewProps>(FilterOptionsTemplate, reviewDefaults)(
    undefined,
    { controls: { disable: true }, layout: 'padded' },
);

const CountrySelectorTemplate = () => html`
    <style>${reviewStyles}</style>
    <div class="popoverReview">
        <h3 class="popoverReview-heading">Long list that scrolls</h3>
        <p class="popoverReview-note">
            The list is taller than the popover's maximum height, so it scrolls inside the surface.
            Scroll the list to reach the last country.
        </p>
        <div class="popoverReview-anchor">
            <pie-button id="review-country-trigger" type="button" variant="secondary">Select your country</pie-button>
            <pie-popover
                id="review-country-popover"
                trigger="review-country-trigger"
                position="bottom-start"
                style="--popover-inline-size: 15rem; --popover-max-block-size: 16rem;"
                ?isOpen=${true}
                @pie-popover-open="${handleOpen}"
                @pie-popover-close="${handleClose}">
                <p class="popoverReview-listHeading">Select your country</p>
                ${optionsList('Countries', countries, true)}
            </pie-popover>
        </div>
    </div>
`;

export const CountrySelector = createStory<ReviewProps>(CountrySelectorTemplate, reviewDefaults)(
    undefined,
    { controls: { disable: true }, layout: 'padded' },
);

const placements: Array<{ position: PopoverPosition; caption: string }> = [
    { position: 'bottom-start', caption: 'Below, start aligned' },
    { position: 'bottom-end', caption: 'Below, end aligned' },
    { position: 'top-start', caption: 'Above, start aligned' },
    { position: 'top-end', caption: 'Above, end aligned' },
];

const PlacementTemplate = () => html`
    <style>${reviewStyles}</style>
    <div class="popoverReview">
        <h3 class="popoverReview-heading">Placement</h3>
        <p class="popoverReview-note">
            All four placements, each shown open. The 8px gap between the trigger and the surface
            is the same in every direction. Start and end follow the text direction.
        </p>
        <div class="popoverReview-grid">
            ${placements.map(({ position, caption }) => html`
                <div class="popoverReview-cell ${position.startsWith('top') ? 'is-top' : 'is-bottom'}">
                    <p class="popoverReview-caption">${caption}</p>
                    <div class="popoverReview-anchor">
                        <pie-button id="review-placement-${position}" type="button" variant="secondary">Trigger</pie-button>
                        <pie-popover
                            id="review-placement-panel-${position}"
                            trigger="review-placement-${position}"
                            position="${position}"
                            style="--popover-inline-size: 11rem;"
                            ?isOpen=${true}
                            @pie-popover-open="${handleOpen}"
                            @pie-popover-close="${handleClose}">
                            ${optionsList('Options', ['Best match', 'Distance', 'Customer rating'])}
                        </pie-popover>
                    </div>
                </div>
            `)}
        </div>
    </div>
`;

export const Placement = createStory<ReviewProps>(PlacementTemplate, reviewDefaults)(
    undefined,
    { controls: { disable: true }, layout: 'padded' },
);

const rtlPlacements: Array<{ position: PopoverPosition; caption: string }> = [
    { position: 'bottom-start', caption: 'Below, start aligned (right edge)' },
    { position: 'bottom-end', caption: 'Below, end aligned (left edge)' },
];

const RightToLeftTemplate = () => html`
    <style>${reviewStyles}</style>
    <div class="popoverReview" dir="rtl">
        <h3 class="popoverReview-heading">Right to left</h3>
        <p class="popoverReview-note">
            The same popover in a right-to-left layout. Start is now the right edge and end is the
            left edge, so the alignment mirrors.
        </p>
        <div class="popoverReview-grid popoverReview-grid--two">
            ${rtlPlacements.map(({ position, caption }) => html`
                <div class="popoverReview-cell">
                    <p class="popoverReview-caption">${caption}</p>
                    <div class="popoverReview-anchor">
                        <pie-button id="review-rtl-${position}" type="button" variant="secondary">הצג אפשרויות</pie-button>
                        <pie-popover
                            id="review-rtl-panel-${position}"
                            trigger="review-rtl-${position}"
                            position="${position}"
                            style="--popover-inline-size: 12rem;"
                            ?isOpen=${true}
                            @pie-popover-open="${handleOpen}"
                            @pie-popover-close="${handleClose}">
                            ${optionsList('אפשרויות', ['ההתאמה הטובה ביותר', 'מֶרְחָק', 'דירוג לקוחות'])}
                        </pie-popover>
                    </div>
                </div>
            `)}
        </div>
    </div>
`;

export const RightToLeft = createStory<ReviewProps>(RightToLeftTemplate, reviewDefaults)(
    undefined,
    { controls: { disable: true }, layout: 'padded' },
);
