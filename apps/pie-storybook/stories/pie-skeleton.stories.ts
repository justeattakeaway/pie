import { html } from 'lit';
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

import { createStory, type TemplateFunction } from '../utilities';
import { skeletonLoadingRegionTemplate } from './pie-skeleton-shared';
import { typographyIdentifiers } from '../utilities/typographyIdentifiers';

/**
 * The story args add a `width` on top of the component props. Width is not a prop: the template
 * applies it to the host element, so it lives on the element that is the flex/grid item. This lets
 * the story (and the browser tests) set a width in the same way a consumer would.
 */
type SkeletonStoryArgs = SkeletonProps & { width?: string };

type SkeletonStoryMeta = Meta<SkeletonStoryArgs>;

const defaultArgs: SkeletonStoryArgs = {
    ...defaultProps,
};

const skeletonStoryMeta: SkeletonStoryMeta = {
    title: 'Components/Skeleton',
    component: 'pie-skeleton',
    argTypes: {
        shape: {
            description: 'Set the shape the skeleton draws: a box, circle, pill, block of text lines or a row of stars.',
            control: 'select',
            options: shapes,
            defaultValue: {
                summary: defaultProps.shape,
            },
        },
        variant: {
            description: 'Set the skeleton colour. `strong` is darker (for nested levels) and `subtle` is lighter (for nested levels or darker surfaces).',
            control: 'select',
            options: variants,
            defaultValue: {
                summary: defaultProps.variant,
            },
        },
        width: {
            description: 'Set the width on the host element (not a component prop), as an absolute value (e.g. `120px`) or a percentage (e.g. `50%`). The `circle` width follows its height, and the `star` width follows its stars.',
            control: 'text',
        },
        height: {
            description: 'Set the height. The accepted formats depend on the shape (absolute, percentage, spacing identifier, typography identifier or `button-*`).',
            control: 'text',
        },
        lines: {
            description: 'Set the number of text lines to draw. Applies to the text shape only. Clamped between 1 and 10.',
            control: { type: 'number', min: 1, max: 10 },
            defaultValue: {
                summary: defaultProps.lines,
            },
        },
        stars: {
            description: 'Set the number of stars to draw. Applies to the star shape only. Clamped between 1 and 10.',
            control: { type: 'number', min: 1, max: 10 },
            defaultValue: {
                summary: defaultProps.stars,
            },
        },
        borderRadius: {
            description: 'Set the corner radius of the box shape as a radius token identifier (e.g. `radius-rounded-b`). Ignored by the other shapes.',
            control: 'select',
            options: borderRadii,
            defaultValue: {
                summary: defaultProps.borderRadius,
            },
        },
        aspectRatio: {
            description: 'Set the aspect ratio of the box shape. Ignored when both width and height are set.',
            control: 'select',
            options: aspectRatios,
            defaultValue: {
                summary: defaultProps.aspectRatio,
            },
        },
        isResponsive: {
            description: 'When true, a pill with a `button-*` height switches to the wide button height above the md breakpoint, like pie-button. Ignored otherwise.',
            control: 'boolean',
            defaultValue: {
                summary: defaultProps.isResponsive,
            },
        },
    },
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
    <div style="width: 300px;">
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
        </pie-skeleton>
    </div>`;

const createSkeletonStory = createStory<SkeletonStoryArgs>(Template, defaultArgs);

// Builds the per-story argTypes for a story that fixes a single shape:
// - the shape control is disabled and its displayed default is set to that shape
//   (a disabled control shows the argType default rather than the arg value)
// - the controls for props the shape doesn't support are disabled
const fixedShapeArgTypes = (shape: typeof shapes[number]) => {
    const argTypes: Record<string, unknown> = {
        shape: {
            description: `This story shows the ${shape} shape. To try another shape, view the other stories.`,
            control: { disable: true },
            defaultValue: { summary: shape },
        },
    };

    if (shape !== 'box') {
        argTypes.aspectRatio = { control: { disable: true } };
        argTypes.borderRadius = { control: { disable: true } };
    }

    if (shape !== 'pill') {
        argTypes.isResponsive = { control: { disable: true } };
    }

    if (shape !== 'text') {
        argTypes.lines = { control: { disable: true } };
    }

    if (shape !== 'star') {
        argTypes.stars = { control: { disable: true } };
    }

    if (shape === 'circle' || shape === 'star') {
        argTypes.width = { control: { disable: true } };
    }

    return argTypes;
};

export const Box = createSkeletonStory({}, {
    argTypes: fixedShapeArgTypes('box'),
});

export const Circle = createSkeletonStory({
    shape: 'circle',
    height: 'spacing-i',
}, {
    argTypes: fixedShapeArgTypes('circle'),
});

export const Pill = createSkeletonStory({
    shape: 'pill',
    height: 'button-medium',
}, {
    argTypes: {
        ...fixedShapeArgTypes('pill'),
        height: {
            description: 'Set the height as a pie-button size (a spacing identifier or an absolute value are also accepted).',
            control: 'select',
            options: buttonSizes,
        },
    },
});

export const Text = createSkeletonStory({
    shape: 'text',
    height: 'font-body-l',
    lines: 3,
}, {
    argTypes: {
        ...fixedShapeArgTypes('text'),
        height: {
            description: 'Set the height as a typography identifier (the token name without the --dt- prefix and -size suffix).',
            control: 'select',
            options: typographyIdentifiers,
        },
    },
});

export const Star = createSkeletonStory({
    shape: 'star',
    stars: 5,
}, {
    argTypes: fixedShapeArgTypes('star'),
});

// A single list row: an avatar, two lines of text, a rating and a trailing value that lines up
// with the first line of text, like a list of items and their values.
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

// A composed list of skeleton rows, showing how the shapes combine to stand in for a real list.
const ListTemplate: TemplateFunction<SkeletonStoryArgs> = () => html`
    <div style="width: 360px; padding: 16px; background-color: var(--dt-color-container-default); border-radius: 12px;">
        <pie-skeleton shape="box" height="56px" style="width: 100%;"></pie-skeleton>
        <div style="margin-block-start: 8px;">
            ${Array.from({ length: 24 }, () => listRow())}
        </div>
    </div>`;

export const ListItems = ListTemplate.bind({});
ListItems.parameters = {
    layout: 'padded',
    controls: { disable: true },
};

// An accessible loading region. The skeletons are hidden from assistive technology, so the
// container announces the loading state once (visually hidden, localised text) and uses a polite
// live region to announce when the content has loaded. Use the button to simulate loading
// finishing. See the README's "Accessibility" section for the full guidance.
export const AccessibleLoadingRegion = skeletonLoadingRegionTemplate.bind({});
AccessibleLoadingRegion.parameters = {
    layout: 'padded',
    controls: { disable: true },
};
