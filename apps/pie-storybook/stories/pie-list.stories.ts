import { html, nothing } from 'lit';
import { type Meta } from '@storybook/web-components';

import '@justeattakeaway/pie-webc/components/list';
import '@justeattakeaway/pie-webc/components/list-item';
import '@justeattakeaway/pie-webc/components/thumbnail';
import '@justeattakeaway/pie-webc/components/tag';
import '@justeattakeaway/pie-webc/components/avatar';
import '@justeattakeaway/pie-webc/components/button';
import '@justeattakeaway/pie-icons-webc/dist/IconPlaceholder';
import '@justeattakeaway/pie-icons-webc/dist/IconCheck';
import '@justeattakeaway/pie-icons-webc/dist/IconUser';
import '@justeattakeaway/pie-icons-webc/dist/IconLock';
import '@justeattakeaway/pie-icons-webc/dist/IconNotification';
import '@justeattakeaway/pie-icons-webc/dist/IconLogOut';

import { createStory, type TemplateFunction } from '../utilities';

// The list itself has no props; these are the `pie-list-item` props plus two
// helper controls (`leadingContent` / `trailingContent`) for experimenting with
// the slots. The latter two are not component props.
export type ListPlaygroundProps = {
    primaryText: string;
    secondaryText: string;
    metaText: string;
    isCompact: boolean;
    isBold: boolean;
    hasMedia: boolean;
    hasDivider: boolean;
    disabled: boolean;
    leadingContent: 'none' | 'icon' | 'thumbnail';
    trailingContent: 'none' | 'icon' | 'tag' | 'thumbnail';
};

type ListStoryMeta = Meta<ListPlaygroundProps>;

export const defaultArgs: ListPlaygroundProps = {
    primaryText: 'Primary text',
    secondaryText: 'Secondary text',
    metaText: '',
    isCompact: false,
    isBold: false,
    hasMedia: false,
    hasDivider: true,
    disabled: false,
    leadingContent: 'none',
    trailingContent: 'icon',
};

export const listArgTypes: ListStoryMeta['argTypes'] = {
    primaryText: {
        description: 'The main text of the item. Mutually exclusive with the `primary` slot (if set, the primary slot is not rendered).',
        control: 'text',
    },
    secondaryText: {
        description: 'Optional additional detail, rendered on a second line. Mutually exclusive with the `secondary` slot (if set, the secondary slot is not rendered).',
        control: 'text',
    },
    metaText: {
        description: 'Optional trailing text. Mutually exclusive with the `trailing` slot (if set, the trailing slot is not rendered).',
        control: 'text',
    },
    isCompact: {
        description: 'Reduces the item height. Do not use with secondary text or slotted media.',
        control: 'boolean',
    },
    isBold: {
        description: 'Sets the primary text to a bold font-weight.',
        control: 'boolean',
    },
    hasMedia: {
        description: 'Required to display slotted media (e.g. `pie-thumbnail`). Also reduces block padding on single-line items.',
        control: 'boolean',
    },
    hasDivider: {
        description: 'Renders a divider below the item (omit on the last item in a list).',
        control: 'boolean',
    },
    disabled: {
        description: 'Disables all list items.',
        control: 'boolean',
        table: { defaultValue: { summary: false } },
    },
    leadingContent: {
        description: '**Not a component prop.** Chooses what to slot into the `leading` slot.',
        control: 'select',
        options: ['none', 'icon', 'thumbnail'],
    },
    trailingContent: {
        description: '**Not a component prop.** Chooses what to slot into the `trailing` slot.',
        control: 'select',
        options: ['none', 'icon', 'tag', 'thumbnail'],
    },
    parameters: {
        table: { disable: true },
    },
};

const listStoryMeta: ListStoryMeta = {
    title: 'Components/List',
    component: 'pie-list',
    argTypes: listArgTypes,
    args: defaultArgs,
    excludeStories: ['defaultArgs', 'listArgTypes', 'renderLeading', 'renderTrailing', 'renderItem', 'buildNotes'],
    parameters: {
        design: {
            type: 'figma',
            url: 'https://www.figma.com/design/pPSC73rPin4csb8DiK1CRr/?node-id=1573-114520',
        },
        layout: 'padded',
    },
};

export default listStoryMeta;

// Slot content helpers -------------------------------------------------------

