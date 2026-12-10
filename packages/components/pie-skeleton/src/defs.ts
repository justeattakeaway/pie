import { type ComponentDefaultProps } from '@justeattakeaway/pie-webc-core';

export const shapes = ['box', 'circle', 'pill', 'text', 'star'] as const;

export const variants = ['default', 'strong', 'subtle'] as const;

export const variantClassNames: Record<typeof variants[number], string> = {
    default: 'c-skeleton--variantDefault',
    strong: 'c-skeleton--variantStrong',
    subtle: 'c-skeleton--variantSubtle',
};

export const aspectRatios = ['1by1', '4by3', '16by9', '3by4', '9by16'] as const;

export const borderRadii = [
    'radius-rounded-none',
    'radius-rounded-a',
    'radius-rounded-b',
    'radius-rounded-c',
    'radius-rounded-d',
    'radius-rounded-e',
    'radius-rounded-f',
    'radius-rounded-g',
] as const;

/**
 * The `pie-button` size names accepted by the `pill` shape's `height`.
 */
export const buttonSizes = [
    'button-xsmall',
    'button-small-productive',
    'button-small-expressive',
    'button-medium',
    'button-large',
] as const;

/**
 * The lettered spacing tokens accepted as a `height`, written as the token name without the
 * `--dt-` prefix (e.g. `spacing-e`). The numbered base tokens (`--dt-spacing-24`, etc.) are not supported.
 */
export const spacingIdentifiers = [
    'spacing-none',
    'spacing-a-small',
    'spacing-a',
    'spacing-b',
    'spacing-c',
    'spacing-d',
    'spacing-e',
    'spacing-f',
    'spacing-g',
    'spacing-h',
    'spacing-i',
    'spacing-j',
] as const;

/** The minimum number of lines the `text` shape can draw. */
export const LINES_MIN = 1;
/** The maximum number of lines the `text` shape can draw. */
export const LINES_MAX = 10;
/** The minimum number of stars the `star` shape can draw. */
export const STARS_MIN = 1;
/** The maximum number of stars the `star` shape can draw. */
export const STARS_MAX = 10;

export interface SkeletonProps {
    /**
     * The shape the skeleton draws: a box, a circle, a pill, a block of text lines or a row of stars.
     */
    shape?: typeof shapes[number];

    /**
     * The skeleton colour. `strong` is darker (for nested levels) and `subtle` is lighter (for nested levels or darker surfaces).
     */
    variant?: typeof variants[number];

    /**
     * The height of the skeleton. The accepted formats depend on the shape. See the component documentation for the full list.
     *
     * The width is not a prop: set it on the host element (e.g. `style="width: 120px"` or a class), so it lives on
     * the element that is the flex/grid item. See the component documentation for details.
     */
    height?: string;

    /**
     * The number of text lines to draw. Applies to the `text` shape only. Values are clamped between 1 and 10.
     */
    lines?: number;

    /**
     * The number of stars to draw. Applies to the `star` shape only. Values are clamped between 1 and 10.
     */
    stars?: number;

    /**
     * The corner radius of the `box` shape, as a radius token identifier (e.g. `radius-rounded-b`).
     * Ignored by the `text`, `pill`, `circle` and `star` shapes.
     */
    borderRadius?: typeof borderRadii[number];

    /**
     * The aspect ratio of the `box` shape. Ignored when both `width` and `height` are set.
     */
    aspectRatio?: typeof aspectRatios[number];

    /**
     * When true, a `pill` with a `button-*` height switches to the wide button height above the `md` breakpoint,
     * matching `pie-button`. Ignored otherwise.
     */
    isResponsive?: boolean;
}

export type DefaultProps = ComponentDefaultProps<SkeletonProps, keyof Omit<SkeletonProps, 'height'>>;

export const defaultProps: DefaultProps = {
    shape: 'box',
    variant: 'default',
    lines: 1,
    stars: 1,
    borderRadius: 'radius-rounded-b',
    aspectRatio: '1by1',
    isResponsive: false,
};
