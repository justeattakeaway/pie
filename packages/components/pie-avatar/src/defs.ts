import { type ComponentDefaultProps } from '@justeattakeaway/pie-webc-core';

export const tags = ['a', 'button', 'div'] as const;
export const sizes = ['xxsmall', 'xsmall', 'small', 'medium', 'large'] as const;

type AriaProps = {
    /**
     * The accessible label for the avatar.
     */
    label?: string;
}

export interface AvatarProps {
    /**
     * The ARIA attributes for the avatar.
     */
    aria?: AriaProps;
    /**
     * Label for the username that will be turned into initials inside the avatar, if provided.
     */
    label?: string;

    /**
     * What HTML element the avatar should be such as button, a  or div.
     */
    tag: typeof tags[number];

    /**
     * The src attribute for the avatar image. When provided, displays an image instead of initials.
     */
    src?: string;

    /**
     * When true, always renders the user icon, even if label and src are provided.
     */
    isIcon?: boolean;

    /**
    * The size of the component.
    */
    size?: typeof sizes[number];

    /**
    * The URL that the hyperlink should point to
    */
    href?: string;

    /**
     * Where to display the linked URL such as _self, _blank, _parent or _top
     */
    target?: string;

    /**
     * What the relationship of the linked URL is
     */
    rel?: string;
}

export type DefaultProps = ComponentDefaultProps<AvatarProps, keyof Omit<AvatarProps, 'label' | 'src' | 'aria' | 'href' | 'rel' | 'target'>>;
export const defaultProps: DefaultProps = {
    tag: 'div',
    isIcon: false,
    size: 'small',
};

export type Initials = {
    visual: string,
    screenreader: string
}
