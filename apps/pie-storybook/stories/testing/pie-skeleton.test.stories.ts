import { html, nothing } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { type Meta } from '@storybook/web-components';

import '@justeattakeaway/pie-webc/components/skeleton';
import '@justeattakeaway/pie-webc/components/button';
import {
    type SkeletonProps,
    defaultProps,
    shapes,
    variants,
    borderRadii,
    aspectRatios,
    buttonSizes,
} from '@justeattakeaway/pie-webc/components/skeleton';

import { createStory, createVariantStory, type TemplateFunction } from '../../utilities';
import { skeletonLoadingRegionTemplate } from '../pie-skeleton-shared';
import { typographyIdentifiers } from '../../utilities/typographyIdentifiers';

/**
 * The story args add a `width` on top of the component props. Width is not a prop: the template
 * applies it to the host element, so it lives on the element that is the flex/grid item. This lets
 * the story (and the browser tests) set a width in the same way a consumer would.
 */
type SkeletonStoryArgs = SkeletonProps & { width?: string };

type SkeletonStoryMeta = Meta<SkeletonStoryArgs>;

// `height` is left undefined so the box keeps its default 1:1 aspect ratio.
const defaultArgs: SkeletonStoryArgs = {
    ...defaultProps,
    width: '200px',
    height: undefined,
};

const skeletonStoryMeta: SkeletonStoryMeta = {
    title: 'Skeleton',
    component: 'pie-skeleton',
    args: defaultArgs,
    parameters: {
        design: {
            type: 'figma',
            url: 'https://www.figma.com/design/9CUn6OqiHWmpr9dg3lzysI/-Web-component-audit--Skeleton?node-id=345-32232',
        },
    },
};

export default skeletonStoryMeta;

const Template: TemplateFunction<SkeletonStoryArgs> = ({
    shape,
    variant,
    width,
    height,
    lines,
    stars,
    borderRadius,
    aspectRatio,
    isResponsive,
}) => html`
    <pie-skeleton
        style="${ifDefined(width ? `width: ${width};` : undefined)}"
        shape="${ifDefined(shape)}"
        variant="${ifDefined(variant)}"
        height="${ifDefined(height)}"
        lines="${ifDefined(lines)}"
        stars="${ifDefined(stars)}"
        borderRadius="${ifDefined(borderRadius)}"
        aspectRatio="${ifDefined(aspectRatio)}"
        ?isResponsive="${isResponsive}">
    </pie-skeleton>`;

export const Default = createStory<SkeletonStoryArgs>(Template, defaultArgs)();

// Every shape, using each shape's default height.
export const Shapes = createVariantStory<SkeletonStoryArgs>(Template, {
    shape: [...shapes],
}, { multiColumn: true });

// Every skeleton colour across all shapes, shown on a neutral grey container rather than the
// default white, so the light-mode skeleton colours (including the white subtle one) stand out.
export const SkeletonColors = createVariantStory<SkeletonStoryArgs>(Template, {
    shape: [...shapes],
    variant: [...variants],
}, { multiColumn: true, bgColor: 'grey-80%-L' });

// Every available text height (typography identifier), except the redundant strong/italic shapes.
export const TextHeights = createVariantStory<SkeletonStoryArgs>(Template, {
    shape: ['text'],
    height: typographyIdentifiers,
    lines: [3],
}, { multiColumn: true });

// Number of text lines, including the single-line and maximum cases.
export const TextLines = createVariantStory<SkeletonStoryArgs>(Template, {
    shape: ['text'],
    height: ['font-body-l'],
    lines: [1, 3, 10],
}, { multiColumn: true });

// Spacing identifier heights across the shapes that accept them.
export const SpacingHeights = createVariantStory<SkeletonStoryArgs>(Template, {
    shape: ['box', 'circle', 'pill', 'star'],
    height: ['spacing-b', 'spacing-e', 'spacing-i'],
}, { multiColumn: true });

// Absolute and percentage widths, set on the host element.
export const Widths = createVariantStory<SkeletonStoryArgs>(Template, {
    shape: ['box', 'pill'],
    width: ['100%', '50%', '120px'],
}, { multiColumn: true });

// Pill heights matching each pie-button size, with and without isResponsive.
export const PillButtonHeights = createVariantStory<SkeletonStoryArgs>(Template, {
    shape: ['pill'],
    height: [...buttonSizes],
    isResponsive: [false, true],
}, { multiColumn: true });

// Star sizes as absolute values and spacing identifiers, for a single star and a full row.
export const StarSizes = createVariantStory<SkeletonStoryArgs>(Template, {
    shape: ['star'],
    height: ['16px', 'spacing-e'],
    stars: [1, 5],
}, { multiColumn: true });

// Box corner radius overrides.
export const BorderRadii = createVariantStory<SkeletonStoryArgs>(Template, {
    shape: ['box'],
    borderRadius: [...borderRadii],
}, { multiColumn: true });

// Box aspect ratios, including the portrait ones.
export const AspectRatios = createVariantStory<SkeletonStoryArgs>(Template, {
    shape: ['box'],
    aspectRatio: [...aspectRatios],
}, { multiColumn: true });

