import { html, nothing } from 'lit';
import { styleMap } from 'lit/directives/style-map.js';
import { type Meta } from '@storybook/web-components';

import '@justeattakeaway/pie-webc/components/popover';
import '@justeattakeaway/pie-webc/components/button';
import '@justeattakeaway/pie-webc/components/icon-button';
import '@justeattakeaway/pie-icons-webc/dist/IconInfoCircle.js';
import { focusManagementModes, positions, type PopoverProps } from '@justeattakeaway/pie-webc/components/popover';

import { createStory } from '../utilities';

type PopoverCssVariables = {
    '--popover-background-color'?: string;
    '--popover-padding-block'?: string;
    '--popover-padding-inline'?: string;
    '--popover-border-radius'?: string;
    '--popover-box-shadow'?: string;
    '--popover-offset'?: string;
    '--popover-inline-size'?: string;
    '--popover-min-inline-size'?: string;
    '--popover-max-inline-size'?: string;
    '--popover-max-block-size'?: string;
};

type PopoverStoryProps = PopoverProps & PopoverCssVariables & {
    respondToRequests: boolean;
    triggerType: 'button' | 'icon-button';
};

type PopoverStoryMeta = Meta<PopoverStoryProps>;

const defaultArgs: PopoverProps = {
    id: 'popover-default-panel',
    trigger: 'popover-default-trigger',
    isOpen: true,
    focusManagement: 'auto',
    position: 'bottom-start',
};

const popoverStoryMeta: PopoverStoryMeta = {
    title: 'Components/Popover',
    component: 'pie-popover',
    argTypes: {
        id: {
            description: 'The popover ID used to associate the trigger with this surface.',
        },
        trigger: {
            description: 'The ID of the interactive trigger in the same document or shadow root.',
        },
        isOpen: {
            control: 'boolean',
            description: 'Controls visibility. Update this in response to open and close request events.',
        },
        focusManagement: {
            control: 'radio',
            options: focusManagementModes,
            description: 'In auto mode, Escape returns focus to the trigger. In manual mode, the consumer manages focus.',
        },
        respondToRequests: {
            control: 'boolean',
            description: 'Controls whether this example updates isOpen in response to open and close requests.',
            table: { category: 'Story controls' },
        },
        position: {
            control: 'select',
            options: positions,
            description: 'Placement relative to the trigger; start and end follow the writing direction.',
        },
        '--popover-background-color': {
            control: 'text',
            description: 'Surface background.',
            table: { category: 'CSS Variables', defaultValue: { summary: 'var(--dt-color-container-default)' } },
        },
        '--popover-padding-block': {
            control: 'text',
            description: 'Surface and scroll padding on the block axis.',
            table: { category: 'CSS Variables', defaultValue: { summary: 'var(--dt-spacing-b)' } },
        },
        '--popover-padding-inline': {
            control: 'text',
            description: 'Surface and scroll padding on the inline axis.',
            table: { category: 'CSS Variables', defaultValue: { summary: 'var(--dt-spacing-b)' } },
        },
        '--popover-border-radius': {
            control: 'text',
            description: 'Surface corner radius.',
            table: { category: 'CSS Variables', defaultValue: { summary: 'var(--dt-radius-rounded-c)' } },
        },
        '--popover-box-shadow': {
            control: 'text',
            description: 'Surface elevation.',
            table: { category: 'CSS Variables', defaultValue: { summary: 'var(--dt-elevation-below-10)' } },
        },
        '--popover-offset': {
            control: 'text',
            description: 'Gap from the trigger.',
            table: { category: 'CSS Variables', defaultValue: { summary: 'var(--dt-spacing-b)' } },
        },
        '--popover-inline-size': {
            control: 'text',
            description: 'Surface width.',
            table: { category: 'CSS Variables', defaultValue: { summary: 'max-content' } },
        },
        '--popover-min-inline-size': {
            control: 'text',
            description: 'Minimum surface width.',
            table: { category: 'CSS Variables', defaultValue: { summary: '160px' } },
        },
        '--popover-max-inline-size': {
            control: 'text',
            description: 'Maximum surface width.',
            table: { category: 'CSS Variables', defaultValue: { summary: 'none' } },
        },
        '--popover-max-block-size': {
            control: 'text',
            description: 'Maximum surface height; overflowing content scrolls.',
            table: { category: 'CSS Variables', defaultValue: { summary: 'none' } },
        },
    },
    args: defaultArgs,
    parameters: {
        design: {
            type: 'figma',
            url: 'https://www.figma.com/design/pPSC73rPin4csb8DiK1CRr/%E2%9C%A8--Core--Web-Components--PIE-3-?node-id=46740-52483',
        },
    },
};

