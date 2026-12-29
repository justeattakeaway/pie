import { type ComponentDefaultProps } from '@justeattakeaway/pie-webc-core';

export const focusManagementModes = ['auto', 'manual'] as const;

export type FocusManagementMode = typeof focusManagementModes[number];

export const positions = ['bottom-start', 'bottom-end', 'top-start', 'top-end'] as const;

export type PopoverPosition = typeof positions[number];

export type PieTrigger = HTMLElement & {
    aria?: {
        controls?: string;
        controlsElement?: Element;
        expanded?: boolean;
        [key: string]: unknown;
    };
};

export type OriginalNativeAria = {
    controls: string | null;
    expanded: string | null;
};

export interface PopoverProps {
    /** The ID of the interactive trigger in the same document or shadow root. */
    trigger?: string;

    /** The ID of this popover, used by the trigger's `aria-controls` relationship. */
    id?: string;

    /** Controlled visibility. Consumers update this in response to the request events. */
    isOpen?: boolean;

    /** Whether Escape returns focus to the trigger. Opening never moves focus automatically. */
    focusManagement?: FocusManagementMode;

    /** Placement above or below the trigger, aligned to its start or end edge. */
    position?: PopoverPosition;
}

export type DefaultProps = ComponentDefaultProps<PopoverProps, 'isOpen' | 'focusManagement' | 'position'>;

export const defaultProps: DefaultProps = {
    isOpen: false,
    focusManagement: 'auto',
    position: 'bottom-start',
};
