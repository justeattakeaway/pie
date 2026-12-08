import { html } from 'lit';
import { type Meta } from '@storybook/web-components';

import '@justeattakeaway/pie-webc/components/avatar';
import {
    type AvatarProps, defaultProps, tags, sizes,
} from '@justeattakeaway/pie-webc/components/avatar';

import { ifDefined } from 'lit/directives/if-defined.js';
import { createStory } from '../utilities';

type AvatarStoryMeta = Meta<AvatarProps>;

const defaultArgs: AvatarProps = { ...defaultProps, label: 'Foo Bar' };

const avatarStoryMeta: AvatarStoryMeta = {
    title: 'Components/Avatar',
    component: 'pie-avatar',
    argTypes: {
        aria: {
            description: 'ARIA attributes for the avatar. Offers label — use it when no visible text is associated with the avatar. Not applied when tag is `div`.',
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
            description: 'The `src` attribute for the underlying image tag. If the image fails to load, the user icon is rendered instead. Changing `src` retries the load, falling back to the icon again if the new image also fails.',
            control: 'text',
        },
        isIcon: {
            description: 'Sets default icon when true, even if `label` and `src` are provided. Can be used to represent an entity.',
            control: 'boolean',
            defaultValue: {
                summary: defaultProps.isIcon,
            },
        },
    },

    args: defaultArgs,
    parameters: {
        design: {
            type: 'figma',
            url: '',
        },
    },
};

export default avatarStoryMeta;

const Template = ({
    label, tag, src, aria, isIcon, size,
}: AvatarProps) => html`
    <pie-avatar
        ?isIcon="${isIcon}"
        label="${ifDefined(label)}"
        tag="${ifDefined(tag)}"
        src="${ifDefined(src)}"
        size="${ifDefined(size)}"
        .aria="${aria}">
    </pie-avatar>
`;

const createAvatarStory = createStory<AvatarProps>(Template, defaultArgs);

export const WithLabel = createAvatarStory();

export const WithImage = createAvatarStory({ src: './static/images/pie-avatar--static-image.jpg' });

export const WithIcon = createAvatarStory({ isIcon: true });