export default popoverStoryMeta;

const handleOpen = (event: Event) => {
    if (event.target !== event.currentTarget) return;
    (event.currentTarget as HTMLElement & { isOpen: boolean }).isOpen = true;
};

const handleClose = (event: Event) => {
    if (event.target !== event.currentTarget) return;
    (event.currentTarget as HTMLElement & { isOpen: boolean }).isOpen = false;
};

const defaultStoryArgs: PopoverStoryProps = {
    ...defaultArgs,
    respondToRequests: true,
    triggerType: 'button',
};

const renderTrigger = (
    id: string | undefined,
    isOpen: boolean,
    triggerType: PopoverStoryProps['triggerType'],
) => {
    if (triggerType === 'icon-button') {
        const aria = { label: 'Open popover', expanded: isOpen };

        return html`
            <pie-icon-button
                id="${id}"
                .aria=${aria}>
                <icon-info-circle></icon-info-circle>
            </pie-icon-button>`;
    }

    const aria = { expanded: isOpen };

    return html`<pie-button id="${id}" type="button" .aria=${aria}>Open popover</pie-button>`;
};

const Template = ({
    id, trigger, isOpen, focusManagement, position, respondToRequests, triggerType,
    '--popover-background-color': backgroundColor,
    '--popover-padding-block': paddingBlock,
    '--popover-padding-inline': paddingInline,
    '--popover-border-radius': borderRadius,
    '--popover-box-shadow': boxShadow,
    '--popover-offset': offset,
    '--popover-inline-size': inlineSize,
    '--popover-min-inline-size': minInlineSize,
    '--popover-max-inline-size': maxInlineSize,
    '--popover-max-block-size': maxBlockSize,
}: PopoverStoryProps) => {
    const cssVariables = styleMap({
        '--popover-background-color': backgroundColor || null,
        '--popover-padding-block': paddingBlock || null,
        '--popover-padding-inline': paddingInline || null,
        '--popover-border-radius': borderRadius || null,
        '--popover-box-shadow': boxShadow || null,
        '--popover-offset': offset || null,
        '--popover-inline-size': inlineSize || null,
        '--popover-min-inline-size': minInlineSize || null,
        '--popover-max-inline-size': maxInlineSize || null,
        '--popover-max-block-size': maxBlockSize || null,
    });

    return html`
    <div style="position: relative; min-block-size: 200px;">
        ${renderTrigger(trigger, isOpen, triggerType)}
        <pie-popover
            id="${id}"
            trigger="${trigger}"
            focusManagement=${focusManagement}
            position=${position}
            style=${cssVariables}
            ?isOpen="${isOpen}"
            @pie-popover-open="${respondToRequests ? handleOpen : nothing}"
            @pie-popover-close="${respondToRequests ? handleClose : nothing}">
            <div>
                <p>Popover content can include any consumer-provided content.</p>
                <pie-button type="button" size="xsmall">Popover action</pie-button>
            </div>
        </pie-popover>
    </div>
`;
};

export const Default = createStory<PopoverStoryProps>(Template, defaultStoryArgs)();