// `isDisabled` is passed by rows that are disabled individually (they have no container group to
// propagate from), so the slotted components are given their own disabled styling: `disabled` on a
// `pie-thumbnail` and `isDimmed` on a `pie-tag`.
export const renderLeading = (leadingContent: ListPlaygroundProps['leadingContent'], isDisabled = false) => {
    if (leadingContent === 'icon') return html`<icon-placeholder slot="leading"></icon-placeholder>`;
    if (leadingContent === 'thumbnail') return html`<pie-thumbnail slot="leading" size="40" backgroundColor="strong" variant="outline" ?disabled=${isDisabled}></pie-thumbnail>`;
    return nothing;
};

export const renderTrailing = (trailingContent: ListPlaygroundProps['trailingContent'], isDisabled = false) => {
    if (trailingContent === 'icon') return html`<icon-placeholder slot="trailing"></icon-placeholder>`;
    if (trailingContent === 'tag') return html`<pie-tag slot="trailing" ?isDimmed=${isDisabled}>Label</pie-tag>`;
    if (trailingContent === 'thumbnail') return html`<pie-thumbnail slot="trailing" size="40" backgroundColor="strong" variant="outline" ?disabled=${isDisabled}></pie-thumbnail>`;
    return nothing;
};

export const renderItem = (args: ListPlaygroundProps, itemStyle = '', hasDivider = false) => html`
    <pie-list-item
        style=${itemStyle}
        .primaryText=${args.primaryText}
        .secondaryText=${args.secondaryText || undefined}
        .metaText=${args.metaText || undefined}
        ?isCompact=${args.isCompact}
        ?isBold=${args.isBold}
        ?hasMedia=${args.hasMedia}
        ?hasDivider=${hasDivider}
        ?disabled=${args.disabled}>
        ${renderLeading(args.leadingContent)}
        ${renderTrailing(args.trailingContent)}
    </pie-list-item>
`;

// Surfaces the component's usage rules when the controls are set to a combination
// that the component intentionally handles (so the behaviour is not surprising).
export const buildNotes = (args: ListPlaygroundProps) => {
    const notes: string[] = [];
    if ((args.leadingContent === 'thumbnail' || args.trailingContent === 'thumbnail') && !args.hasMedia) notes.push('Enable "hasMedia" to display the slotted thumbnail.');
    if (args.isCompact && (args.leadingContent === 'thumbnail' || args.trailingContent === 'thumbnail')) notes.push('Media is not displayed in compact items.');
    if (args.isCompact && args.secondaryText) notes.push('Avoid secondary text in compact items.');
    if (args.metaText && args.trailingContent !== 'none') notes.push('"metaText" replaces the trailing slot, so the trailing content is not shown.');
    return notes;
};

/**
 * Every story renders the same arg-driven list (so the controls are live on all of
 * them). `pie-list` must always have an accessible name; we use `aria-labelledby`
 * pointing at a visible heading (preferred over `aria-label`, so the visible and
 * accessible names stay in sync). `headingId` is unique per story to keep the
 * association valid when several stories render on one docs page. `itemStyle` is applied to each
 * `pie-list-item` (not the list) so item-level CSS variables such as `--list-item-inline-padding`
 * take effect (a value on `pie-list` cannot override the item's own default).
 */
const makeListTemplate = (headingId: string, heading: string, itemStyle = ''): TemplateFunction<ListPlaygroundProps> => (args) => {
    const notes = buildNotes(args);

    return html`
        <style>
            pie-list {
                width: min(500px, 100%);
            }
        </style>
        ${notes.length ? html`<p><strong>Note:</strong> ${notes.join(' ')}</p>` : nothing}
        <h2 id=${headingId}>${heading}</h2>
        <pie-list aria-labelledby=${headingId}>
            ${renderItem(args, itemStyle, args.hasDivider)}
            ${renderItem(args, itemStyle, args.hasDivider)}
            ${renderItem(args, itemStyle, args.hasDivider)}
            ${renderItem(args, itemStyle)}
        </pie-list>
    `;
};

// Stories --------------------------------------------------------------------

/**
 * Interactive example. Use the controls to experiment with the `pie-list-item`
 * properties and slotted content.
 */
export const Default = createStory<ListPlaygroundProps>(
    makeListTemplate('list-playground-heading', 'Example list'),
    defaultArgs,
)();

/**
 * `isBold` sets the primary text to a bold font-weight.
 */