// Out-of-range lines are clamped to 1 to 10.
export const ClampedLines = createVariantStory<SkeletonStoryArgs>(Template, {
    shape: ['text'],
    height: ['font-body-l'],
    lines: [0, 12],
}, { multiColumn: true });

// Out-of-range stars are clamped to 1 to 10.
export const ClampedStars = createVariantStory<SkeletonStoryArgs>(Template, {
    shape: ['star'],
    stars: [0, 12],
}, { multiColumn: true });

// A composed list of skeleton rows (a copy of the `ListItems` story from the main stories file, with
// fewer rows), so the combined layout is available to the browser and visual tests.
const listRow = () => html`
    <div style="display: flex; align-items: flex-start; gap: 12px; padding-block: 12px; border-bottom: 1px solid var(--dt-color-divider-default);">
        <pie-skeleton shape="circle" height="40px"></pie-skeleton>
        <div style="flex: 1; display: grid; gap: 8px;">
            <pie-skeleton shape="text" height="font-body-l" lines="2"></pie-skeleton>
            <div style="display: flex;">
              <pie-skeleton shape="star" stars="5"></pie-skeleton>
            </div>
        </div>
        <pie-skeleton shape="text" height="font-body-l" lines="1" style="width: 64px;"></pie-skeleton>
    </div>`;

const ListItemsTemplate: TemplateFunction<SkeletonStoryArgs> = () => html`
    <div style="width: 360px; padding: 16px; background-color: var(--dt-color-container-default); border-radius: 12px;">
        <pie-skeleton shape="box" height="56px" style="width: 100%;"></pie-skeleton>
        <div style="margin-block-start: 8px;">
            ${Array.from({ length: 6 }, () => listRow())}
        </div>
    </div>`;

export const ListItems = ListItemsTemplate.bind({});
ListItems.parameters = {
    layout: 'padded',
    controls: { disable: true },
};

// A copy of the `AccessibleLoadingRegion` story from the main stories file, so the browser tests
// can load it and check the loading region behaviour. It shares the same template.
export const AccessibleLoadingRegion = skeletonLoadingRegionTemplate.bind({});
AccessibleLoadingRegion.parameters = {
    layout: 'padded',
    controls: { disable: true },
};

// Percentage width and height resolve against the skeleton's parent, so each skeleton sits in a
// fixed 400 x 400 grid cell. The grid stretches the pie-skeleton host to the cell size, giving the
// percentages a definite size to resolve against. Used by the browser tests to check percentage sizing.
const PercentageSizingTemplate: TemplateFunction<SkeletonStoryArgs> = () => html`
    <div style="display: flex; flex-wrap: wrap; gap: 16px; align-items: start;">
        <div style="display: grid; inline-size: 400px; block-size: 400px;" data-percentage-container="box-width">
            <pie-skeleton shape="box" style="width: 50%;"></pie-skeleton>
        </div>
        <div style="display: grid; inline-size: 400px; block-size: 400px;" data-percentage-container="box-height">
            <pie-skeleton shape="box" height="50%"></pie-skeleton>
        </div>
        <div style="display: grid; inline-size: 400px; block-size: 400px;" data-percentage-container="pill-width">
            <pie-skeleton shape="pill" style="width: 50%;" height="button-medium"></pie-skeleton>
        </div>
        <div style="display: grid; inline-size: 400px; block-size: 400px;" data-percentage-container="circle-height">
            <pie-skeleton shape="circle" height="50%"></pie-skeleton>
        </div>
    </div>`;

export const PercentageSizing = PercentageSizingTemplate.bind({});
PercentageSizing.parameters = {
    layout: 'padded',
    controls: { disable: true },
};

// Each pie-button size paired with a pill skeleton using the matching `button-*` height, side by
// side, so the browser tests can assert the pill matches a real button (catching any drift from it).
// A second set of pairs enables `isResponsive` on both, so the responsive (wide) behaviour can be
// compared against a real responsive pie-button too.
// The pie-button size names a pill can match, i.e. the `button-*` height names without the prefix.
const buttonHeightParitySizes = buttonSizes.map((height) => height.replace('button-', ''));

const ButtonHeightParityTemplate: TemplateFunction<SkeletonStoryArgs> = () => html`
    <div style="display: grid; gap: 16px; justify-items: start;">
        ${buttonHeightParitySizes.map((size) => html`
            <div style="display: flex; align-items: center; gap: 16px;" data-button-pair="${size}">
                <pie-skeleton shape="pill" height="button-${size}"></pie-skeleton>
                <pie-button size="${size}">Button</pie-button>
            </div>`)}
        ${buttonHeightParitySizes.map((size) => html`
            <div style="display: flex; align-items: center; gap: 16px;" data-button-pair-responsive="${size}">
                <pie-skeleton shape="pill" height="button-${size}" isResponsive></pie-skeleton>
                <pie-button size="${size}" isResponsive>Button</pie-button>
            </div>`)}
    </div>`;

