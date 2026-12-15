import { html, nothing } from 'lit';
import { type Meta } from '@storybook/web-components';

import '@justeattakeaway/pie-webc/components/popover';
import '@justeattakeaway/pie-webc/components/button';
import '@justeattakeaway/pie-webc/components/icon-button';
import '@justeattakeaway/pie-icons-webc/dist/IconInfoCircle.js';
import { focusManagementModes, positions, type PopoverProps } from '@justeattakeaway/pie-webc/components/popover';

import { createStory } from '../utilities';

type PopoverStoryMeta = Meta<PopoverProps>;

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
        position: {
            control: 'select',
            options: positions,
            description: 'Placement relative to the trigger; start and end follow the writing direction.',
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

type PopoverStoryProps = PopoverProps & {
    respondToRequests: boolean;
    triggerType: 'button' | 'icon-button';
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
}: PopoverStoryProps) => html`
    <div style="position: relative; min-block-size: 200px;">
        ${renderTrigger(trigger, isOpen, triggerType)}
        <pie-popover
            id="${id}"
            trigger="${trigger}"
            focusManagement=${focusManagement}
            position=${position}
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

export const Default = createStory<PopoverStoryProps>(Template, defaultStoryArgs)();

const ConstrainedContentTemplate = () => html`
    <div dir="rtl" style="position: relative; padding-block-start: 160px;">
        <pie-button id="popover-long-trigger" type="button">Open popover</pie-button>
        <pie-popover
            id="popover-long-panel"
            trigger="popover-long-trigger"
            position="top-end"
            style="--popover-inline-size: 220px; --popover-max-inline-size: 100%; --popover-max-block-size: 120px;"
            @pie-popover-open="${handleOpen}"
            @pie-popover-close="${handleClose}">
            <div style="display: flex; flex-direction: column; gap: var(--dt-spacing-b);">
                ${Array.from({ length: 10 }, (_, i) => html`<pie-button type="button" size="xsmall" variant="secondary">Action ${i + 1}</pie-button>`)}
            </div>
        </pie-popover>
    </div>
`;

export const ConstrainedContent = createStory<PopoverStoryProps>(ConstrainedContentTemplate, defaultStoryArgs)();
