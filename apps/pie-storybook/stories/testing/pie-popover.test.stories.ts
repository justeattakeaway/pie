import { html, nothing } from 'lit';
import { type Meta } from '@storybook/web-components';

import '@justeattakeaway/pie-webc/components/popover';
import '@justeattakeaway/pie-webc/components/button';
import '@justeattakeaway/pie-webc/components/icon-button';
import '@justeattakeaway/pie-icons-webc/dist/IconInfoCircle.js';
import { type PopoverProps } from '@justeattakeaway/pie-webc/components/popover';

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
    respondToRequests: true,
    triggerType: 'button',
};

const popoverStoryMeta: PopoverStoryMeta = {
    title: 'Popover',
    component: 'pie-popover',
    argTypes: {},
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
    (event.currentTarget as HTMLElement & { isOpen: boolean }).isOpen = true;
};

const handleClose = (event: Event) => {
    (event.currentTarget as HTMLElement & { isOpen: boolean }).isOpen = false;
};

const renderTrigger = (
    id: string | undefined,
    popoverId: string | undefined,
    isOpen: boolean,
    triggerType: PopoverStoryProps['triggerType'],
) => {
    if (triggerType === 'icon-button') {
        const aria = { label: 'Open popover', controls: popoverId, expanded: isOpen };

        return html`
            <pie-icon-button
                id="${id}"
                .aria=${aria}
                data-test-id="popover-trigger">
                <icon-info-circle></icon-info-circle>
            </pie-icon-button>`;
    }

    const aria = { controls: popoverId, expanded: isOpen };

    return html`
        <pie-button
            id="${id}"
            type="button"
            .aria=${aria}
            data-test-id="popover-trigger">Open popover</pie-button>`;
};

const Template = ({
    id, trigger, isOpen, focusManagement, respondToRequests, triggerType,
}: PopoverStoryProps) => html`
    <div style="position: relative; min-block-size: 200px;">
        ${renderTrigger(trigger, id, isOpen, triggerType)}
        <pie-popover
            id="${id}"
            trigger="${trigger}"
            .focusManagement=${focusManagement}
            ?isOpen="${isOpen}"
            @pie-popover-open="${respondToRequests ? handleOpen : nothing}"
            @pie-popover-close="${respondToRequests ? handleClose : nothing}">
            <button type="button" data-test-id="popover-content-button">Popover action</button>
        </pie-popover>
        <button type="button" data-test-id="outside-focus-target">Outside popover</button>
    </div>
`;

export const Default = createStory<PopoverStoryProps>(Template, defaultArgs)();
