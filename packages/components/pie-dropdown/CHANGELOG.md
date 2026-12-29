# @justeattakeaway/pie-dropdown

## 0.2.2

### Patch Changes

- Updated dependencies [[`0410423`](https://github.com/justeattakeaway/pie/commit/0410423d2548474fa6551549d6a6df8caf30d359)]:
  - @justeattakeaway/pie-icons-webc@1.33.0
  - @justeattakeaway/pie-assistive-text@1.0.24
  - @justeattakeaway/pie-chip@1.0.25
  - @justeattakeaway/pie-checkbox@1.4.18
  - @justeattakeaway/pie-checkbox-group@1.2.20

## 0.2.1

### Patch Changes

- Updated dependencies [[`4c8e13b`](https://github.com/justeattakeaway/pie/commit/4c8e13b268fae989ebe2ab4c69b7056c474830fc)]:
  - @justeattakeaway/pie-list@1.1.4

## 0.2.0

### Minor Changes

- [Changed] - Updated Drodown component to Beta ([#3408](https://github.com/justeattakeaway/pie/pull/3408)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.1.6

### Patch Changes

- Updated dependencies [[`97ecc27`](https://github.com/justeattakeaway/pie/commit/97ecc27a747230d538266dd6434ad784b4c7dc14), [`c852b19`](https://github.com/justeattakeaway/pie/commit/c852b196e3ce21cac1b729ffbc864903661c7030)]:
  - @justeattakeaway/pie-webc-core@22.2.0
  - @justeattakeaway/pie-assistive-text@1.0.23
  - @justeattakeaway/pie-checkbox@1.4.17
  - @justeattakeaway/pie-checkbox-group@1.2.19
  - @justeattakeaway/pie-chip@1.0.24
  - @justeattakeaway/pie-form-label@1.0.5
  - @justeattakeaway/pie-list@1.1.3
  - @justeattakeaway/pie-spinner@1.5.15
  - @justeattakeaway/pie-icons-webc@1.32.3

## 0.1.5

### Patch Changes

- [Changed] - Published to npm with trusted publishing, so each version on npm shows the commit and workflow run that built it. ([#3373](https://github.com/justeattakeaway/pie/pull/3373)) by [@siggerzz](https://github.com/siggerzz)

- Updated dependencies [[`cf43f53`](https://github.com/justeattakeaway/pie/commit/cf43f5376a3851bd2f76383d6df73ac7ed1c8bbf)]:
  - @justeattakeaway/pie-assistive-text@1.0.22
  - @justeattakeaway/pie-checkbox@1.4.16
  - @justeattakeaway/pie-checkbox-group@1.2.18
  - @justeattakeaway/pie-chip@1.0.23
  - @justeattakeaway/pie-form-label@1.0.4
  - @justeattakeaway/pie-list@1.1.2
  - @justeattakeaway/pie-spinner@1.5.14
  - @justeattakeaway/pie-webc-core@22.1.2
  - @justeattakeaway/pie-icons-webc@1.32.2

## 0.1.4

### Patch Changes

- [Changed] - Dependency updates: element-internals-polyfill 1.3.11 → 1.3.13 ([#3359](https://github.com/justeattakeaway/pie/pull/3359)) by [@dependabot](https://github.com/apps/dependabot)

## 0.1.3

### Patch Changes

- Updated dependencies [[`a87d3ed`](https://github.com/justeattakeaway/pie/commit/a87d3ed3127dd7a79389b1edd9fdffc9076f46c2), [`a87d3ed`](https://github.com/justeattakeaway/pie/commit/a87d3ed3127dd7a79389b1edd9fdffc9076f46c2)]:
  - @justeattakeaway/pie-list@1.1.1
  - @justeattakeaway/pie-webc-core@22.1.1
  - @justeattakeaway/pie-icons-webc@1.32.1
  - @justeattakeaway/pie-assistive-text@1.0.21
  - @justeattakeaway/pie-checkbox@1.4.15
  - @justeattakeaway/pie-checkbox-group@1.2.17
  - @justeattakeaway/pie-chip@1.0.22
  - @justeattakeaway/pie-form-label@1.0.3
  - @justeattakeaway/pie-spinner@1.5.13

## 0.1.2

### Patch Changes

- Updated dependencies [[`400f709`](https://github.com/justeattakeaway/pie/commit/400f7098cadc6632c0584ede5bfd0d27e025a854)]:
  - @justeattakeaway/pie-icons-webc@1.32.0
  - @justeattakeaway/pie-assistive-text@1.0.20
  - @justeattakeaway/pie-chip@1.0.21
  - @justeattakeaway/pie-checkbox@1.4.14
  - @justeattakeaway/pie-checkbox-group@1.2.16

## 0.1.1

### Patch Changes

- [Changed] - Updated README code examples to use native HTML and React instead of Lit template syntax, and added a multi-select searchable example ([#3340](https://github.com/justeattakeaway/pie/pull/3340)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.1.0

### Minor Changes

- [Added] - New `pie-dropdown` component: a form-associated dropdown supporting single and multi selection, an optional search field, loading and no-results states, and full keyboard and screen reader support (single select uses a listbox with roving focus; multi select uses checkbox rows inside a checkbox group). The component is server-side rendering safe (declarative shadow root, deterministic internal ids) and works in controlled and uncontrolled modes: the `value` prop drives the component, and the `change` event (exposed as `onChange` in the generated React wrapper — read the value from `event.target.value`) flows changes back, including when the owning form is reset (custom behaviour, unlike native controls). ([#3292](https://github.com/justeattakeaway/pie/pull/3292)) by [@jamieomaguire](https://github.com/jamieomaguire)

  [Added] - The popover is positioned with CSS directly below the field and never flips above it; note it is clipped by a scrollable or `overflow: hidden` ancestor, so give the field room below it inside such containers. The listbox stays mounted (hidden while closed) after first open so re-opens do not re-insert it and interrupt screen reader announcements, and the focused option is visibly indicated with the PIE focus ring however the popover was opened.

  [Added] - Non-searchable fields open on click or keyboard focus (focus-open never moves focus — the arrow keys move focus into the option list, never `Tab`, so the field's other controls stay reachable); searchable fields open on the first keystroke, the arrow keys, a click or the chevron — not on focus, so the `aria-expanded` state change never interrupts the field's focus announcement. The chevron is the pointer way out in searchable variants; the caret always stays in the search field. The popover's scroll position resets on every open, so the list always starts at the top (a keyboard open still scrolls the selected option into view, matching a native `<select>`).

  [Added] - Search filters options whose primary or secondary text contains the typed text, case-insensitively; typing while focused on an option returns focus to the search field and filters. Options set while the popover is open — e.g. fetched asynchronously in response to `pie-dropdown-search` — are rendered immediately. Selecting from filtered results shows the selection in the field and clears the search, so the next open starts from the full list.

  [Added] - In multi-select variants with a selection, the count chip's close button is the first tab stop (the trigger is skipped while the chip is shown) and opens the popover on keyboard focus, so keyboard users can clear every selection and Tab straight to the options. The clear affordances (the chip's close button and the single-select clear button) append the field's accessible name to their own for screen reader context, e.g. "Clear all 2 selections, Meal", and are fully disabled when the field is disabled.

  [Added] - Each option accepts an `icon` — the tag name of a registered `pie-icons-webc` element, e.g. `'icon-food'` — which the dropdown renders as the option's leading icon in single-select rows and, while selected, in the field alongside the selection text (open or closed, searching or not; multi-select rows host checkboxes and show no option icons). The app imports the icons it uses (the dropdown renders the tag but never bundles icons); unset or invalid tag names render no icon. All copy is consumer-supplied — the component ships no hard-coded strings: `loadingText`, `noResultsText`, `optionsAvailableText`, `selectedCountText`, `noSelectionText` and the clear affordances' accessible names (`aria.clearSelection` / `aria.clearAllSelections`) render nothing when unset (the spinner still shows while loading, the count chip falls back to the bare count, and a missing required selection still blocks submission with an empty message). `{count}` placeholders are supported in `selectedCountText`, `optionsAvailableText` and `aria.clearAllSelections`, and `assistiveText` is announced as the field's accessible description.

  [Added] - `RovingTabindexController` exported from `pie-webc-core` for arrow-key, Home/End and type-ahead navigation across a group of items. An `isTabbable` option removes the group from the page tab sequence entirely, and an `isTypeaheadEnabled` option disables type-ahead, for combobox-style popovers where the field is the single tab stop and printable characters belong in the textbox.

  [Added] - New `option` interaction type on `pie-list-item`: the item becomes an `option` row with interactive states, for use inside listbox-style containers such as the dropdown popover; selection state and focus remain owned by the container.

  [Added] - `pie-dropdown` re-exported from the `pie-webc` umbrella package.

### Patch Changes

- Updated dependencies [[`7dff68c`](https://github.com/justeattakeaway/pie/commit/7dff68ca731b7ad07387aa2da23ac51a8d030fb7)]:
  - @justeattakeaway/pie-list@1.1.0
  - @justeattakeaway/pie-webc-core@22.1.0
  - @justeattakeaway/pie-assistive-text@1.0.19
  - @justeattakeaway/pie-checkbox@1.4.13
  - @justeattakeaway/pie-checkbox-group@1.2.15
  - @justeattakeaway/pie-chip@1.0.20
  - @justeattakeaway/pie-form-label@1.0.2
  - @justeattakeaway/pie-spinner@1.5.12
  - @justeattakeaway/pie-icons-webc@1.31.1
