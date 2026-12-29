import { html } from 'lit';
import { type Meta } from '@storybook/web-components';

import '@justeattakeaway/pie-webc/components/avatar';
import {
    type AvatarProps, tags, sizes, variants,
} from '@justeattakeaway/pie-webc/components/avatar';
import { ifDefined } from 'lit/directives/if-defined.js';
import { createStory, createVariantStory, type TemplateFunction } from '../../utilities';

type AvatarStoryMeta = Meta<AvatarProps>;
type OptionalAvatarProps = Partial<AvatarProps>; // giving us a type that can have any of the props in the AvatarProps but can miss any of them (allows us to get {})

const avatarStoryMeta: AvatarStoryMeta = {
    title: 'Avatar',
    component: 'pie-avatar',
    argTypes: {
        aria: {
            description: 'ARIA attributes for the avatar.',
            control: 'object',
        },
        label: {
            description: 'The name to display in the Avatar as initials. Should be a username, first and last name or company name.',
            control: 'text',
        },
        tag: {
            description: 'Set the element tag of the avatar.',
            control: 'select',
            options: tags,
        },
        src: {
            description: 'Used to load an image to display inside the Avatar',
            control: 'text',
        },
        size: {
            description: 'The size of the avatar.',
            control: 'select',
            options: sizes,
        },
        isIcon: {
            description: 'Sets the default icon when true, even if `label` and `src` are provided.',
            control: 'boolean',
        },
        href: {
            description: 'The URL the avatar links to. Only applied when `tag` is `a`.',
            control: 'text',
        },
        target: {
            description: 'Where to display the linked URL. Only applied when `tag` is `a`.',
            control: 'text',
        },
        rel: {
            description: 'The relationship of the linked URL. Only applied when `tag` is `a`.',
            control: 'text',
        },
        variant: {
            description: 'The colour variant of the avatar.',
            control: 'select',
            options: variants,
        },
        isSubtle: {
            description: 'When true, applies subtle styling.',
            control: 'boolean',
        },
        isUnauthenticated: {
            description: 'When true, renders the user icon using the unauthenticated treatment.',
            control: 'boolean',
        },
        disabled: {
            description: 'When true, renders the avatar in a disabled state.',
            control: 'boolean',
        },
        hasOutline: {
            description: ' When set to true, applies border on the image variant of the pie-avatar.',
            control: 'boolean',
        },
    },
};

export default avatarStoryMeta;

const Template: TemplateFunction<AvatarProps> = ({
    label, tag, src, aria, isIcon, size, href, target, rel, variant, isSubtle, isUnauthenticated, disabled, hasOutline,
}: AvatarProps) => html`
    <pie-avatar
    ?isIcon="${isIcon}"
    ?isSubtle="${isSubtle}"
    ?isUnauthenticated="${isUnauthenticated}"
    ?disabled="${disabled}"
    tag="${ifDefined(tag)}"
    label="${ifDefined(label)}"
    src="${ifDefined(src)}"
    size="${ifDefined(size)}"
    href="${ifDefined(href)}"
    target="${ifDefined(target)}"
    rel="${ifDefined(rel)}"
    variant="${ifDefined(variant)}"
    .aria="${aria}"
    ?hasOutline="${hasOutline}">
    </pie-avatar>
`;

export const Default = createStory<OptionalAvatarProps>(Template, {})();

export const StaticLabelProvided = createStory<OptionalAvatarProps>(Template, {
    tag: 'div',
    label: 'Alice Johnson',
})();

export const ArabicLabel = createStory<OptionalAvatarProps>(Template, {
    tag: 'div',
    label: 'محمد علي',
})();

export const WithStaticImage = createStory<OptionalAvatarProps>(Template, {
    tag: 'div',
    src: './static/images/pie-avatar--static-image.jpg',
})();

export const WithStaticImageError = createStory<OptionalAvatarProps>(Template, {
    tag: 'div',
    src: './static/images/does-not-exist.jpg',
})();

export const WithButtonAsImage = createStory<OptionalAvatarProps>(Template, {
    tag: 'button',
    src: './static/images/pie-avatar--static-image.jpg',
})();

export const WithButtonAsIcon = createStory<OptionalAvatarProps>(Template, {
    tag: 'button',
    aria: { label: 'Accessible button' },
})();

export const WithAnchorAsLabel = createStory<OptionalAvatarProps>(Template, {
    tag: 'a',
    label: 'Alice Johnson',
    href: 'https://pie.design',
})();

export const WithAnchorAsImage = createStory<OptionalAvatarProps>(Template, {
    tag: 'a',
    src: './static/images/pie-avatar--static-image.jpg',
    href: 'https://pie.design',
})();

export const WithAnchorAsImageAndOutline = createStory<OptionalAvatarProps>(Template, {
    tag: 'a',
    src: './static/images/pie-avatar--static-image.jpg',
    href: 'https://pie.design',
    hasOutline: true,
})();

export const WithAnchorAsIcon = createStory<OptionalAvatarProps>(Template, {
    tag: 'a',
    aria: { label: 'Test label' },
    href: 'https://pie.design',
})();

export const WithIcon = createStory<OptionalAvatarProps>(Template, {
    tag: 'div',
    label: 'Alice Johnson',
    src: './static/images/pie-avatar--static-image.jpg',
    isIcon: true,
})();

export const WithUnauthenticatedIcon = createStory<OptionalAvatarProps>(Template, {
    tag: 'div',
    isUnauthenticated: true,
})();

export const WithLabelAndDisabled = createStory<OptionalAvatarProps>(Template, {
    tag: 'div',
    label: 'Alice Johnson',
    disabled: true,
})();

export const WithButtonAsImageAndDisabled = createStory<OptionalAvatarProps>(Template, {
    tag: 'button',
    src: './static/images/pie-avatar--static-image.jpg',
    disabled: true,
})();

export const WithAnchorAsImageAndDisabled = createStory<OptionalAvatarProps>(Template, {
    tag: 'a',
    src: './static/images/pie-avatar--static-image.jpg',
    href: 'https://pie.design',
    target: '_blank',
    rel: 'noopener',
    aria: { label: 'Test label' },
    disabled: true,
})();

export const WithButtonAsIconAndDisabled = createStory<OptionalAvatarProps>(Template, {
    tag: 'button',
    aria: { label: 'Accessible button' },
    disabled: true,
})();

const sizePropOptions = {
    size: [...sizes],
};

export const SizeVariations = createVariantStory<AvatarProps>(
    ({ size }) => html`<pie-avatar size="${ifDefined(size)}" label="Alice Johnson"></pie-avatar>`,
    sizePropOptions,
);

const variantPropOptions = {
    variant: [...variants],
    isSubtle: [false, true],
};

export const VariantVariations = createVariantStory<AvatarProps>(
    ({ variant, isSubtle }) => html`<pie-avatar variant="${ifDefined(variant)}" ?isSubtle="${isSubtle}" label="Alice Johnson"></pie-avatar>`,
    variantPropOptions,
    { multiColumn: true },
);

export const DisabledVariations = createVariantStory<AvatarProps>(
    ({ variant, isSubtle }) => html`<pie-avatar variant="${ifDefined(variant)}" ?isSubtle="${isSubtle}" ?disabled="${true}" label="Alice Johnson"></pie-avatar>`,
    variantPropOptions,
    { multiColumn: true },
);
