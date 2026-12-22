import { html, nothing } from 'lit';
import { type Meta } from '@storybook/web-components';

import '@justeattakeaway/pie-webc/components/popover';
import '@justeattakeaway/pie-webc/components/button';
import '@justeattakeaway/pie-webc/components/icon-button';
import '@justeattakeaway/pie-icons-webc/dist/IconInfoCircle.js';
import { focusManagementModes, positions, type PopoverProps } from '@justeattakeaway/pie-webc/components/popover';

import { createStory } from '../../utilities';

type PopoverStoryProps = PopoverProps & {
    respondToRequests: boolean;
    triggerType: 'button' | 'icon-button';
};
type PopoverStoryMeta = Meta<PopoverStoryProps>;

const defaultArgs: PopoverStoryProps = {
    id: 'popover-test-panel',
    trigger: 'popover-test-trigger',
    isOpen: false,
    focusManagement: 'auto',
    position: 'bottom-start',
    respondToRequests: true,
    triggerType: 'button',
};

const popoverStoryMeta: PopoverStoryMeta = {
    title: 'Popover',
    component: 'pie-popover',
    argTypes: {
        focusManagement: { control: 'select', options: focusManagementModes },
        position: { control: 'select', options: positions },
    },
    args: defaultArgs,
    parameters: {
        design: {
            type: 'figma',
            url: '',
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
                .aria=${aria}
                data-test-id="popover-trigger">
                <icon-info-circle></icon-info-circle>
            </pie-icon-button>`;
    }

    const aria = { expanded: isOpen };

    return html`
        <pie-button
            id="${id}"
            type="button"
            .aria=${aria}
            data-test-id="popover-trigger">Open popover</pie-button>`;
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
            <pie-button type="button" size="xsmall" data-test-id="popover-content-button">Popover action</pie-button>
        </pie-popover>
        <pie-button type="button" data-test-id="outside-focus-target">Outside popover</pie-button>
    </div>
`;

export const Default = createStory<PopoverStoryProps>(Template, defaultArgs)();

const PlacementTemplate = ({ position, isOpen }: PopoverStoryProps) => html`
    <div data-test-id="placement-anchor" style="position: relative; width: 400px; height: 400px; margin: 100px;">
        <pie-button id="placement-trigger" data-test-id="placement-trigger" style="position: absolute; left: 140px; top: 170px;">Trigger</pie-button>
        <pie-popover
            id="placement-panel"
            trigger="placement-trigger"
            position=${position}
            ?isOpen=${isOpen}
            style="--popover-inline-size: 220px; --popover-max-block-size: 120px;">
            <div data-test-id="long-content-actions" style="display: flex; flex-direction: column; gap: var(--dt-spacing-b);">
                ${Array.from({ length: 10 }, (_, i) => html`<pie-button type="button" size="xsmall" variant="secondary" isFullWidth data-test-id="long-content-${i}">Action ${i + 1}</pie-button>`)}
            </div>
        </pie-popover>
    </div>
`;

export const Placement = createStory<PopoverStoryProps>(PlacementTemplate, { ...defaultArgs, isOpen: true })();

type PopoverVisualStoryProps = PopoverStoryProps & {
    scenario: 'default' | 'short' | 'wide' | 'fixed' | 'min-width' | 'max-width' | 'below-min' | 'long' | 'custom' | 'clipped' | 'scaled' | 'narrow';
    caption?: string;
};

const VisualTemplate = ({
    position, isOpen, triggerType, scenario, caption,
}: PopoverVisualStoryProps) => {
    const isLong = scenario === 'long';
    const isClipped = scenario === 'clipped';
    const surfaceStyles: Record<PopoverVisualStoryProps['scenario'], string> = {
        default: '',
        short: '',
        wide: '',
        fixed: '--popover-inline-size: 280px;',
        'min-width': '--popover-min-inline-size: 240px;',
        'max-width': '--popover-max-inline-size: 180px;',
        'below-min': '--popover-inline-size: 120px; --popover-min-inline-size: 80px;',
        long: '--popover-inline-size: 220px; --popover-max-block-size: 144px;',
        custom: '--popover-inline-size: 220px; --popover-background-color: var(--dt-color-container-strong); --popover-padding-block: 24px; --popover-padding-inline: 24px; --popover-border-radius: 24px; --popover-box-shadow: none; --popover-offset: 20px;',
        clipped: '--popover-inline-size: 220px;',
        scaled: '',
        narrow: '--popover-inline-size: 200px; --popover-max-inline-size: 100%;',
    };

    let content = 'Helpful information';
    if (scenario === 'short' || scenario === 'min-width' || scenario === 'below-min') content = 'Short';
    if (scenario === 'wide' || scenario === 'max-width') {
        content = 'Supplementary information for your order.';
    }

    const trigger = triggerType === 'icon-button'
        ? html`<pie-icon-button id="visual-trigger" class="popoverVisual-trigger" data-test-id="visual-trigger" .aria=${{ label: 'Open popover' }}><icon-info-circle></icon-info-circle></pie-icon-button>`
        : html`<pie-button id="visual-trigger" class="popoverVisual-trigger" data-test-id="visual-trigger" type="button">Trigger</pie-button>`;
    const slotContent = isLong
        ? html`<div data-test-id="visual-actions" style="display: flex; flex-direction: column; gap: var(--dt-spacing-b);">
            ${Array.from({ length: 10 }, (_, i) => html`<pie-button type="button" size="xsmall" variant="secondary" isFullWidth data-test-id="visual-option-${i}">Action ${i + 1}</pie-button>`)}
        </div>`
        : html`<p class="popoverVisual-content">${content}</p>`;

    return html`
        <style>
            .popoverVisual {
                box-sizing: border-box;
                width: min(480px, calc(100vw - 32px));
                padding: 16px;
                color: var(--dt-color-content-default);
            }
            .popoverVisual-anchor {
                position: relative;
                box-sizing: border-box;
                width: min(440px, 100%);
                height: 400px;
                margin: auto;
                border: 1px dashed var(--dt-color-border-default);
            }
            .popoverVisual-anchor.is-clipped {
                height: 210px;
                overflow: hidden;
            }
            .popoverVisual-anchor.is-scaled {
                transform: scale(0.8);
            }
            .popoverVisual-trigger {
                position: absolute;
                left: 50%;
                top: 165px;
                transform: translateX(-50%);
            }
            .popoverVisual-anchor.is-clipped .popoverVisual-trigger {
                top: 120px;
            }
            .popoverVisual-content {
                margin: 0;
                overflow-wrap: anywhere;
            }
            .popoverVisual-caption {
                margin: 0 0 var(--dt-spacing-b);
                color: var(--dt-color-content-subdued);
            }
        </style>
        <div class="popoverVisual">
            ${caption ? html`<p class="popoverVisual-caption" data-test-id="visual-caption">${caption}</p>` : nothing}
            <div class="popoverVisual-anchor ${isClipped ? 'is-clipped' : ''} ${scenario === 'scaled' ? 'is-scaled' : ''}" data-test-id="visual-anchor">
                ${trigger}
                <pie-popover id="visual-panel" trigger="visual-trigger" position=${position} ?isOpen=${isOpen} style=${surfaceStyles[scenario]}>
                    ${slotContent}
                </pie-popover>
            </div>
        </div>
    `;
};

export const Visual = createStory<PopoverVisualStoryProps>(VisualTemplate, {
    ...defaultArgs,
    isOpen: true,
    scenario: 'default',
    caption: '',
})({}, { bgColor: 'background-subtle' });
