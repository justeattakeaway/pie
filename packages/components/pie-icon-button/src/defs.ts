import { type ComponentDefaultProps } from '@justeattakeaway/pie-webc-core';

export const sizes = ['xsmall', 'small', 'medium', 'large'] as const;
export const variants = ['primary', 'primary-alternative', 'primary-alternative-dark', 'secondary', 'outline', 'ghost',
    'ghost-secondary', 'ghost-secondary-dark', 'inverse', 'inverse-outline', 'ghost-inverse', 'ghost-inverse-light', 'translucent'] as const;

type AriaProps = {
    label?: string;
    labelledby?: string;
    describedby?: string;

    /**
     * The accessible description for the icon button. Rendered as an `aria-description`
     * attribute, so the text travels as a string and is not bound by IDREF resolution.
     */
    description?: string;
    expanded?: boolean;
    controls?: string;
    /** The controlled element, for an ARIA relationship across shadow boundaries. Takes precedence over `controls`. */
    controlsElement?: Element;
    haspopup?: boolean | 'menu' | 'listbox' | 'tree' | 'grid' | 'dialog';
};

export interface IconButtonProps {
    /**
     * The ARIA attributes available to use on the icon button. Offers label, labelledby, describedby, description, expanded, controls and haspopup.
     */
    aria?: AriaProps;

    /**
     * (Optional) What size the button should be.
     * @default "medium"
     */
    size?: typeof sizes[number];
    /**
     * (Optional) What style variant the button should be such as primary, outline or ghost.
     * @default "primary"
     */
    variant?: typeof variants[number];
    /**
     * (Optional) When true, the button element is disabled.
     * @default false
     */
    disabled?: boolean;
    /**
     * (Optional) When true, a loading spinner is rendered.
     * @default false
     */
    isLoading?: boolean;
}

export type DefaultProps = ComponentDefaultProps<IconButtonProps, keyof Omit<IconButtonProps, 'aria'>>;

export const defaultProps: DefaultProps = {
    size: 'medium',
    variant: 'primary',
    disabled: false,
    isLoading: false,
};
