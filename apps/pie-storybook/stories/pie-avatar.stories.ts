import { html } from 'lit';
import { type Meta } from '@storybook/web-components';

import '@justeattakeaway/pie-webc/components/avatar';
import {
    type AvatarProps, defaultProps, tags, sizes, variants,
} from '@justeattakeaway/pie-webc/components/avatar';

import { ifDefined } from 'lit/directives/if-defined.js';
import { createStory } from '../utilities';

type AvatarStoryMeta = Meta<AvatarProps>;

const defaultArgs: AvatarProps = { ...defaultProps, label: 'Foo Bar', href: 'https://pie.design' };

const avatarStoryMeta: AvatarStoryMeta = {
    title: 'Components/Avatar',
    component: 'pie-avatar',
    argTypes: {
        aria: {
            description: 'ARIA attributes for the avatar. Offers `label` — use it when no visible text is associated with the avatar. Not applied when `tag` is `div`. The label variant already exposes the initials — set `aria.label` only to override (e.g. to announce the full name). `aria-label` on `pie-avatar` has no effect due to shadow DOM constraints — use the `aria` property instead (e.g. `aria={{ label: \'Example\' }}`).',
            control: 'object',
        },
        label: {
            description: 'User or company name rendered as initials. If `src` is provided, the image is shown instead; if the image fails to load, the user icon is shown.',
            control: 'text',
        },
        size: {
            description: 'The size of the avatar, scaling the container, font and icon together.',
            control: 'select',
            options: sizes,
            defaultValue: {
                summary: defaultProps.size,
            },
        },
        tag: {
            description: 'Set the element tag of the avatar.',
            control: 'select',
            options: tags,
            defaultValue: {
                summary: defaultProps.tag,
            },
        },
        src: {
            description: 'The `src` attribute for the underlying image tag. If the image fails to load, the user icon is rendered instead. Changing `src` retries the load, falling back to the icon again if the new image also fails. The image is decorative (`alt=""`), so an interactive avatar (`tag` of `a` or `button`) showing an image needs an accessible name via the `aria` prop.',
            control: 'text',
        },
        isIcon: {
            description: 'When true, always renders the user icon, even if `label` and `src` are provided. Suitable for representing an entity.',
            control: 'boolean',
            defaultValue: {
                summary: defaultProps.isIcon,
            },
        },
        href: {
            description: 'The URL the avatar links to. Only applied when `tag` is `a`.',
            control: 'text',
        },
        target: {
            description: 'Where to display the linked URL, such as `_self`, `_blank`, `_parent` or `_top`. Only applied when `tag` is `a`.',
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
            defaultValue: {
                summary: defaultProps.variant,
            },
        },
        isSubtle: {
            description: 'When true, applies subtle styling.',
            control: 'boolean',
            defaultValue: {
                summary: defaultProps.isSubtle,
            },
        },
        isUnauthenticated: {
            description: 'When true, renders the user icon using the unauthenticated styling, ignoring the colour variant and `isSubtle` and rendering without a background, other than the hover and active tints on interactive avatars.',
            control: 'boolean',
            defaultValue: {
                summary: defaultProps.isUnauthenticated,
            },
        },
        disabled: {
            description: 'When true, applies disabled styling. Interactive avatars (`tag` of `a` or `button`) cannot be activated and are skipped by Tab. Disabled links omit `href`, `target` and `rel` and are exposed as disabled links. Also applied automatically when the avatar is inside a disabled `pie-radio-group` or `pie-checkbox-group`.',
            control: 'boolean',
            defaultValue: {
                summary: defaultProps.disabled,
            },
        },
        hasOutline: {
            description: 'When set to true, applies a border around the image variant of the avatar.',
            control: 'boolean',
            defaultValue: {
                summary: defaultProps.hasOutline,
            },
        },
    },

    args: defaultArgs,
    parameters: {
        design: {
            type: 'figma',
            url: 'https://www.figma.com/design/pPSC73rPin4csb8DiK1CRr/?node-id=1573-114512',
        },
    },
};

export default avatarStoryMeta;

const Template = ({
    label, tag, src, aria, isIcon, size, href, target, rel, variant, isSubtle, isUnauthenticated, disabled, hasOutline,
}: AvatarProps) => html`
    <pie-avatar
        ?isIcon="${isIcon}"
        ?isSubtle="${isSubtle}"
        ?isUnauthenticated="${isUnauthenticated}"
        ?disabled="${disabled}"
        label="${ifDefined(label)}"
        tag="${ifDefined(tag)}"
        src="${ifDefined(src)}"
        size="${ifDefined(size)}"
        href="${ifDefined(href)}"
        target="${ifDefined(target)}"
        ?hasOutline="${hasOutline}"
        rel="${ifDefined(rel)}"
        variant="${ifDefined(variant)}"
        .aria="${aria}">
    </pie-avatar>
`;

const createAvatarStory = createStory<AvatarProps>(Template, defaultArgs);

export const WithLabel = createAvatarStory();

export const WithImage = createAvatarStory({ src: './static/images/pie-avatar--static-image.jpg' });

export const WithIcon = createAvatarStory({ isIcon: true });