export const Bold = createStory<ListPlaygroundProps>(
    makeListTemplate('list-bold-heading', 'Bold primary text'),
    defaultArgs,
)({ isBold: true });

/**
 * `isCompact` reduces the vertical space of each item. Do not use it with
 * secondary text or slotted media.
 */
export const Compact = createStory<ListPlaygroundProps>(
    makeListTemplate('list-compact-heading', 'Compact'),
    defaultArgs,
)({ isCompact: true, secondaryText: '' });

/**
 * A trailing `pie-tag` slotted into each item.
 */
export const WithTag = createStory<ListPlaygroundProps>(
    makeListTemplate('list-tag-heading', 'Trailing tag'),
    defaultArgs,
)({ trailingContent: 'tag' });

/**
 * `metaText` renders a trailing text string. It is mutually exclusive with the
 * `trailing` slot.
 */
export const MetaText = createStory<ListPlaygroundProps>(
    makeListTemplate('list-meta-heading', 'Meta text'),
    defaultArgs,
)({ metaText: 'Meta text', trailingContent: 'none' });

/**
 * Slotted media (`pie-thumbnail`, always `size="40"`) requires `hasMedia`. Toggle
 * `secondaryText` in the controls to see the block padding adjust.
 */
export const Media = createStory<ListPlaygroundProps>(
    makeListTemplate('list-media-heading', 'Media'),
    defaultArgs,
)({ hasMedia: true, leadingContent: 'thumbnail', trailingContent: 'none' });

/**
 * `--list-item-alignment: center` vertically centres the item content.
 */
export const AlignmentOverride = createStory<ListPlaygroundProps>(
    makeListTemplate('list-alignment-heading', 'Centre aligned', '--list-item-alignment: center;'),
    defaultArgs,
)();

/**
 * `--list-item-inline-padding` sets the inline padding of the items
 * (any spacing token, or `0` to remove it).
 */
export const InlinePaddingOverride = createStory<ListPlaygroundProps>(
    makeListTemplate('list-padding-heading', 'No inline padding', '--list-item-inline-padding: 0;'),
    defaultArgs,
)({ leadingContent: 'none' });

/**
 * Long text wraps within each item.
 */
export const LongText = createStory<ListPlaygroundProps>(
    makeListTemplate('list-long-text-heading', 'Long content'),
    defaultArgs,
)({
    primaryText: 'Primary text that goes on far too long Primary text that goes on far too long',
    secondaryText: 'Secondary text that goes on far too long Secondary text that goes on far too long',
    metaText: 'Some very long awful meta text',
    leadingContent: 'icon',
    trailingContent: 'none',
});

const contacts = [
    { name: 'Carly', email: 'carly@email.com' },
    { name: 'Sanjay', email: 'sanjay@email.com' },
    { name: 'Mei', email: 'mei@email.com' },
];

/**
 * A static list of items, each with a `pie-button` slotted into the `trailing` slot.
 * The rows stay non-interactive — only the buttons are focusable and clickable — so
 * the list still reads as static content to assistive technology.
 */
export const WithButton = createStory<ListPlaygroundProps>(
    (args) => html`
        <style>
            pie-list {
                width: min(500px, 100%);
            }
        </style>
        ${args.isCompact ? html`<p><strong>Note:</strong> Avoid secondary text and slotted media in compact items.</p>` : nothing}
        <pie-list aria-label="Suggested contacts">
            ${contacts.map(({ name, email }, index) => html`
                <pie-list-item
                    primaryText=${name}
                    secondaryText=${email}
                    ?isBold=${args.isBold}
                    ?isCompact=${args.isCompact}
                    ?hasDivider=${args.hasDivider && index < contacts.length - 1}
                    hasMedia
                    style="--list-item-alignment: center;">
                    <pie-avatar slot="leading" label=${name} isSubtle></pie-avatar>
                    <pie-button slot="trailing" size="small-productive" ?disabled=${args.disabled}>Continue</pie-button>
                </pie-list-item>
            `)}
        </pie-list>
    `,
    defaultArgs,
)({}, {
    argTypes: {
        primaryText: { table: { disable: true } },
        secondaryText: { table: { disable: true } },
        metaText: { table: { disable: true } },
        hasMedia: { table: { disable: true } },
        leadingContent: { table: { disable: true } },
        trailingContent: { table: { disable: true } },
        disabled: { description: 'Disables the trailing buttons.', control: 'boolean' },
    },
});