export const ButtonHeightParity = ButtonHeightParityTemplate.bind({});
ButtonHeightParity.parameters = {
    layout: 'padded',
    controls: { disable: true },
};

// The display modes a skeleton can sit in. Each is its own story (below) so a regression in one
// mode is isolated. `align-items: flex-start` is the case that previously collapsed a percentage
// width, because the flex item shrink-wrapped instead of resolving against the container.
const displayModes = {
    block: 'display: block;',
    'flex-row': 'display: flex; flex-direction: row; gap: 16px;',
    'flex-row-start': 'display: flex; flex-direction: row; align-items: flex-start; gap: 16px;',
    'flex-column': 'display: flex; flex-direction: column; gap: 16px;',
    'flex-column-start': 'display: flex; flex-direction: column; align-items: flex-start; gap: 16px;',
} as const;

type DisplayMode = keyof typeof displayModes;

// Each shape sits in its own container using the display mode, so a fixed-width instance and a 50%
// instance can be compared in parallel. The vertical layouts also get an instance with no width, which
// fills a stretching container (block and flex column). The horizontal flex rows omit it: with no
// width it would sit at its content width rather than fill.
const modesWithoutFullWidth = ['flex-row', 'flex-row-start'];

const fullWidthInstance = (mode: DisplayMode, shape: 'box' | 'text' | 'pill', height: string) => (
    modesWithoutFullWidth.includes(mode)
        ? nothing
        : html`<pie-skeleton data-mode-shape="${shape}-full" shape="${shape}" height="${height}"></pie-skeleton>`
);

const displayModeTemplate = (mode: DisplayMode): TemplateFunction<SkeletonStoryArgs> => () => html`
    <div style="display: grid; gap: 24px; inline-size: 600px;">
        <div data-mode-container="box" style="${displayModes[mode]}">
            <pie-skeleton data-mode-shape="box-fixed" shape="box" height="24px" style="width: 80px;"></pie-skeleton>
            <pie-skeleton data-mode-shape="box-percent" shape="box" height="24px" style="width: 50%;"></pie-skeleton>
            ${fullWidthInstance(mode, 'box', '24px')}
        </div>
        <div data-mode-container="text" style="${displayModes[mode]}">
            <pie-skeleton data-mode-shape="text-fixed" shape="text" height="font-body-l" style="width: 120px;"></pie-skeleton>
            <pie-skeleton data-mode-shape="text-percent" shape="text" height="font-body-l" style="width: 50%;"></pie-skeleton>
            ${fullWidthInstance(mode, 'text', 'font-body-l')}
        </div>
        <div data-mode-container="pill" style="${displayModes[mode]}">
            <pie-skeleton data-mode-shape="pill-fixed" shape="pill" height="button-medium" style="width: 160px;"></pie-skeleton>
            <pie-skeleton data-mode-shape="pill-percent" shape="pill" height="button-medium" style="width: 50%;"></pie-skeleton>
            ${fullWidthInstance(mode, 'pill', 'button-medium')}
        </div>
        <div data-mode-container="circle" style="${displayModes[mode]}">
            <pie-skeleton data-mode-shape="circle" shape="circle" height="24px"></pie-skeleton>
        </div>
        <div data-mode-container="star" style="${displayModes[mode]}">
            <pie-skeleton data-mode-shape="star" shape="star" height="spacing-e" stars="3"></pie-skeleton>
        </div>
    </div>`;

export const DisplayModeBlock = displayModeTemplate('block').bind({});
DisplayModeBlock.parameters = {
    layout: 'padded',
    controls: { disable: true },
};

export const DisplayModeFlexRow = displayModeTemplate('flex-row').bind({});
DisplayModeFlexRow.parameters = {
    layout: 'padded',
    controls: { disable: true },
};

export const DisplayModeFlexRowStart = displayModeTemplate('flex-row-start').bind({});
DisplayModeFlexRowStart.parameters = {
    layout: 'padded',
    controls: { disable: true },
};

export const DisplayModeFlexColumn = displayModeTemplate('flex-column').bind({});
DisplayModeFlexColumn.parameters = {
    layout: 'padded',
    controls: { disable: true },
};

export const DisplayModeFlexColumnStart = displayModeTemplate('flex-column-start').bind({});
DisplayModeFlexColumnStart.parameters = {
    layout: 'padded',
    controls: { disable: true },
};

// A star host given a width smaller than the stars occupy. The star row's intrinsic width (3 x 24px
// = 72px) is enforced through `min-inline-size`, so the stars are never clipped by the smaller
// width. The browser test asserts the host keeps the 72px star-row width rather than the 20px asked
// for, and that no star is clipped.
const StarMinWidthTemplate: TemplateFunction<SkeletonStoryArgs> = () => html`
    <div style="display: flex; gap: 24px; align-items: flex-start; inline-size: 500px;" data-star-min-width-container>
        <pie-skeleton data-star-min-width shape="star" height="spacing-e" stars="3" style="width: 20px;"></pie-skeleton>
    </div>`;

export const StarMinWidth = StarMinWidthTemplate.bind({});
StarMinWidth.parameters = {
    layout: 'padded',
    controls: { disable: true },
};
