import { type ComponentDefaultProps } from '@justeattakeaway/pie-webc-core';

export const tags = ['a', 'button', 'div'] as const;
export const sizes = ['xxsmall', 'xsmall', 'small', 'medium', 'large'] as const;
export const variants = ['neutral', 'brand-01', 'brand-03', 'brand-04', 'brand-05', 'brand-06', 'brand-08'] as const;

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

    /**
    * The colour variant of the component.
    */
    variant?: typeof variants[number];

    /**
    * When true, renders the avatar with subtle styling.
    */
    isSubtle?: boolean;

    /**
    * When true, renders the avatar with the user icon using the unauthenticated styling.
    */
    isUnauthenticated?: boolean;

    /**
    * When true, renders the avatar in a disabled state. Interactive avatars (`tag` of `a` or `button`)
    * cannot be activated, are skipped by Tab and have disabled styling applied. Also applied
    * automatically when the avatar is inside a disabled `pie-radio-group` or `pie-checkbox-group`.
    */
    disabled?: boolean;

    /**
     * When set to true, applies border on the image variant of the pie-avatar.
     */
    hasOutline?: boolean
}

export type DefaultProps = ComponentDefaultProps<AvatarProps, keyof Omit<AvatarProps, 'label' | 'src' | 'aria' | 'href' | 'rel' | 'target'>>;
export const defaultProps: DefaultProps = {
    tag: 'div',
    isIcon: false,
    size: 'small',
    variant: 'neutral',
    isSubtle: false,
    isUnauthenticated: false,
    disabled: false,
    hasOutline: false,
};

export type Initials = {
    visual: string[],
    screenreader: string
}
