# @justeattakeaway/pie-webc

## 1.4.3

### Patch Changes

- Updated dependencies [[`80e30d2`](https://github.com/justeattakeaway/pie/commit/80e30d27858e3aa1b7fe69b56c82c68a537e2d6e), [`25e73dc`](https://github.com/justeattakeaway/pie/commit/25e73dc627ddc1048394ae0c54e25b0b26a3b29c)]:
  - @justeattakeaway/pie-avatar@0.14.0
  - @justeattakeaway/pie-accordion@1.0.9
  - @justeattakeaway/pie-assistive-text@1.0.24
  - @justeattakeaway/pie-breadcrumb@1.0.26
  - @justeattakeaway/pie-chip@1.0.25
  - @justeattakeaway/pie-dropdown@0.2.2
  - @justeattakeaway/pie-icon-button@2.9.1
  - @justeattakeaway/pie-link@1.5.17
  - @justeattakeaway/pie-modal@1.27.24
  - @justeattakeaway/pie-notification@1.0.10
  - @justeattakeaway/pie-pagination@0.3.4
  - @justeattakeaway/pie-switch@2.7.16
  - @justeattakeaway/pie-text-input@0.31.7
  - @justeattakeaway/pie-toast@1.2.15
  - @justeattakeaway/pie-tooltip@0.8.7
  - @justeattakeaway/pie-checkbox@1.4.18
  - @justeattakeaway/pie-checkbox-group@1.2.20
  - @justeattakeaway/pie-radio-group@1.2.21
  - @justeattakeaway/pie-select@0.10.7
  - @justeattakeaway/pie-textarea@0.23.19
  - @justeattakeaway/pie-cookie-banner@1.12.10
  - @justeattakeaway/pie-toast-provider@1.3.12

## 1.4.2

### Patch Changes

- Updated dependencies [[`8773e1b`](https://github.com/justeattakeaway/pie/commit/8773e1bd65e822e2e58f7cb874dcd6cd273408d4)]:
  - @justeattakeaway/pie-avatar@0.13.0

## 1.4.1

### Patch Changes

- Updated dependencies [[`4b3f958`](https://github.com/justeattakeaway/pie/commit/4b3f958523482da9f10345bd32e15c6d27877fe5)]:
  - @justeattakeaway/pie-cookie-banner@1.12.9

## 1.4.0

### Minor Changes

- [Added] - Added popover placement and surface sizing options, including scrolling for constrained content. ([#3406](https://github.com/justeattakeaway/pie/pull/3406)) by [@jamieomaguire](https://github.com/jamieomaguire)

  [Changed] - Split popover surface padding into block and inline CSS variables.

### Patch Changes

- Updated dependencies [[`4c8e13b`](https://github.com/justeattakeaway/pie/commit/4c8e13b268fae989ebe2ab4c69b7056c474830fc), [`d3dfe44`](https://github.com/justeattakeaway/pie/commit/d3dfe44cc82adfb18e46a1fa56ae3c145fdaea8a)]:
  - @justeattakeaway/pie-list@1.1.4
  - @justeattakeaway/pie-popover@0.3.0
  - @justeattakeaway/pie-dropdown@0.2.1

## 1.3.2

### Patch Changes

- Updated dependencies [[`daad65b`](https://github.com/justeattakeaway/pie/commit/daad65bd1c1bf09d562fb9c0bb549239fefe57f8)]:
  - @justeattakeaway/pie-avatar@0.12.0

## 1.3.1

### Patch Changes

- Updated dependencies [[`386b9c2`](https://github.com/justeattakeaway/pie/commit/386b9c233647f9c8b272d5b5bb538bbcc5372f3a)]:
  - @justeattakeaway/pie-dropdown@0.2.0

## 1.3.0

### Minor Changes

- [Added] - Added a controlled popover with PIE trigger support, accessible dismissal behaviour and a token-based surface. ([#3388](https://github.com/justeattakeaway/pie/pull/3388)) by [@jamieomaguire](https://github.com/jamieomaguire)

  [Added] - Added `aria.controls` support to `pie-button`.
  [Added] - Added `aria.controlsElement` to PIE button and icon button for cross-shadow ARIA relationships.
  [Added] - Added a shared `syncAriaControls` utility for interactive elements.
  [Fixed] - PIE button and icon-button hosts now forward programmatic focus to their internal interactive elements when shadow-root focus delegation is unavailable.
  [Fixed] - Connected PIE popover triggers to their controlled surface without invalid cross-shadow ID references.
  [Fixed] - Prevented closed or unrelated popovers from moving focus when Escape is pressed.
  [Fixed] - Isolated popover interactions and protected shared trigger ownership.
  [Changed] - Improved popover trigger lookup on pages with many elements.

### Patch Changes

- Updated dependencies [[`97ecc27`](https://github.com/justeattakeaway/pie/commit/97ecc27a747230d538266dd6434ad784b4c7dc14), [`f0cd1ab`](https://github.com/justeattakeaway/pie/commit/f0cd1ab5597b340b8e317c7cd06b17e7e0e9c3cb), [`f81f4ca`](https://github.com/justeattakeaway/pie/commit/f81f4cae1fd1165e95a51f1deefabaa6ce48f42c), [`49965a2`](https://github.com/justeattakeaway/pie/commit/49965a23867d5235edabb66770d652a4a6fb9f9b)]:
  - @justeattakeaway/pie-popover@0.2.0
  - @justeattakeaway/pie-button@1.17.0
  - @justeattakeaway/pie-icon-button@2.9.0
  - @justeattakeaway/pie-avatar@0.11.0
  - @justeattakeaway/pie-cookie-banner@1.12.8
  - @justeattakeaway/pie-modal@1.27.23
  - @justeattakeaway/pie-pagination@0.3.3
  - @justeattakeaway/pie-toast@1.2.14
  - @justeattakeaway/pie-notification@1.0.9
  - @justeattakeaway/pie-tooltip@0.8.6
  - @justeattakeaway/pie-accordion@1.0.8
  - @justeattakeaway/pie-assistive-text@1.0.23
  - @justeattakeaway/pie-breadcrumb@1.0.25
  - @justeattakeaway/pie-card@2.0.4
  - @justeattakeaway/pie-checkbox@1.4.17
  - @justeattakeaway/pie-checkbox-group@1.2.19
  - @justeattakeaway/pie-chip@1.0.24
  - @justeattakeaway/pie-data-table@0.4.5
  - @justeattakeaway/pie-divider@1.5.42
  - @justeattakeaway/pie-dropdown@0.1.6
  - @justeattakeaway/pie-form-label@1.0.5
  - @justeattakeaway/pie-icon-with-background@0.4.10
  - @justeattakeaway/pie-link@1.5.16
  - @justeattakeaway/pie-list@1.1.3
  - @justeattakeaway/pie-lottie-player@1.0.5
  - @justeattakeaway/pie-radio@1.2.13
  - @justeattakeaway/pie-radio-group@1.2.20
  - @justeattakeaway/pie-select@0.10.6
  - @justeattakeaway/pie-skeleton@0.5.2
  - @justeattakeaway/pie-spinner@1.5.15
  - @justeattakeaway/pie-switch@2.7.15
  - @justeattakeaway/pie-tabs@0.1.42
  - @justeattakeaway/pie-tag@1.1.10
  - @justeattakeaway/pie-text-input@0.31.6
  - @justeattakeaway/pie-textarea@0.23.18
  - @justeattakeaway/pie-thumbnail@1.0.5
  - @justeattakeaway/pie-toast-provider@1.3.11

## 1.2.1

### Patch Changes

- [Changed] - Published to npm with trusted publishing, so each version on npm shows the commit and workflow run that built it. ([#3373](https://github.com/justeattakeaway/pie/pull/3373)) by [@siggerzz](https://github.com/siggerzz)

- Updated dependencies [[`cf43f53`](https://github.com/justeattakeaway/pie/commit/cf43f5376a3851bd2f76383d6df73ac7ed1c8bbf)]:
  - @justeattakeaway/pie-accordion@1.0.7
  - @justeattakeaway/pie-assistive-text@1.0.22
  - @justeattakeaway/pie-avatar@0.10.1
  - @justeattakeaway/pie-breadcrumb@1.0.24
  - @justeattakeaway/pie-button@1.16.4
  - @justeattakeaway/pie-card@2.0.3
  - @justeattakeaway/pie-checkbox@1.4.16
  - @justeattakeaway/pie-checkbox-group@1.2.18
  - @justeattakeaway/pie-chip@1.0.23
  - @justeattakeaway/pie-cookie-banner@1.12.7
  - @justeattakeaway/pie-data-table@0.4.4
  - @justeattakeaway/pie-divider@1.5.41
  - @justeattakeaway/pie-dropdown@0.1.5
  - @justeattakeaway/pie-form-label@1.0.4
  - @justeattakeaway/pie-icon-button@2.8.7
  - @justeattakeaway/pie-icon-with-background@0.4.9
  - @justeattakeaway/pie-link@1.5.15
  - @justeattakeaway/pie-list@1.1.2
  - @justeattakeaway/pie-lottie-player@1.0.4
  - @justeattakeaway/pie-modal@1.27.22
  - @justeattakeaway/pie-notification@1.0.8
  - @justeattakeaway/pie-pagination@0.3.2
  - @justeattakeaway/pie-popover@0.1.1
  - @justeattakeaway/pie-radio@1.2.12
  - @justeattakeaway/pie-radio-group@1.2.19
  - @justeattakeaway/pie-select@0.10.5
  - @justeattakeaway/pie-skeleton@0.5.1
  - @justeattakeaway/pie-spinner@1.5.14
  - @justeattakeaway/pie-switch@2.7.14
  - @justeattakeaway/pie-tabs@0.1.41
  - @justeattakeaway/pie-tag@1.1.9
  - @justeattakeaway/pie-text-input@0.31.5
  - @justeattakeaway/pie-textarea@0.23.17
  - @justeattakeaway/pie-thumbnail@1.0.4
  - @justeattakeaway/pie-toast@1.2.13
  - @justeattakeaway/pie-toast-provider@1.3.10
  - @justeattakeaway/pie-tooltip@0.8.5

## 1.2.0

### Minor Changes

- [Added] - Popover scaffolding ([#3386](https://github.com/justeattakeaway/pie/pull/3386)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`2ea3994`](https://github.com/justeattakeaway/pie/commit/2ea39948c3f0f8c99da165f24d576ec3e6e67fe9), [`f899a16`](https://github.com/justeattakeaway/pie/commit/f899a16a469fd5aa19f2cf092a81db143d6fd191)]:
  - @justeattakeaway/pie-popover@0.1.0
  - @justeattakeaway/pie-skeleton@0.5.0

## 1.1.8

### Patch Changes

- Updated dependencies [[`5f7290e`](https://github.com/justeattakeaway/pie/commit/5f7290ecb7b5440cf16bb989e6ebe35833ed32eb)]:
  - @justeattakeaway/pie-skeleton@0.4.0

## 1.1.7

### Patch Changes

- Updated dependencies [[`31ebe71`](https://github.com/justeattakeaway/pie/commit/31ebe715f3e5971b13cbf7cffb7aa7c2d42364c1), [`4c22768`](https://github.com/justeattakeaway/pie/commit/4c227686bffb2552dec251c5c055680891535153)]:
  - @justeattakeaway/pie-button@1.16.3
  - @justeattakeaway/pie-dropdown@0.1.4
  - @justeattakeaway/pie-switch@2.7.13
  - @justeattakeaway/pie-text-input@0.31.4
  - @justeattakeaway/pie-avatar@0.10.0
  - @justeattakeaway/pie-cookie-banner@1.12.6
  - @justeattakeaway/pie-modal@1.27.21
  - @justeattakeaway/pie-pagination@0.3.1
  - @justeattakeaway/pie-toast@1.2.12
  - @justeattakeaway/pie-toast-provider@1.3.9

## 1.1.6

### Patch Changes

- Updated dependencies [[`393a3a1`](https://github.com/justeattakeaway/pie/commit/393a3a1db33ec0f3d65623b4ae62025c4984d8a6), [`a87d3ed`](https://github.com/justeattakeaway/pie/commit/a87d3ed3127dd7a79389b1edd9fdffc9076f46c2)]:
  - @justeattakeaway/pie-pagination@0.3.0
  - @justeattakeaway/pie-accordion@1.0.6
  - @justeattakeaway/pie-avatar@0.9.1
  - @justeattakeaway/pie-data-table@0.4.3
  - @justeattakeaway/pie-icon-with-background@0.4.8
  - @justeattakeaway/pie-list@1.1.1
  - @justeattakeaway/pie-skeleton@0.3.3
  - @justeattakeaway/pie-tabs@0.1.40
  - @justeattakeaway/pie-tooltip@0.8.4
  - @justeattakeaway/pie-assistive-text@1.0.21
  - @justeattakeaway/pie-breadcrumb@1.0.23
  - @justeattakeaway/pie-button@1.16.2
  - @justeattakeaway/pie-card@2.0.2
  - @justeattakeaway/pie-checkbox@1.4.15
  - @justeattakeaway/pie-checkbox-group@1.2.17
  - @justeattakeaway/pie-chip@1.0.22
  - @justeattakeaway/pie-cookie-banner@1.12.5
  - @justeattakeaway/pie-divider@1.5.40
  - @justeattakeaway/pie-dropdown@0.1.3
  - @justeattakeaway/pie-form-label@1.0.3
  - @justeattakeaway/pie-icon-button@2.8.6
  - @justeattakeaway/pie-link@1.5.14
  - @justeattakeaway/pie-lottie-player@1.0.3
  - @justeattakeaway/pie-modal@1.27.20
  - @justeattakeaway/pie-notification@1.0.7
  - @justeattakeaway/pie-radio@1.2.11
  - @justeattakeaway/pie-radio-group@1.2.18
  - @justeattakeaway/pie-select@0.10.4
  - @justeattakeaway/pie-spinner@1.5.13
  - @justeattakeaway/pie-switch@2.7.12
  - @justeattakeaway/pie-tag@1.1.8
  - @justeattakeaway/pie-text-input@0.31.3
  - @justeattakeaway/pie-textarea@0.23.16
  - @justeattakeaway/pie-thumbnail@1.0.3
  - @justeattakeaway/pie-toast@1.2.11
  - @justeattakeaway/pie-toast-provider@1.3.8

## 1.1.5

### Patch Changes

- Updated dependencies [[`b2f1057`](https://github.com/justeattakeaway/pie/commit/b2f1057d1e3271ba0e92961b4265b0a8a13345f9), [`16780a4`](https://github.com/justeattakeaway/pie/commit/16780a44de9de15ee1c12dcdff45118e56a75e95)]:
  - @justeattakeaway/pie-skeleton@0.3.2
  - @justeattakeaway/pie-avatar@0.9.0

## 1.1.4

### Patch Changes

- Updated dependencies [[`c41f8d2`](https://github.com/justeattakeaway/pie/commit/c41f8d2c99b0e4ad61e6c42f0779dabc379c7a4b)]:
  - @justeattakeaway/pie-skeleton@0.3.1

## 1.1.3

### Patch Changes

- Updated dependencies [[`df2bf51`](https://github.com/justeattakeaway/pie/commit/df2bf51a0a8988244865f67bfb18011fedd71513)]:
  - @justeattakeaway/pie-avatar@0.8.0
  - @justeattakeaway/pie-accordion@1.0.5
  - @justeattakeaway/pie-assistive-text@1.0.20
  - @justeattakeaway/pie-breadcrumb@1.0.22
  - @justeattakeaway/pie-chip@1.0.21
  - @justeattakeaway/pie-dropdown@0.1.2
  - @justeattakeaway/pie-icon-button@2.8.5
  - @justeattakeaway/pie-link@1.5.13
  - @justeattakeaway/pie-modal@1.27.19
  - @justeattakeaway/pie-notification@1.0.6
  - @justeattakeaway/pie-pagination@0.2.1
  - @justeattakeaway/pie-switch@2.7.11
  - @justeattakeaway/pie-text-input@0.31.2
  - @justeattakeaway/pie-toast@1.2.10
  - @justeattakeaway/pie-tooltip@0.8.3
  - @justeattakeaway/pie-checkbox@1.4.14
  - @justeattakeaway/pie-checkbox-group@1.2.16
  - @justeattakeaway/pie-radio-group@1.2.17
  - @justeattakeaway/pie-select@0.10.3
  - @justeattakeaway/pie-textarea@0.23.15
  - @justeattakeaway/pie-cookie-banner@1.12.4
  - @justeattakeaway/pie-toast-provider@1.3.7

## 1.1.2

### Patch Changes

- Updated dependencies [[`b8a4c80`](https://github.com/justeattakeaway/pie/commit/b8a4c801b82037a1484a468baa8948163ebd0c04), [`4a205c2`](https://github.com/justeattakeaway/pie/commit/4a205c24ddaaad641ac21f83cd50bbff6d3e250a), [`510ee5c`](https://github.com/justeattakeaway/pie/commit/510ee5c396cf00efe28c0017dd7a8ed8603303d0)]:
  - @justeattakeaway/pie-avatar@0.7.0
  - @justeattakeaway/pie-pagination@0.2.0
  - @justeattakeaway/pie-skeleton@0.3.0

## 1.1.1

### Patch Changes

- Updated dependencies [[`4cacebc`](https://github.com/justeattakeaway/pie/commit/4cacebc7d0fadce41dbfcd56b3e12bebafb4e479)]:
  - @justeattakeaway/pie-dropdown@0.1.1

## 1.1.0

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
  - @justeattakeaway/pie-dropdown@0.1.0
  - @justeattakeaway/pie-list@1.1.0
  - @justeattakeaway/pie-accordion@1.0.4
  - @justeattakeaway/pie-assistive-text@1.0.19
  - @justeattakeaway/pie-avatar@0.6.2
  - @justeattakeaway/pie-breadcrumb@1.0.21
  - @justeattakeaway/pie-button@1.16.1
  - @justeattakeaway/pie-card@2.0.1
  - @justeattakeaway/pie-checkbox@1.4.13
  - @justeattakeaway/pie-checkbox-group@1.2.15
  - @justeattakeaway/pie-chip@1.0.20
  - @justeattakeaway/pie-cookie-banner@1.12.3
  - @justeattakeaway/pie-data-table@0.4.2
  - @justeattakeaway/pie-divider@1.5.39
  - @justeattakeaway/pie-form-label@1.0.2
  - @justeattakeaway/pie-icon-button@2.8.4
  - @justeattakeaway/pie-icon-with-background@0.4.7
  - @justeattakeaway/pie-link@1.5.12
  - @justeattakeaway/pie-lottie-player@1.0.2
  - @justeattakeaway/pie-modal@1.27.18
  - @justeattakeaway/pie-notification@1.0.5
  - @justeattakeaway/pie-pagination@0.1.3
  - @justeattakeaway/pie-radio@1.2.10
  - @justeattakeaway/pie-radio-group@1.2.16
  - @justeattakeaway/pie-select@0.10.2
  - @justeattakeaway/pie-skeleton@0.2.1
  - @justeattakeaway/pie-spinner@1.5.12
  - @justeattakeaway/pie-switch@2.7.10
  - @justeattakeaway/pie-tabs@0.1.39
  - @justeattakeaway/pie-tag@1.1.7
  - @justeattakeaway/pie-text-input@0.31.1
  - @justeattakeaway/pie-textarea@0.23.14
  - @justeattakeaway/pie-thumbnail@1.0.2
  - @justeattakeaway/pie-toast@1.2.9
  - @justeattakeaway/pie-toast-provider@1.3.6
  - @justeattakeaway/pie-tooltip@0.8.2

## 1.0.8

### Patch Changes

- Updated dependencies [[`5a5d2e5`](https://github.com/justeattakeaway/pie/commit/5a5d2e50b6d04dc7b02e71b89187fc2b48b5150c), [`5a5d2e5`](https://github.com/justeattakeaway/pie/commit/5a5d2e50b6d04dc7b02e71b89187fc2b48b5150c), [`2928b7e`](https://github.com/justeattakeaway/pie/commit/2928b7ebb81d1941bac4199b211b53f6a229582e)]:
  - @justeattakeaway/pie-button@1.16.0
  - @justeattakeaway/pie-text-input@0.31.0
  - @justeattakeaway/pie-skeleton@0.2.0
  - @justeattakeaway/pie-cookie-banner@1.12.2
  - @justeattakeaway/pie-modal@1.27.17
  - @justeattakeaway/pie-pagination@0.1.2
  - @justeattakeaway/pie-toast@1.2.8
  - @justeattakeaway/pie-accordion@1.0.3
  - @justeattakeaway/pie-assistive-text@1.0.18
  - @justeattakeaway/pie-avatar@0.6.1
  - @justeattakeaway/pie-breadcrumb@1.0.20
  - @justeattakeaway/pie-chip@1.0.19
  - @justeattakeaway/pie-icon-button@2.8.3
  - @justeattakeaway/pie-link@1.5.11
  - @justeattakeaway/pie-notification@1.0.4
  - @justeattakeaway/pie-switch@2.7.9
  - @justeattakeaway/pie-tooltip@0.8.1
  - @justeattakeaway/pie-toast-provider@1.3.5
  - @justeattakeaway/pie-checkbox@1.4.12
  - @justeattakeaway/pie-checkbox-group@1.2.14
  - @justeattakeaway/pie-radio-group@1.2.15
  - @justeattakeaway/pie-select@0.10.1
  - @justeattakeaway/pie-textarea@0.23.13

## 1.0.7

### Patch Changes

- Updated dependencies [[`2cc9535`](https://github.com/justeattakeaway/pie/commit/2cc95352d1a3594025bcec47f0037ede96bca0fe)]:
  - @justeattakeaway/pie-avatar@0.6.0

## 1.0.6

### Patch Changes

- Updated dependencies [[`f69047f`](https://github.com/justeattakeaway/pie/commit/f69047fd933d9000d2ee4b0f972aba8996b44c8a)]:
  - @justeattakeaway/pie-select@0.10.0

## 1.0.5

### Patch Changes

- Updated dependencies [[`71e48bd`](https://github.com/justeattakeaway/pie/commit/71e48bdfc4095fe5f58cebbdfb90d53da294c63e), [`71e48bd`](https://github.com/justeattakeaway/pie/commit/71e48bdfc4095fe5f58cebbdfb90d53da294c63e)]:
  - @justeattakeaway/pie-list@1.0.0
  - @justeattakeaway/pie-tooltip@0.8.0

## 1.0.4

### Patch Changes

- Updated dependencies [[`4a68c11`](https://github.com/justeattakeaway/pie/commit/4a68c1187f1e7cc23dca6cc24c953d9338b50f43), [`f184d71`](https://github.com/justeattakeaway/pie/commit/f184d713af5b4288713f020ee0decab7fdc6a3c8)]:
  - @justeattakeaway/pie-avatar@0.5.0
  - @justeattakeaway/pie-toast-provider@1.3.4

## 1.0.3

### Patch Changes

- Updated dependencies [[`3668da6`](https://github.com/justeattakeaway/pie/commit/3668da65fc9644587a110f0e3234aeb5a3a3cb6d)]:
  - @justeattakeaway/pie-skeleton@0.1.0

## 1.0.2

### Patch Changes

- Updated dependencies [[`6fc0a8b`](https://github.com/justeattakeaway/pie/commit/6fc0a8b2dd860d9d51faa01c810ffed0b89bd827)]:
  - @justeattakeaway/pie-list@0.9.0

## 1.0.1

### Patch Changes

- Updated dependencies [[`9add63d`](https://github.com/justeattakeaway/pie/commit/9add63ded5be4616d8d6dfbc1707e60d2168d425), [`17f93e3`](https://github.com/justeattakeaway/pie/commit/17f93e308658153e8f4c81d7d2dd5999e2f76b8e)]:
  - @justeattakeaway/pie-list@0.8.2
  - @justeattakeaway/pie-skeleton@0.0.1
  - @justeattakeaway/pie-accordion@1.0.2
  - @justeattakeaway/pie-assistive-text@1.0.17
  - @justeattakeaway/pie-avatar@0.4.55
  - @justeattakeaway/pie-breadcrumb@1.0.19
  - @justeattakeaway/pie-checkbox@1.4.11
  - @justeattakeaway/pie-checkbox-group@1.2.13
  - @justeattakeaway/pie-chip@1.0.18
  - @justeattakeaway/pie-cookie-banner@1.12.1
  - @justeattakeaway/pie-icon-button@2.8.2
  - @justeattakeaway/pie-link@1.5.10
  - @justeattakeaway/pie-modal@1.27.16
  - @justeattakeaway/pie-notification@1.0.3
  - @justeattakeaway/pie-pagination@0.1.1
  - @justeattakeaway/pie-radio-group@1.2.14
  - @justeattakeaway/pie-select@0.9.17
  - @justeattakeaway/pie-switch@2.7.8
  - @justeattakeaway/pie-text-input@0.30.17
  - @justeattakeaway/pie-textarea@0.23.12
  - @justeattakeaway/pie-toast@1.2.7
  - @justeattakeaway/pie-toast-provider@1.3.3
  - @justeattakeaway/pie-tooltip@0.7.1

## 1.0.0

### Major Changes

- [Changed] - Clicks on slotted content now bubble to the `pie-card` host, matching native DOM behaviour. Slotted interactive controls that should not activate the card must call `event.stopPropagation()` in their click handler. ([#3279](https://github.com/justeattakeaway/pie/pull/3279)) by [@raoufswe](https://github.com/raoufswe)

  [Added] - `--card-overlay-z-index` CSS custom property. Consumers should add `z-index: calc(var(--card-overlay-z-index) + 1)` (plus `position: relative`) to interactive slotted children so they sit above the card overlay

  [Fixed] - `onClick` handlers on slotted interactive controls inside a `tag="button"` card did not fire in React, because the card stopped click propagation before React's delegated root listener

### Patch Changes

- Updated dependencies [[`9ce3d25`](https://github.com/justeattakeaway/pie/commit/9ce3d2572994a0bca92f9f6a8d1ab7671b55dc8e)]:
  - @justeattakeaway/pie-card@2.0.0

## 0.12.8

### Patch Changes

- Updated dependencies [[`a5217f0`](https://github.com/justeattakeaway/pie/commit/a5217f067ef3c4663f88cc6255821df36eb95dd2)]:
  - @justeattakeaway/pie-cookie-banner@1.12.0

## 0.12.7

### Patch Changes

- Updated dependencies [[`66b9657`](https://github.com/justeattakeaway/pie/commit/66b965731f8d31758022f6fb500c37fd4de98315)]:
  - @justeattakeaway/pie-cookie-banner@1.11.0

## 0.12.6

### Patch Changes

- Updated dependencies [[`e7c107f`](https://github.com/justeattakeaway/pie/commit/e7c107f29b942f993ca85a41b86e1e162728cf86), [`4c588b7`](https://github.com/justeattakeaway/pie/commit/4c588b76cb9d5e86bf989b385b2752d928fa803b), [`e7c107f`](https://github.com/justeattakeaway/pie/commit/e7c107f29b942f993ca85a41b86e1e162728cf86)]:
  - @justeattakeaway/pie-pagination@0.1.0
  - @justeattakeaway/pie-card@1.2.0

## 0.12.5

### Patch Changes

- Updated dependencies [[`0f6c1c3`](https://github.com/justeattakeaway/pie/commit/0f6c1c3253c282ebe5e28e7060ae0249d9e72e2b), [`0f6c1c3`](https://github.com/justeattakeaway/pie/commit/0f6c1c3253c282ebe5e28e7060ae0249d9e72e2b), [`1da01f0`](https://github.com/justeattakeaway/pie/commit/1da01f0171c31fab29dc71b0a03b5bd36d5cfbfc)]:
  - @justeattakeaway/pie-tooltip@0.7.0

## 0.12.4

### Patch Changes

- Updated dependencies [[`eeac09c`](https://github.com/justeattakeaway/pie/commit/eeac09cd0eec80b3c6bed001ea28248e2910fc41)]:
  - @justeattakeaway/pie-tooltip@0.6.0

## 0.12.3

### Patch Changes

- Updated dependencies [[`48b06f1`](https://github.com/justeattakeaway/pie/commit/48b06f18c93db75db35e2034a6bbc978a8178e6f), [`56e4a1c`](https://github.com/justeattakeaway/pie/commit/56e4a1cc6425aa27cf7de8c0a0711ca05228c9a0)]:
  - @justeattakeaway/pie-card@1.1.0
  - @justeattakeaway/pie-tooltip@0.5.2

## 0.12.2

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-accordion@1.0.1
  - @justeattakeaway/pie-assistive-text@1.0.16
  - @justeattakeaway/pie-avatar@0.4.54
  - @justeattakeaway/pie-breadcrumb@1.0.18
  - @justeattakeaway/pie-button@1.15.1
  - @justeattakeaway/pie-card@1.0.1
  - @justeattakeaway/pie-checkbox@1.4.10
  - @justeattakeaway/pie-checkbox-group@1.2.12
  - @justeattakeaway/pie-chip@1.0.17
  - @justeattakeaway/pie-cookie-banner@1.10.22
  - @justeattakeaway/pie-data-table@0.4.1
  - @justeattakeaway/pie-divider@1.5.38
  - @justeattakeaway/pie-form-label@1.0.1
  - @justeattakeaway/pie-icon-button@2.8.1
  - @justeattakeaway/pie-icon-with-background@0.4.6
  - @justeattakeaway/pie-link@1.5.9
  - @justeattakeaway/pie-list@0.8.1
  - @justeattakeaway/pie-lottie-player@1.0.1
  - @justeattakeaway/pie-modal@1.27.15
  - @justeattakeaway/pie-notification@1.0.2
  - @justeattakeaway/pie-radio@1.2.9
  - @justeattakeaway/pie-radio-group@1.2.13
  - @justeattakeaway/pie-select@0.9.16
  - @justeattakeaway/pie-spinner@1.5.11
  - @justeattakeaway/pie-switch@2.7.7
  - @justeattakeaway/pie-tabs@0.1.38
  - @justeattakeaway/pie-tag@1.1.6
  - @justeattakeaway/pie-text-input@0.30.16
  - @justeattakeaway/pie-textarea@0.23.11
  - @justeattakeaway/pie-thumbnail@1.0.1
  - @justeattakeaway/pie-toast@1.2.6
  - @justeattakeaway/pie-toast-provider@1.3.2
  - @justeattakeaway/pie-tooltip@0.5.1

## 0.12.1

### Patch Changes

- Updated dependencies [[`bd3669f`](https://github.com/justeattakeaway/pie/commit/bd3669f25cc69120c1430cfc6ae48638a2512bb2), [`10f0970`](https://github.com/justeattakeaway/pie/commit/10f09708e953696a23ae9e035882f579e4c8c5df), [`bd3669f`](https://github.com/justeattakeaway/pie/commit/bd3669f25cc69120c1430cfc6ae48638a2512bb2), [`bd3669f`](https://github.com/justeattakeaway/pie/commit/bd3669f25cc69120c1430cfc6ae48638a2512bb2), [`bd3669f`](https://github.com/justeattakeaway/pie/commit/bd3669f25cc69120c1430cfc6ae48638a2512bb2)]:
  - @justeattakeaway/pie-button@1.15.0
  - @justeattakeaway/pie-icon-button@2.8.0
  - @justeattakeaway/pie-list@0.8.0
  - @justeattakeaway/pie-modal@1.27.14
  - @justeattakeaway/pie-tooltip@0.5.0
  - @justeattakeaway/pie-cookie-banner@1.10.21
  - @justeattakeaway/pie-toast@1.2.5
  - @justeattakeaway/pie-notification@1.0.1
  - @justeattakeaway/pie-toast-provider@1.3.1

## 0.12.0

### Minor Changes

- [Changed] - Renamed the framework integration guides in `docs/framework-integration-guides/` to drop the version from the file name (for example `nextjs-14.md` is now `nextjs.md`). Each guide now lists the versions it supports: Next.js covers 14 and 15, and React covers 18 and 19. ([#3195](https://github.com/justeattakeaway/pie/pull/3195)) by [@siggerzz](https://github.com/siggerzz)

### Patch Changes

- Updated dependencies [[`c60374d`](https://github.com/justeattakeaway/pie/commit/c60374d109d50066331973969d3e48ed6745e4a6)]:
  - @justeattakeaway/pie-tooltip@0.4.0

## 0.11.21

### Patch Changes

- Updated dependencies [[`7de1350`](https://github.com/justeattakeaway/pie/commit/7de1350719b2da802731e98c5a74f7d2c40b7eac), [`c58c82f`](https://github.com/justeattakeaway/pie/commit/c58c82f4a0a19fa01122879964d7c3c9a03a3126), [`bfe6c85`](https://github.com/justeattakeaway/pie/commit/bfe6c85c3daf66062374a178ad01088d3d8862af), [`bfe6c85`](https://github.com/justeattakeaway/pie/commit/bfe6c85c3daf66062374a178ad01088d3d8862af), [`bfe6c85`](https://github.com/justeattakeaway/pie/commit/bfe6c85c3daf66062374a178ad01088d3d8862af), [`bfe6c85`](https://github.com/justeattakeaway/pie/commit/bfe6c85c3daf66062374a178ad01088d3d8862af), [`bfe6c85`](https://github.com/justeattakeaway/pie/commit/bfe6c85c3daf66062374a178ad01088d3d8862af), [`bfe6c85`](https://github.com/justeattakeaway/pie/commit/bfe6c85c3daf66062374a178ad01088d3d8862af), [`bfe6c85`](https://github.com/justeattakeaway/pie/commit/bfe6c85c3daf66062374a178ad01088d3d8862af), [`c58c82f`](https://github.com/justeattakeaway/pie/commit/c58c82f4a0a19fa01122879964d7c3c9a03a3126)]:
  - @justeattakeaway/pie-toast-provider@1.3.0
  - @justeattakeaway/pie-modal@1.27.13
  - @justeattakeaway/pie-accordion@1.0.0
  - @justeattakeaway/pie-card@1.0.0
  - @justeattakeaway/pie-data-table@0.4.0
  - @justeattakeaway/pie-form-label@1.0.0
  - @justeattakeaway/pie-lottie-player@1.0.0
  - @justeattakeaway/pie-notification@1.0.0
  - @justeattakeaway/pie-thumbnail@1.0.0
  - @justeattakeaway/pie-tooltip@0.3.0
  - @justeattakeaway/pie-cookie-banner@1.10.20
  - @justeattakeaway/pie-assistive-text@1.0.15
  - @justeattakeaway/pie-avatar@0.4.53
  - @justeattakeaway/pie-breadcrumb@1.0.17
  - @justeattakeaway/pie-button@1.14.18
  - @justeattakeaway/pie-checkbox@1.4.9
  - @justeattakeaway/pie-checkbox-group@1.2.11
  - @justeattakeaway/pie-chip@1.0.16
  - @justeattakeaway/pie-divider@1.5.37
  - @justeattakeaway/pie-icon-button@2.7.35
  - @justeattakeaway/pie-icon-with-background@0.4.5
  - @justeattakeaway/pie-link@1.5.8
  - @justeattakeaway/pie-list@0.7.5
  - @justeattakeaway/pie-radio@1.2.8
  - @justeattakeaway/pie-radio-group@1.2.12
  - @justeattakeaway/pie-select@0.9.15
  - @justeattakeaway/pie-spinner@1.5.10
  - @justeattakeaway/pie-switch@2.7.6
  - @justeattakeaway/pie-tabs@0.1.37
  - @justeattakeaway/pie-tag@1.1.5
  - @justeattakeaway/pie-text-input@0.30.15
  - @justeattakeaway/pie-textarea@0.23.10
  - @justeattakeaway/pie-toast@1.2.4

## 0.11.20

### Patch Changes

- Updated dependencies [[`2cffd4d`](https://github.com/justeattakeaway/pie/commit/2cffd4d6799da3108c60cae796dbe62c5270f0b2)]:
  - @justeattakeaway/pie-tooltip@0.2.0

## 0.11.19

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-accordion@0.2.11
  - @justeattakeaway/pie-assistive-text@1.0.14
  - @justeattakeaway/pie-avatar@0.4.52
  - @justeattakeaway/pie-breadcrumb@1.0.16
  - @justeattakeaway/pie-button@1.14.17
  - @justeattakeaway/pie-card@0.27.14
  - @justeattakeaway/pie-checkbox@1.4.8
  - @justeattakeaway/pie-checkbox-group@1.2.10
  - @justeattakeaway/pie-chip@1.0.15
  - @justeattakeaway/pie-cookie-banner@1.10.19
  - @justeattakeaway/pie-data-table@0.3.31
  - @justeattakeaway/pie-divider@1.5.36
  - @justeattakeaway/pie-form-label@0.18.37
  - @justeattakeaway/pie-icon-button@2.7.34
  - @justeattakeaway/pie-icon-with-background@0.4.4
  - @justeattakeaway/pie-link@1.5.7
  - @justeattakeaway/pie-list@0.7.4
  - @justeattakeaway/pie-lottie-player@0.4.16
  - @justeattakeaway/pie-modal@1.27.12
  - @justeattakeaway/pie-notification@0.24.20
  - @justeattakeaway/pie-radio@1.2.7
  - @justeattakeaway/pie-radio-group@1.2.11
  - @justeattakeaway/pie-select@0.9.14
  - @justeattakeaway/pie-spinner@1.5.9
  - @justeattakeaway/pie-switch@2.7.5
  - @justeattakeaway/pie-tabs@0.1.36
  - @justeattakeaway/pie-tag@1.1.4
  - @justeattakeaway/pie-text-input@0.30.14
  - @justeattakeaway/pie-textarea@0.23.9
  - @justeattakeaway/pie-thumbnail@0.9.4
  - @justeattakeaway/pie-toast@1.2.3
  - @justeattakeaway/pie-toast-provider@1.2.3
  - @justeattakeaway/pie-tooltip@0.1.1

## 0.11.18

### Patch Changes

- Updated dependencies [[`8dab2b0`](https://github.com/justeattakeaway/pie/commit/8dab2b06506aab34091f69bea5204f278f302947), [`8d876f1`](https://github.com/justeattakeaway/pie/commit/8d876f1fed5ca82f9349056ebcf8251218365107)]:
  - @justeattakeaway/pie-button@1.14.16
  - @justeattakeaway/pie-link@1.5.6
  - @justeattakeaway/pie-cookie-banner@1.10.18
  - @justeattakeaway/pie-modal@1.27.11
  - @justeattakeaway/pie-toast@1.2.2
  - @justeattakeaway/pie-breadcrumb@1.0.15
  - @justeattakeaway/pie-toast-provider@1.2.2

## 0.11.17

### Patch Changes

- Updated dependencies [[`8788e6a`](https://github.com/justeattakeaway/pie/commit/8788e6a4c1090cea0e045efd3c2b1bb8f0992928)]:
  - @justeattakeaway/pie-tooltip@0.1.0
  - @justeattakeaway/pie-accordion@0.2.10
  - @justeattakeaway/pie-assistive-text@1.0.13
  - @justeattakeaway/pie-avatar@0.4.51
  - @justeattakeaway/pie-breadcrumb@1.0.14
  - @justeattakeaway/pie-button@1.14.15
  - @justeattakeaway/pie-card@0.27.13
  - @justeattakeaway/pie-checkbox@1.4.7
  - @justeattakeaway/pie-checkbox-group@1.2.9
  - @justeattakeaway/pie-chip@1.0.14
  - @justeattakeaway/pie-cookie-banner@1.10.17
  - @justeattakeaway/pie-data-table@0.3.30
  - @justeattakeaway/pie-divider@1.5.35
  - @justeattakeaway/pie-form-label@0.18.36
  - @justeattakeaway/pie-icon-button@2.7.33
  - @justeattakeaway/pie-icon-with-background@0.4.3
  - @justeattakeaway/pie-link@1.5.5
  - @justeattakeaway/pie-list@0.7.3
  - @justeattakeaway/pie-lottie-player@0.4.15
  - @justeattakeaway/pie-modal@1.27.10
  - @justeattakeaway/pie-notification@0.24.19
  - @justeattakeaway/pie-radio@1.2.6
  - @justeattakeaway/pie-radio-group@1.2.10
  - @justeattakeaway/pie-select@0.9.13
  - @justeattakeaway/pie-spinner@1.5.8
  - @justeattakeaway/pie-switch@2.7.4
  - @justeattakeaway/pie-tabs@0.1.35
  - @justeattakeaway/pie-tag@1.1.3
  - @justeattakeaway/pie-text-input@0.30.13
  - @justeattakeaway/pie-textarea@0.23.8
  - @justeattakeaway/pie-thumbnail@0.9.3
  - @justeattakeaway/pie-toast@1.2.1
  - @justeattakeaway/pie-toast-provider@1.2.1

## 0.11.16

### Patch Changes

- Updated dependencies [[`6ba9c1f`](https://github.com/justeattakeaway/pie/commit/6ba9c1f2e3f6bb1943d5ad5fdc326376021a9c68), [`6ba9c1f`](https://github.com/justeattakeaway/pie/commit/6ba9c1f2e3f6bb1943d5ad5fdc326376021a9c68)]:
  - @justeattakeaway/pie-toast-provider@1.2.0
  - @justeattakeaway/pie-toast@1.2.0

## 0.11.15

### Patch Changes

- Updated dependencies [[`f9b045c`](https://github.com/justeattakeaway/pie/commit/f9b045c4f145bbffcc29853d53bad01990f40e61)]:
  - @justeattakeaway/pie-icon-with-background@0.4.2
  - @justeattakeaway/pie-accordion@0.2.9
  - @justeattakeaway/pie-assistive-text@1.0.12
  - @justeattakeaway/pie-avatar@0.4.50
  - @justeattakeaway/pie-breadcrumb@1.0.13
  - @justeattakeaway/pie-button@1.14.14
  - @justeattakeaway/pie-card@0.27.12
  - @justeattakeaway/pie-checkbox@1.4.6
  - @justeattakeaway/pie-checkbox-group@1.2.8
  - @justeattakeaway/pie-chip@1.0.13
  - @justeattakeaway/pie-cookie-banner@1.10.16
  - @justeattakeaway/pie-data-table@0.3.29
  - @justeattakeaway/pie-divider@1.5.34
  - @justeattakeaway/pie-form-label@0.18.35
  - @justeattakeaway/pie-icon-button@2.7.32
  - @justeattakeaway/pie-link@1.5.4
  - @justeattakeaway/pie-list@0.7.2
  - @justeattakeaway/pie-lottie-player@0.4.14
  - @justeattakeaway/pie-modal@1.27.9
  - @justeattakeaway/pie-notification@0.24.18
  - @justeattakeaway/pie-radio@1.2.5
  - @justeattakeaway/pie-radio-group@1.2.9
  - @justeattakeaway/pie-select@0.9.12
  - @justeattakeaway/pie-spinner@1.5.7
  - @justeattakeaway/pie-switch@2.7.3
  - @justeattakeaway/pie-tabs@0.1.34
  - @justeattakeaway/pie-tag@1.1.2
  - @justeattakeaway/pie-text-input@0.30.12
  - @justeattakeaway/pie-textarea@0.23.7
  - @justeattakeaway/pie-thumbnail@0.9.2
  - @justeattakeaway/pie-toast@1.1.8
  - @justeattakeaway/pie-toast-provider@1.1.8

## 0.11.14

### Patch Changes

- Updated dependencies [[`b1fa07c`](https://github.com/justeattakeaway/pie/commit/b1fa07c6c2e238c4cefe6a3194be8b81dbee969f)]:
  - @justeattakeaway/pie-notification@0.24.17

## 0.11.13

### Patch Changes

- Updated dependencies [[`51791ac`](https://github.com/justeattakeaway/pie/commit/51791acddadd34e5fa44173d7f4fe155fea8f474), [`1f18eb3`](https://github.com/justeattakeaway/pie/commit/1f18eb30a864a747249428dd2af28c3efe233577)]:
  - @justeattakeaway/pie-radio-group@1.2.8
  - @justeattakeaway/pie-icon-button@2.7.31
  - @justeattakeaway/pie-accordion@0.2.8
  - @justeattakeaway/pie-assistive-text@1.0.11
  - @justeattakeaway/pie-avatar@0.4.49
  - @justeattakeaway/pie-breadcrumb@1.0.12
  - @justeattakeaway/pie-chip@1.0.12
  - @justeattakeaway/pie-link@1.5.3
  - @justeattakeaway/pie-modal@1.27.8
  - @justeattakeaway/pie-notification@0.24.16
  - @justeattakeaway/pie-switch@2.7.2
  - @justeattakeaway/pie-text-input@0.30.11
  - @justeattakeaway/pie-toast@1.1.7
  - @justeattakeaway/pie-cookie-banner@1.10.15
  - @justeattakeaway/pie-checkbox@1.4.5
  - @justeattakeaway/pie-checkbox-group@1.2.7
  - @justeattakeaway/pie-select@0.9.11
  - @justeattakeaway/pie-textarea@0.23.6
  - @justeattakeaway/pie-toast-provider@1.1.7

## 0.11.12

### Patch Changes

- Updated dependencies [[`dbe46d3`](https://github.com/justeattakeaway/pie/commit/dbe46d396da315065477f4418cf07b9136c6b4d6)]:
  - @justeattakeaway/pie-radio@1.2.4
  - @justeattakeaway/pie-accordion@0.2.7
  - @justeattakeaway/pie-assistive-text@1.0.10
  - @justeattakeaway/pie-avatar@0.4.48
  - @justeattakeaway/pie-breadcrumb@1.0.11
  - @justeattakeaway/pie-button@1.14.13
  - @justeattakeaway/pie-card@0.27.11
  - @justeattakeaway/pie-checkbox@1.4.4
  - @justeattakeaway/pie-checkbox-group@1.2.6
  - @justeattakeaway/pie-chip@1.0.11
  - @justeattakeaway/pie-cookie-banner@1.10.14
  - @justeattakeaway/pie-data-table@0.3.28
  - @justeattakeaway/pie-divider@1.5.33
  - @justeattakeaway/pie-form-label@0.18.34
  - @justeattakeaway/pie-icon-button@2.7.30
  - @justeattakeaway/pie-icon-with-background@0.4.1
  - @justeattakeaway/pie-link@1.5.2
  - @justeattakeaway/pie-list@0.7.1
  - @justeattakeaway/pie-lottie-player@0.4.13
  - @justeattakeaway/pie-modal@1.27.7
  - @justeattakeaway/pie-notification@0.24.15
  - @justeattakeaway/pie-radio-group@1.2.7
  - @justeattakeaway/pie-select@0.9.10
  - @justeattakeaway/pie-spinner@1.5.6
  - @justeattakeaway/pie-switch@2.7.1
  - @justeattakeaway/pie-tabs@0.1.33
  - @justeattakeaway/pie-tag@1.1.1
  - @justeattakeaway/pie-text-input@0.30.10
  - @justeattakeaway/pie-textarea@0.23.5
  - @justeattakeaway/pie-thumbnail@0.9.1
  - @justeattakeaway/pie-toast@1.1.6
  - @justeattakeaway/pie-toast-provider@1.1.6

## 0.11.11

### Patch Changes

- Updated dependencies [[`34953a7`](https://github.com/justeattakeaway/pie/commit/34953a708bd77ce0332e50c4423324a55ef57625), [`b5ce809`](https://github.com/justeattakeaway/pie/commit/b5ce80925d18678247b966039d1053994a486136), [`b5ce809`](https://github.com/justeattakeaway/pie/commit/b5ce80925d18678247b966039d1053994a486136), [`1133fd8`](https://github.com/justeattakeaway/pie/commit/1133fd86e966e6172c6c77faf7a5909edd99e895), [`b5ce809`](https://github.com/justeattakeaway/pie/commit/b5ce80925d18678247b966039d1053994a486136), [`d0f3a8e`](https://github.com/justeattakeaway/pie/commit/d0f3a8e0f9b3de54978542c0c0be82675e725276), [`b5ce809`](https://github.com/justeattakeaway/pie/commit/b5ce80925d18678247b966039d1053994a486136), [`b5ce809`](https://github.com/justeattakeaway/pie/commit/b5ce80925d18678247b966039d1053994a486136), [`b5ce809`](https://github.com/justeattakeaway/pie/commit/b5ce80925d18678247b966039d1053994a486136)]:
  - @justeattakeaway/pie-data-table@0.3.27
  - @justeattakeaway/pie-list@0.7.0
  - @justeattakeaway/pie-checkbox-group@1.2.5
  - @justeattakeaway/pie-radio-group@1.2.6
  - @justeattakeaway/pie-icon-with-background@0.4.0
  - @justeattakeaway/pie-thumbnail@0.9.0
  - @justeattakeaway/pie-tag@1.1.0

## 0.11.10

### Patch Changes

- Updated dependencies [[`7ffea3e`](https://github.com/justeattakeaway/pie/commit/7ffea3e1e5cce65d2b881d8e6f37aa2d1489a02c)]:
  - @justeattakeaway/pie-switch@2.7.0
  - @justeattakeaway/pie-cookie-banner@1.10.13

## 0.11.9

### Patch Changes

- Updated dependencies [[`9d74cf2`](https://github.com/justeattakeaway/pie/commit/9d74cf291dd5ac0c5c275383452da658ed08457a), [`03f7ff1`](https://github.com/justeattakeaway/pie/commit/03f7ff129f1a30f14be2fa75d72a23b9ac54b2bc)]:
  - @justeattakeaway/pie-icon-with-background@0.3.0
  - @justeattakeaway/pie-modal@1.27.6
  - @justeattakeaway/pie-accordion@0.2.6
  - @justeattakeaway/pie-assistive-text@1.0.9
  - @justeattakeaway/pie-avatar@0.4.47
  - @justeattakeaway/pie-breadcrumb@1.0.10
  - @justeattakeaway/pie-button@1.14.12
  - @justeattakeaway/pie-card@0.27.10
  - @justeattakeaway/pie-checkbox@1.4.3
  - @justeattakeaway/pie-checkbox-group@1.2.4
  - @justeattakeaway/pie-chip@1.0.10
  - @justeattakeaway/pie-cookie-banner@1.10.12
  - @justeattakeaway/pie-data-table@0.3.26
  - @justeattakeaway/pie-divider@1.5.32
  - @justeattakeaway/pie-form-label@0.18.33
  - @justeattakeaway/pie-icon-button@2.7.29
  - @justeattakeaway/pie-link@1.5.1
  - @justeattakeaway/pie-list@0.6.2
  - @justeattakeaway/pie-lottie-player@0.4.12
  - @justeattakeaway/pie-notification@0.24.14
  - @justeattakeaway/pie-radio@1.2.3
  - @justeattakeaway/pie-radio-group@1.2.5
  - @justeattakeaway/pie-select@0.9.9
  - @justeattakeaway/pie-spinner@1.5.5
  - @justeattakeaway/pie-switch@2.6.3
  - @justeattakeaway/pie-tabs@0.1.32
  - @justeattakeaway/pie-tag@1.0.3
  - @justeattakeaway/pie-text-input@0.30.9
  - @justeattakeaway/pie-textarea@0.23.4
  - @justeattakeaway/pie-thumbnail@0.8.38
  - @justeattakeaway/pie-toast@1.1.5
  - @justeattakeaway/pie-toast-provider@1.1.5

## 0.11.8

### Patch Changes

- Updated dependencies [[`500792e`](https://github.com/justeattakeaway/pie/commit/500792e4b7a2abaef5e682879c8ff76b187a0715)]:
  - @justeattakeaway/pie-data-table@0.3.25

## 0.11.7

### Patch Changes

- Updated dependencies [[`f8b946b`](https://github.com/justeattakeaway/pie/commit/f8b946b40ddde0842f269be2fa854668beb42614)]:
  - @justeattakeaway/pie-link@1.5.0
  - @justeattakeaway/pie-accordion@0.2.5
  - @justeattakeaway/pie-assistive-text@1.0.8
  - @justeattakeaway/pie-avatar@0.4.46
  - @justeattakeaway/pie-breadcrumb@1.0.9
  - @justeattakeaway/pie-button@1.14.11
  - @justeattakeaway/pie-card@0.27.9
  - @justeattakeaway/pie-checkbox@1.4.2
  - @justeattakeaway/pie-checkbox-group@1.2.3
  - @justeattakeaway/pie-chip@1.0.9
  - @justeattakeaway/pie-cookie-banner@1.10.11
  - @justeattakeaway/pie-data-table@0.3.24
  - @justeattakeaway/pie-divider@1.5.31
  - @justeattakeaway/pie-form-label@0.18.32
  - @justeattakeaway/pie-icon-button@2.7.28
  - @justeattakeaway/pie-icon-with-background@0.2.1
  - @justeattakeaway/pie-list@0.6.1
  - @justeattakeaway/pie-lottie-player@0.4.11
  - @justeattakeaway/pie-modal@1.27.5
  - @justeattakeaway/pie-notification@0.24.13
  - @justeattakeaway/pie-radio@1.2.2
  - @justeattakeaway/pie-radio-group@1.2.4
  - @justeattakeaway/pie-select@0.9.8
  - @justeattakeaway/pie-spinner@1.5.4
  - @justeattakeaway/pie-switch@2.6.2
  - @justeattakeaway/pie-tabs@0.1.31
  - @justeattakeaway/pie-tag@1.0.2
  - @justeattakeaway/pie-text-input@0.30.8
  - @justeattakeaway/pie-textarea@0.23.3
  - @justeattakeaway/pie-thumbnail@0.8.37
  - @justeattakeaway/pie-toast@1.1.4
  - @justeattakeaway/pie-toast-provider@1.1.4

## 0.11.6

### Patch Changes

- Updated dependencies [[`f221e17`](https://github.com/justeattakeaway/pie/commit/f221e17771aa368d25a435226a169a4a4316877e), [`f221e17`](https://github.com/justeattakeaway/pie/commit/f221e17771aa368d25a435226a169a4a4316877e), [`ab14f80`](https://github.com/justeattakeaway/pie/commit/ab14f8066cca06e206e7ab572558e97138311d08)]:
  - @justeattakeaway/pie-checkbox-group@1.2.2
  - @justeattakeaway/pie-radio-group@1.2.3
  - @justeattakeaway/pie-list@0.6.0

## 0.11.5

### Patch Changes

- Updated dependencies [[`fb241a9`](https://github.com/justeattakeaway/pie/commit/fb241a991ae79bb25e297d8b557d482112a933b3), [`f3a4e71`](https://github.com/justeattakeaway/pie/commit/f3a4e71c876249752aafaf4033fe9ea213606314)]:
  - @justeattakeaway/pie-list@0.5.0
  - @justeattakeaway/pie-icon-with-background@0.2.0
  - @justeattakeaway/pie-accordion@0.2.4
  - @justeattakeaway/pie-assistive-text@1.0.7
  - @justeattakeaway/pie-avatar@0.4.45
  - @justeattakeaway/pie-breadcrumb@1.0.8
  - @justeattakeaway/pie-button@1.14.10
  - @justeattakeaway/pie-card@0.27.8
  - @justeattakeaway/pie-checkbox@1.4.1
  - @justeattakeaway/pie-checkbox-group@1.2.1
  - @justeattakeaway/pie-chip@1.0.8
  - @justeattakeaway/pie-cookie-banner@1.10.10
  - @justeattakeaway/pie-data-table@0.3.23
  - @justeattakeaway/pie-divider@1.5.30
  - @justeattakeaway/pie-form-label@0.18.31
  - @justeattakeaway/pie-icon-button@2.7.27
  - @justeattakeaway/pie-link@1.4.1
  - @justeattakeaway/pie-lottie-player@0.4.10
  - @justeattakeaway/pie-modal@1.27.4
  - @justeattakeaway/pie-notification@0.24.12
  - @justeattakeaway/pie-radio@1.2.1
  - @justeattakeaway/pie-radio-group@1.2.2
  - @justeattakeaway/pie-select@0.9.7
  - @justeattakeaway/pie-spinner@1.5.3
  - @justeattakeaway/pie-switch@2.6.1
  - @justeattakeaway/pie-tabs@0.1.30
  - @justeattakeaway/pie-tag@1.0.1
  - @justeattakeaway/pie-text-input@0.30.7
  - @justeattakeaway/pie-textarea@0.23.2
  - @justeattakeaway/pie-thumbnail@0.8.36
  - @justeattakeaway/pie-toast@1.1.3
  - @justeattakeaway/pie-toast-provider@1.1.3

## 0.11.4

### Patch Changes

- Updated dependencies [[`4a8782f`](https://github.com/justeattakeaway/pie/commit/4a8782f03076007f23eb32bd2b30bc7b01679871)]:
  - @justeattakeaway/pie-list@0.4.0

## 0.11.3

### Patch Changes

- Updated dependencies [[`4417c95`](https://github.com/justeattakeaway/pie/commit/4417c957e83f3a94018f1c7ea29d01d34ee70ebe)]:
  - @justeattakeaway/pie-link@1.4.0
  - @justeattakeaway/pie-breadcrumb@1.0.7
  - @justeattakeaway/pie-cookie-banner@1.10.9

## 0.11.2

### Patch Changes

- Updated dependencies [[`5c81001`](https://github.com/justeattakeaway/pie/commit/5c8100176581b9d2386c02de682e32c4b7e4fa0b)]:
  - @justeattakeaway/pie-switch@2.6.0
  - @justeattakeaway/pie-cookie-banner@1.10.8

## 0.11.1

### Patch Changes

- Updated dependencies [[`6d0f091`](https://github.com/justeattakeaway/pie/commit/6d0f091014a5275c3bf4ef2e623387844a1c9a6b), [`6d0f091`](https://github.com/justeattakeaway/pie/commit/6d0f091014a5275c3bf4ef2e623387844a1c9a6b), [`6d0f091`](https://github.com/justeattakeaway/pie/commit/6d0f091014a5275c3bf4ef2e623387844a1c9a6b), [`048ec84`](https://github.com/justeattakeaway/pie/commit/048ec84ac904227bcf6a44d86ade5958fee43d8b)]:
  - @justeattakeaway/pie-checkbox@1.4.0
  - @justeattakeaway/pie-list@0.3.0
  - @justeattakeaway/pie-checkbox-group@1.2.0
  - @justeattakeaway/pie-radio-group@1.2.1

## 0.11.0

### Minor Changes

- [Added] - New `@justeattakeaway/pie-icon-with-background` component shell that renders the default slot ([#3040](https://github.com/justeattakeaway/pie/pull/3040)) by [@nindyahapsari](https://github.com/nindyahapsari)

### Patch Changes

- Updated dependencies [[`8b46c8a`](https://github.com/justeattakeaway/pie/commit/8b46c8ab6e9ede6b43fd94b009886542e20ca248), [`7dff72f`](https://github.com/justeattakeaway/pie/commit/7dff72fdb1e176c917b5611fc74493312ceb7e57), [`819d63a`](https://github.com/justeattakeaway/pie/commit/819d63acad9b00c2ff546eac996400770a0e24b0), [`819d63a`](https://github.com/justeattakeaway/pie/commit/819d63acad9b00c2ff546eac996400770a0e24b0)]:
  - @justeattakeaway/pie-icon-with-background@0.1.0
  - @justeattakeaway/pie-tag@1.0.0

## 0.10.37

### Patch Changes

- Updated dependencies [[`fcec179`](https://github.com/justeattakeaway/pie/commit/fcec1794d60af7bfcda77c55a7440d187253335f)]:
  - @justeattakeaway/pie-notification@0.24.11

## 0.10.36

### Patch Changes

- Updated dependencies [[`d7e5d5d`](https://github.com/justeattakeaway/pie/commit/d7e5d5d211be24a29cff33b077509d5cf4b6289b), [`d7e5d5d`](https://github.com/justeattakeaway/pie/commit/d7e5d5d211be24a29cff33b077509d5cf4b6289b), [`d7e5d5d`](https://github.com/justeattakeaway/pie/commit/d7e5d5d211be24a29cff33b077509d5cf4b6289b)]:
  - @justeattakeaway/pie-radio@1.2.0
  - @justeattakeaway/pie-list@0.2.0
  - @justeattakeaway/pie-radio-group@1.2.0
  - @justeattakeaway/pie-accordion@0.2.3
  - @justeattakeaway/pie-assistive-text@1.0.6
  - @justeattakeaway/pie-avatar@0.4.44
  - @justeattakeaway/pie-breadcrumb@1.0.6
  - @justeattakeaway/pie-button@1.14.9
  - @justeattakeaway/pie-card@0.27.7
  - @justeattakeaway/pie-checkbox@1.3.6
  - @justeattakeaway/pie-checkbox-group@1.1.6
  - @justeattakeaway/pie-chip@1.0.7
  - @justeattakeaway/pie-cookie-banner@1.10.7
  - @justeattakeaway/pie-data-table@0.3.22
  - @justeattakeaway/pie-divider@1.5.29
  - @justeattakeaway/pie-form-label@0.18.30
  - @justeattakeaway/pie-icon-button@2.7.26
  - @justeattakeaway/pie-link@1.3.41
  - @justeattakeaway/pie-lottie-player@0.4.9
  - @justeattakeaway/pie-modal@1.27.3
  - @justeattakeaway/pie-notification@0.24.10
  - @justeattakeaway/pie-select@0.9.6
  - @justeattakeaway/pie-spinner@1.5.2
  - @justeattakeaway/pie-switch@2.5.6
  - @justeattakeaway/pie-tabs@0.1.29
  - @justeattakeaway/pie-tag@0.22.26
  - @justeattakeaway/pie-text-input@0.30.6
  - @justeattakeaway/pie-textarea@0.23.1
  - @justeattakeaway/pie-thumbnail@0.8.35
  - @justeattakeaway/pie-toast@1.1.2
  - @justeattakeaway/pie-toast-provider@1.1.2

## 0.10.35

### Patch Changes

- Updated dependencies [[`526a288`](https://github.com/justeattakeaway/pie/commit/526a288efb8430e11981824483f1a69e10d6fd5e)]:
  - @justeattakeaway/pie-accordion@0.2.2

## 0.10.34

### Patch Changes

- Updated dependencies [[`ec356e6`](https://github.com/justeattakeaway/pie/commit/ec356e65ebe42a3f2c6522ea8cfea447c21eff78)]:
  - @justeattakeaway/pie-textarea@0.23.0
  - @justeattakeaway/pie-modal@1.27.2
  - @justeattakeaway/pie-accordion@0.2.1
  - @justeattakeaway/pie-assistive-text@1.0.5
  - @justeattakeaway/pie-avatar@0.4.43
  - @justeattakeaway/pie-breadcrumb@1.0.5
  - @justeattakeaway/pie-chip@1.0.6
  - @justeattakeaway/pie-icon-button@2.7.25
  - @justeattakeaway/pie-link@1.3.40
  - @justeattakeaway/pie-notification@0.24.9
  - @justeattakeaway/pie-switch@2.5.5
  - @justeattakeaway/pie-text-input@0.30.5
  - @justeattakeaway/pie-toast@1.1.1
  - @justeattakeaway/pie-checkbox@1.3.5
  - @justeattakeaway/pie-checkbox-group@1.1.5
  - @justeattakeaway/pie-cookie-banner@1.10.6
  - @justeattakeaway/pie-radio-group@1.1.5
  - @justeattakeaway/pie-select@0.9.5
  - @justeattakeaway/pie-toast-provider@1.1.1

## 0.10.33

### Patch Changes

- Updated dependencies [[`9ae79c1`](https://github.com/justeattakeaway/pie/commit/9ae79c1ef92e1b49c2c901d21e288cc5e9835394), [`a97a69c`](https://github.com/justeattakeaway/pie/commit/a97a69c36786185f83683c8643348544876679ca)]:
  - @justeattakeaway/pie-textarea@0.22.0
  - @justeattakeaway/pie-toast@1.1.0
  - @justeattakeaway/pie-toast-provider@1.1.0

## 0.10.32

### Patch Changes

- Updated dependencies [[`1d91bb3`](https://github.com/justeattakeaway/pie/commit/1d91bb3176530f206e98a49fab6b107618cdaec9)]:
  - @justeattakeaway/pie-accordion@0.2.0

## 0.10.31

### Patch Changes

- Updated dependencies [[`2240ca6`](https://github.com/justeattakeaway/pie/commit/2240ca657e7aef40cbbb79a9b98feec90428263d)]:
  - @justeattakeaway/pie-accordion@0.1.0
  - @justeattakeaway/pie-assistive-text@1.0.4
  - @justeattakeaway/pie-avatar@0.4.42
  - @justeattakeaway/pie-breadcrumb@1.0.4
  - @justeattakeaway/pie-chip@1.0.5
  - @justeattakeaway/pie-icon-button@2.7.24
  - @justeattakeaway/pie-link@1.3.39
  - @justeattakeaway/pie-modal@1.27.1
  - @justeattakeaway/pie-notification@0.24.8
  - @justeattakeaway/pie-switch@2.5.4
  - @justeattakeaway/pie-text-input@0.30.4
  - @justeattakeaway/pie-toast@1.0.7
  - @justeattakeaway/pie-checkbox@1.3.4
  - @justeattakeaway/pie-checkbox-group@1.1.4
  - @justeattakeaway/pie-radio-group@1.1.4
  - @justeattakeaway/pie-select@0.9.4
  - @justeattakeaway/pie-textarea@0.21.2
  - @justeattakeaway/pie-cookie-banner@1.10.5
  - @justeattakeaway/pie-toast-provider@1.0.7

## 0.10.30

### Patch Changes

- Updated dependencies [[`56c23f1`](https://github.com/justeattakeaway/pie/commit/56c23f194ccb55e4cc064f7426022341dfacef39)]:
  - @justeattakeaway/pie-modal@1.27.0
  - @justeattakeaway/pie-cookie-banner@1.10.4
  - @justeattakeaway/pie-accordion@0.0.5
  - @justeattakeaway/pie-assistive-text@1.0.3
  - @justeattakeaway/pie-avatar@0.4.41
  - @justeattakeaway/pie-breadcrumb@1.0.3
  - @justeattakeaway/pie-button@1.14.8
  - @justeattakeaway/pie-card@0.27.6
  - @justeattakeaway/pie-checkbox@1.3.3
  - @justeattakeaway/pie-checkbox-group@1.1.3
  - @justeattakeaway/pie-chip@1.0.4
  - @justeattakeaway/pie-data-table@0.3.21
  - @justeattakeaway/pie-divider@1.5.28
  - @justeattakeaway/pie-form-label@0.18.29
  - @justeattakeaway/pie-icon-button@2.7.23
  - @justeattakeaway/pie-link@1.3.38
  - @justeattakeaway/pie-list@0.1.1
  - @justeattakeaway/pie-lottie-player@0.4.8
  - @justeattakeaway/pie-notification@0.24.7
  - @justeattakeaway/pie-radio@1.1.18
  - @justeattakeaway/pie-radio-group@1.1.3
  - @justeattakeaway/pie-select@0.9.3
  - @justeattakeaway/pie-spinner@1.5.1
  - @justeattakeaway/pie-switch@2.5.3
  - @justeattakeaway/pie-tabs@0.1.28
  - @justeattakeaway/pie-tag@0.22.25
  - @justeattakeaway/pie-text-input@0.30.3
  - @justeattakeaway/pie-textarea@0.21.1
  - @justeattakeaway/pie-thumbnail@0.8.34
  - @justeattakeaway/pie-toast@1.0.6
  - @justeattakeaway/pie-toast-provider@1.0.6

## 0.10.29

### Patch Changes

- Updated dependencies [[`3f3e72b`](https://github.com/justeattakeaway/pie/commit/3f3e72bd9264df646f057adeae985c87867330b4), [`3f3e72b`](https://github.com/justeattakeaway/pie/commit/3f3e72bd9264df646f057adeae985c87867330b4), [`27b1abe`](https://github.com/justeattakeaway/pie/commit/27b1abe080b25d5162495f4257f25988c2525eda)]:
  - @justeattakeaway/pie-button@1.14.7
  - @justeattakeaway/pie-chip@1.0.3
  - @justeattakeaway/pie-spinner@1.5.0
  - @justeattakeaway/pie-textarea@0.21.0
  - @justeattakeaway/pie-cookie-banner@1.10.3
  - @justeattakeaway/pie-modal@1.26.15
  - @justeattakeaway/pie-toast@1.0.5
  - @justeattakeaway/pie-icon-button@2.7.22
  - @justeattakeaway/pie-toast-provider@1.0.5
  - @justeattakeaway/pie-notification@0.24.6

## 0.10.28

### Patch Changes

- Updated dependencies [[`98349ff`](https://github.com/justeattakeaway/pie/commit/98349ffcc5854fffd9cf46a26390d6ad270e12b4)]:
  - @justeattakeaway/pie-list@0.1.0

## 0.10.27

### Patch Changes

- Updated dependencies [[`49c3c19`](https://github.com/justeattakeaway/pie/commit/49c3c19098fb317e7950b07b03cc918d979cee7d)]:
  - @justeattakeaway/pie-accordion@0.0.4

## 0.10.26

### Patch Changes

- Updated dependencies [[`65d311c`](https://github.com/justeattakeaway/pie/commit/65d311c928cb2f630a9c4c810874e8ea46bee4e2)]:
  - @justeattakeaway/pie-modal@1.26.14
  - @justeattakeaway/pie-cookie-banner@1.10.2

## 0.10.25

### Patch Changes

- Updated dependencies [[`1926dd6`](https://github.com/justeattakeaway/pie/commit/1926dd6a8e486dd8af9a532b8addb67a5c1cdc8b), [`1926dd6`](https://github.com/justeattakeaway/pie/commit/1926dd6a8e486dd8af9a532b8addb67a5c1cdc8b)]:
  - @justeattakeaway/pie-switch@2.5.2
  - @justeattakeaway/pie-button@1.14.6
  - @justeattakeaway/pie-accordion@0.0.3
  - @justeattakeaway/pie-assistive-text@1.0.2
  - @justeattakeaway/pie-avatar@0.4.40
  - @justeattakeaway/pie-breadcrumb@1.0.2
  - @justeattakeaway/pie-card@0.27.5
  - @justeattakeaway/pie-checkbox@1.3.2
  - @justeattakeaway/pie-checkbox-group@1.1.2
  - @justeattakeaway/pie-chip@1.0.2
  - @justeattakeaway/pie-cookie-banner@1.10.1
  - @justeattakeaway/pie-data-table@0.3.20
  - @justeattakeaway/pie-divider@1.5.27
  - @justeattakeaway/pie-form-label@0.18.28
  - @justeattakeaway/pie-icon-button@2.7.21
  - @justeattakeaway/pie-link@1.3.37
  - @justeattakeaway/pie-list@0.0.31
  - @justeattakeaway/pie-lottie-player@0.4.7
  - @justeattakeaway/pie-modal@1.26.13
  - @justeattakeaway/pie-notification@0.24.5
  - @justeattakeaway/pie-radio@1.1.17
  - @justeattakeaway/pie-radio-group@1.1.2
  - @justeattakeaway/pie-select@0.9.2
  - @justeattakeaway/pie-spinner@1.4.19
  - @justeattakeaway/pie-tabs@0.1.27
  - @justeattakeaway/pie-tag@0.22.24
  - @justeattakeaway/pie-text-input@0.30.2
  - @justeattakeaway/pie-textarea@0.20.2
  - @justeattakeaway/pie-thumbnail@0.8.33
  - @justeattakeaway/pie-toast@1.0.4
  - @justeattakeaway/pie-toast-provider@1.0.4

## 0.10.24

### Patch Changes

- Updated dependencies [[`51f0ab6`](https://github.com/justeattakeaway/pie/commit/51f0ab65ac6cee71b3af786c9556dfa30fb50cde)]:
  - @justeattakeaway/pie-cookie-banner@1.10.0
  - @justeattakeaway/pie-accordion@0.0.2
  - @justeattakeaway/pie-assistive-text@1.0.1
  - @justeattakeaway/pie-avatar@0.4.39
  - @justeattakeaway/pie-breadcrumb@1.0.1
  - @justeattakeaway/pie-button@1.14.5
  - @justeattakeaway/pie-card@0.27.4
  - @justeattakeaway/pie-checkbox@1.3.1
  - @justeattakeaway/pie-checkbox-group@1.1.1
  - @justeattakeaway/pie-chip@1.0.1
  - @justeattakeaway/pie-data-table@0.3.19
  - @justeattakeaway/pie-divider@1.5.26
  - @justeattakeaway/pie-form-label@0.18.27
  - @justeattakeaway/pie-icon-button@2.7.20
  - @justeattakeaway/pie-link@1.3.36
  - @justeattakeaway/pie-list@0.0.30
  - @justeattakeaway/pie-lottie-player@0.4.6
  - @justeattakeaway/pie-modal@1.26.12
  - @justeattakeaway/pie-notification@0.24.4
  - @justeattakeaway/pie-radio@1.1.16
  - @justeattakeaway/pie-radio-group@1.1.1
  - @justeattakeaway/pie-select@0.9.1
  - @justeattakeaway/pie-spinner@1.4.18
  - @justeattakeaway/pie-switch@2.5.1
  - @justeattakeaway/pie-tabs@0.1.26
  - @justeattakeaway/pie-tag@0.22.23
  - @justeattakeaway/pie-text-input@0.30.1
  - @justeattakeaway/pie-textarea@0.20.1
  - @justeattakeaway/pie-thumbnail@0.8.32
  - @justeattakeaway/pie-toast@1.0.3
  - @justeattakeaway/pie-toast-provider@1.0.3

## 0.10.23

### Patch Changes

- Updated dependencies [[`cdf73b6`](https://github.com/justeattakeaway/pie/commit/cdf73b6c3e13c71aaacae3a51b904faba0aa1a83), [`4bfcd87`](https://github.com/justeattakeaway/pie/commit/4bfcd879fd9a3fa9c87fd57b12a1e838d34cb85d), [`8541dad`](https://github.com/justeattakeaway/pie/commit/8541daddd017bec6b16ac4e0c579bae47d38e8e4)]:
  - @justeattakeaway/pie-textarea@0.20.0
  - @justeattakeaway/pie-accordion@0.0.1
  - @justeattakeaway/pie-switch@2.5.0
  - @justeattakeaway/pie-cookie-banner@1.9.1

## 0.10.22

### Patch Changes

- Updated dependencies [[`b62d560`](https://github.com/justeattakeaway/pie/commit/b62d5604c1da4883d1869384cb952ae99b407549)]:
  - @justeattakeaway/pie-chip@1.0.0

## 0.10.21

### Patch Changes

- Updated dependencies [[`868c1dd`](https://github.com/justeattakeaway/pie/commit/868c1dd968df04a5d3950006396491469b1a3f8e), [`868c1dd`](https://github.com/justeattakeaway/pie/commit/868c1dd968df04a5d3950006396491469b1a3f8e), [`868c1dd`](https://github.com/justeattakeaway/pie/commit/868c1dd968df04a5d3950006396491469b1a3f8e), [`868c1dd`](https://github.com/justeattakeaway/pie/commit/868c1dd968df04a5d3950006396491469b1a3f8e), [`17dbc33`](https://github.com/justeattakeaway/pie/commit/17dbc337df84d189f8dcaf5db80d5cb97e9ccd92)]:
  - @justeattakeaway/pie-assistive-text@1.0.0
  - @justeattakeaway/pie-text-input@0.30.0
  - @justeattakeaway/pie-textarea@0.19.0
  - @justeattakeaway/pie-select@0.9.0
  - @justeattakeaway/pie-breadcrumb@1.0.0
  - @justeattakeaway/pie-checkbox@1.3.0
  - @justeattakeaway/pie-checkbox-group@1.1.0
  - @justeattakeaway/pie-radio-group@1.1.0
  - @justeattakeaway/pie-cookie-banner@1.9.0
  - @justeattakeaway/pie-form-label@0.18.26
  - @justeattakeaway/pie-modal@1.26.11
  - @justeattakeaway/pie-avatar@0.4.38
  - @justeattakeaway/pie-button@1.14.4
  - @justeattakeaway/pie-card@0.27.3
  - @justeattakeaway/pie-chip@0.15.35
  - @justeattakeaway/pie-data-table@0.3.18
  - @justeattakeaway/pie-divider@1.5.25
  - @justeattakeaway/pie-icon-button@2.7.19
  - @justeattakeaway/pie-link@1.3.35
  - @justeattakeaway/pie-list@0.0.29
  - @justeattakeaway/pie-lottie-player@0.4.5
  - @justeattakeaway/pie-notification@0.24.3
  - @justeattakeaway/pie-radio@1.1.15
  - @justeattakeaway/pie-spinner@1.4.17
  - @justeattakeaway/pie-switch@2.4.2
  - @justeattakeaway/pie-tabs@0.1.25
  - @justeattakeaway/pie-tag@0.22.22
  - @justeattakeaway/pie-thumbnail@0.8.31
  - @justeattakeaway/pie-toast@1.0.2
  - @justeattakeaway/pie-toast-provider@1.0.2

## 0.10.20

### Patch Changes

- Updated dependencies [[`a73efa4`](https://github.com/justeattakeaway/pie/commit/a73efa4ec337007d3e6fda0817441aef63e16e37)]:
  - @justeattakeaway/pie-button@1.14.3
  - @justeattakeaway/pie-card@0.27.2
  - @justeattakeaway/pie-chip@0.15.34
  - @justeattakeaway/pie-icon-button@2.7.18
  - @justeattakeaway/pie-link@1.3.34
  - @justeattakeaway/pie-breadcrumb@0.8.10
  - @justeattakeaway/pie-cookie-banner@1.8.3
  - @justeattakeaway/pie-modal@1.26.10
  - @justeattakeaway/pie-notification@0.24.2
  - @justeattakeaway/pie-toast@1.0.1
  - @justeattakeaway/pie-toast-provider@1.0.1

## 0.10.19

### Patch Changes

- Updated dependencies [[`2fdc996`](https://github.com/justeattakeaway/pie/commit/2fdc996321619f5a19e0d73fcd9bd252b0248c29)]:
  - @justeattakeaway/pie-toast-provider@1.0.0
  - @justeattakeaway/pie-toast@1.0.0
  - @justeattakeaway/pie-assistive-text@0.11.35
  - @justeattakeaway/pie-avatar@0.4.37
  - @justeattakeaway/pie-breadcrumb@0.8.9
  - @justeattakeaway/pie-chip@0.15.33
  - @justeattakeaway/pie-icon-button@2.7.17
  - @justeattakeaway/pie-link@1.3.33
  - @justeattakeaway/pie-modal@1.26.9
  - @justeattakeaway/pie-notification@0.24.1
  - @justeattakeaway/pie-switch@2.4.1
  - @justeattakeaway/pie-text-input@0.29.37
  - @justeattakeaway/pie-checkbox@1.2.4
  - @justeattakeaway/pie-checkbox-group@1.0.28
  - @justeattakeaway/pie-radio-group@1.0.28
  - @justeattakeaway/pie-select@0.8.37
  - @justeattakeaway/pie-textarea@0.18.4
  - @justeattakeaway/pie-cookie-banner@1.8.2

## 0.10.18

### Patch Changes

- Updated dependencies [[`4af9bdf`](https://github.com/justeattakeaway/pie/commit/4af9bdf6d4391f9b9ec40bdec109f1ec13e7f039)]:
  - @justeattakeaway/pie-notification@0.24.0

## 0.10.17

### Patch Changes

- Updated dependencies [[`8722cb0`](https://github.com/justeattakeaway/pie/commit/8722cb0a609aca99296680c474fefae55fd4b974)]:
  - @justeattakeaway/pie-switch@2.4.0
  - @justeattakeaway/pie-cookie-banner@1.8.1

## 0.10.16

### Patch Changes

- Updated dependencies [[`322235e`](https://github.com/justeattakeaway/pie/commit/322235e97d300e7d71ead3c1f33fb8316ec4d239)]:
  - @justeattakeaway/pie-cookie-banner@1.8.0
  - @justeattakeaway/pie-assistive-text@0.11.34
  - @justeattakeaway/pie-avatar@0.4.36
  - @justeattakeaway/pie-breadcrumb@0.8.8
  - @justeattakeaway/pie-chip@0.15.32
  - @justeattakeaway/pie-icon-button@2.7.16
  - @justeattakeaway/pie-link@1.3.32
  - @justeattakeaway/pie-modal@1.26.8
  - @justeattakeaway/pie-notification@0.23.4
  - @justeattakeaway/pie-switch@2.3.34
  - @justeattakeaway/pie-text-input@0.29.36
  - @justeattakeaway/pie-toast@0.13.1
  - @justeattakeaway/pie-checkbox@1.2.3
  - @justeattakeaway/pie-checkbox-group@1.0.27
  - @justeattakeaway/pie-radio-group@1.0.27
  - @justeattakeaway/pie-select@0.8.36
  - @justeattakeaway/pie-textarea@0.18.3
  - @justeattakeaway/pie-toast-provider@0.9.1

## 0.10.15

### Patch Changes

- [Changed] - script invocation patterns, replacing npx with yarn ([#2891](https://github.com/justeattakeaway/pie/pull/2891)) by [@fernandofranca](https://github.com/fernandofranca)

- Updated dependencies [[`383b940`](https://github.com/justeattakeaway/pie/commit/383b9408d880e6fcd3576a80a9fd2c42cd75bb9d), [`c9ba87a`](https://github.com/justeattakeaway/pie/commit/c9ba87a076c0f808e133bb587fb8ece01ab000f4)]:
  - @justeattakeaway/pie-assistive-text@0.11.33
  - @justeattakeaway/pie-checkbox-group@1.0.26
  - @justeattakeaway/pie-toast-provider@0.9.0
  - @justeattakeaway/pie-cookie-banner@1.7.31
  - @justeattakeaway/pie-lottie-player@0.4.4
  - @justeattakeaway/pie-notification@0.23.3
  - @justeattakeaway/pie-icon-button@2.7.15
  - @justeattakeaway/pie-radio-group@1.0.26
  - @justeattakeaway/pie-breadcrumb@0.8.7
  - @justeattakeaway/pie-data-table@0.3.17
  - @justeattakeaway/pie-form-label@0.18.25
  - @justeattakeaway/pie-text-input@0.29.35
  - @justeattakeaway/pie-thumbnail@0.8.30
  - @justeattakeaway/pie-checkbox@1.2.2
  - @justeattakeaway/pie-textarea@0.18.2
  - @justeattakeaway/pie-divider@1.5.24
  - @justeattakeaway/pie-spinner@1.4.16
  - @justeattakeaway/pie-avatar@0.4.35
  - @justeattakeaway/pie-button@1.14.2
  - @justeattakeaway/pie-select@0.8.35
  - @justeattakeaway/pie-switch@2.3.33
  - @justeattakeaway/pie-modal@1.26.7
  - @justeattakeaway/pie-radio@1.1.14
  - @justeattakeaway/pie-toast@0.13.0
  - @justeattakeaway/pie-card@0.27.1
  - @justeattakeaway/pie-chip@0.15.31
  - @justeattakeaway/pie-link@1.3.31
  - @justeattakeaway/pie-list@0.0.28
  - @justeattakeaway/pie-tabs@0.1.24
  - @justeattakeaway/pie-tag@0.22.21

## 0.10.14

### Patch Changes

- Updated dependencies [[`9b32ba2`](https://github.com/justeattakeaway/pie/commit/9b32ba2307103c44033173dee4bcafb5adaac458)]:
  - @justeattakeaway/pie-toast-provider@0.8.0

## 0.10.13

### Patch Changes

- [Updated] - Dependencies ([#2874](https://github.com/justeattakeaway/pie/pull/2874)) by [@siggerzz](https://github.com/siggerzz)

- Updated dependencies [[`fc9adc8`](https://github.com/justeattakeaway/pie/commit/fc9adc8e1fe3b00e2f03c0f24d802ca34d8a8ea9)]:
  - @justeattakeaway/pie-checkbox-group@1.0.25
  - @justeattakeaway/pie-checkbox@1.2.1
  - @justeattakeaway/pie-textarea@0.18.1
  - @justeattakeaway/pie-assistive-text@0.11.32
  - @justeattakeaway/pie-avatar@0.4.34
  - @justeattakeaway/pie-breadcrumb@0.8.6
  - @justeattakeaway/pie-chip@0.15.30
  - @justeattakeaway/pie-icon-button@2.7.14
  - @justeattakeaway/pie-link@1.3.30
  - @justeattakeaway/pie-modal@1.26.6
  - @justeattakeaway/pie-notification@0.23.2
  - @justeattakeaway/pie-switch@2.3.32
  - @justeattakeaway/pie-text-input@0.29.34
  - @justeattakeaway/pie-toast@0.12.44
  - @justeattakeaway/pie-radio-group@1.0.25
  - @justeattakeaway/pie-select@0.8.34
  - @justeattakeaway/pie-cookie-banner@1.7.30
  - @justeattakeaway/pie-toast-provider@0.7.45

## 0.10.12

### Patch Changes

- Updated dependencies [[`8ddaa5b`](https://github.com/justeattakeaway/pie/commit/8ddaa5be68b59223fabab19e46aeec62fc2e75e3)]:
  - @justeattakeaway/pie-card@0.27.0

## 0.10.11

### Patch Changes

- Updated dependencies [[`3d87755`](https://github.com/justeattakeaway/pie/commit/3d87755263431c5632e34761b9336e1e81c982b6), [`8b6e9df`](https://github.com/justeattakeaway/pie/commit/8b6e9df1418d7809709e60a4e86bf013865bb0dd)]:
  - @justeattakeaway/pie-textarea@0.18.0
  - @justeattakeaway/pie-checkbox@1.2.0

## 0.10.10

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-assistive-text@0.11.31
  - @justeattakeaway/pie-avatar@0.4.33
  - @justeattakeaway/pie-breadcrumb@0.8.5
  - @justeattakeaway/pie-chip@0.15.29
  - @justeattakeaway/pie-icon-button@2.7.13
  - @justeattakeaway/pie-link@1.3.29
  - @justeattakeaway/pie-modal@1.26.5
  - @justeattakeaway/pie-notification@0.23.1
  - @justeattakeaway/pie-switch@2.3.31
  - @justeattakeaway/pie-text-input@0.29.33
  - @justeattakeaway/pie-toast@0.12.43
  - @justeattakeaway/pie-checkbox@1.1.2
  - @justeattakeaway/pie-checkbox-group@1.0.24
  - @justeattakeaway/pie-radio-group@1.0.24
  - @justeattakeaway/pie-select@0.8.33
  - @justeattakeaway/pie-textarea@0.17.31
  - @justeattakeaway/pie-cookie-banner@1.7.29
  - @justeattakeaway/pie-toast-provider@0.7.44

## 0.10.9

### Patch Changes

- [Updated] - `@custom-elements-manifest/analyzer` to version that fixes issue with new version of TS - https://github.com/open-wc/custom-elements-manifest/blob/master/packages/analyzer/CHANGELOG.md#release-094 ([#2850](https://github.com/justeattakeaway/pie/pull/2850)) by [@siggerzz](https://github.com/siggerzz)

- Updated dependencies [[`65bccca`](https://github.com/justeattakeaway/pie/commit/65bccca98915636b68b630d8e5e57ecc45ba6f15), [`975c802`](https://github.com/justeattakeaway/pie/commit/975c802e1c4d8ba2bea31aeaf2fc58fad3b92b6b)]:
  - @justeattakeaway/pie-assistive-text@0.11.30
  - @justeattakeaway/pie-avatar@0.4.32
  - @justeattakeaway/pie-breadcrumb@0.8.4
  - @justeattakeaway/pie-button@1.14.1
  - @justeattakeaway/pie-card@0.26.24
  - @justeattakeaway/pie-checkbox@1.1.1
  - @justeattakeaway/pie-checkbox-group@1.0.23
  - @justeattakeaway/pie-chip@0.15.28
  - @justeattakeaway/pie-cookie-banner@1.7.28
  - @justeattakeaway/pie-data-table@0.3.16
  - @justeattakeaway/pie-divider@1.5.23
  - @justeattakeaway/pie-form-label@0.18.24
  - @justeattakeaway/pie-icon-button@2.7.12
  - @justeattakeaway/pie-link@1.3.28
  - @justeattakeaway/pie-list@0.0.27
  - @justeattakeaway/pie-lottie-player@0.4.3
  - @justeattakeaway/pie-modal@1.26.4
  - @justeattakeaway/pie-notification@0.23.0
  - @justeattakeaway/pie-radio@1.1.13
  - @justeattakeaway/pie-radio-group@1.0.23
  - @justeattakeaway/pie-select@0.8.32
  - @justeattakeaway/pie-spinner@1.4.15
  - @justeattakeaway/pie-switch@2.3.30
  - @justeattakeaway/pie-tabs@0.1.23
  - @justeattakeaway/pie-tag@0.22.20
  - @justeattakeaway/pie-text-input@0.29.32
  - @justeattakeaway/pie-textarea@0.17.30
  - @justeattakeaway/pie-thumbnail@0.8.29
  - @justeattakeaway/pie-toast@0.12.42
  - @justeattakeaway/pie-toast-provider@0.7.43

## 0.10.8

### Patch Changes

- Updated dependencies [[`ff92fc5`](https://github.com/justeattakeaway/pie/commit/ff92fc550ac33ddd4dedcb4640819527924503d2)]:
  - @justeattakeaway/pie-checkbox@1.1.0

## 0.10.7

### Patch Changes

- Updated dependencies [[`41ad96d`](https://github.com/justeattakeaway/pie/commit/41ad96db3f86ac180e8274e9a10ef333fa7a6a0e), [`94cb1c3`](https://github.com/justeattakeaway/pie/commit/94cb1c367dd36ad90bf9d4347372446bb9f58378)]:
  - @justeattakeaway/pie-thumbnail@0.8.28
  - @justeattakeaway/pie-notification@0.22.0
  - @justeattakeaway/pie-assistive-text@0.11.29
  - @justeattakeaway/pie-avatar@0.4.31
  - @justeattakeaway/pie-breadcrumb@0.8.3
  - @justeattakeaway/pie-chip@0.15.27
  - @justeattakeaway/pie-icon-button@2.7.11
  - @justeattakeaway/pie-link@1.3.27
  - @justeattakeaway/pie-modal@1.26.3
  - @justeattakeaway/pie-switch@2.3.29
  - @justeattakeaway/pie-text-input@0.29.31
  - @justeattakeaway/pie-toast@0.12.41
  - @justeattakeaway/pie-checkbox@1.0.23
  - @justeattakeaway/pie-checkbox-group@1.0.22
  - @justeattakeaway/pie-cookie-banner@1.7.27
  - @justeattakeaway/pie-radio-group@1.0.22
  - @justeattakeaway/pie-select@0.8.31
  - @justeattakeaway/pie-textarea@0.17.29
  - @justeattakeaway/pie-toast-provider@0.7.42

## 0.10.6

### Patch Changes

- Updated dependencies [[`c5428be`](https://github.com/justeattakeaway/pie/commit/c5428be201dd7b55ded2928f7308a56ca7fa1da9), [`908d04a`](https://github.com/justeattakeaway/pie/commit/908d04ae13b7c4512a8d36fb67f8b9746dfaeafb)]:
  - @justeattakeaway/pie-assistive-text@0.11.28
  - @justeattakeaway/pie-checkbox-group@1.0.21
  - @justeattakeaway/pie-toast-provider@0.7.41
  - @justeattakeaway/pie-cookie-banner@1.7.26
  - @justeattakeaway/pie-lottie-player@0.4.2
  - @justeattakeaway/pie-notification@0.21.25
  - @justeattakeaway/pie-icon-button@2.7.10
  - @justeattakeaway/pie-radio-group@1.0.21
  - @justeattakeaway/pie-breadcrumb@0.8.2
  - @justeattakeaway/pie-data-table@0.3.15
  - @justeattakeaway/pie-form-label@0.18.23
  - @justeattakeaway/pie-text-input@0.29.30
  - @justeattakeaway/pie-thumbnail@0.8.27
  - @justeattakeaway/pie-checkbox@1.0.22
  - @justeattakeaway/pie-textarea@0.17.28
  - @justeattakeaway/pie-divider@1.5.22
  - @justeattakeaway/pie-spinner@1.4.14
  - @justeattakeaway/pie-avatar@0.4.30
  - @justeattakeaway/pie-button@1.14.0
  - @justeattakeaway/pie-select@0.8.30
  - @justeattakeaway/pie-switch@2.3.28
  - @justeattakeaway/pie-modal@1.26.2
  - @justeattakeaway/pie-radio@1.1.12
  - @justeattakeaway/pie-toast@0.12.40
  - @justeattakeaway/pie-card@0.26.23
  - @justeattakeaway/pie-chip@0.15.26
  - @justeattakeaway/pie-link@1.3.26
  - @justeattakeaway/pie-list@0.0.26
  - @justeattakeaway/pie-tabs@0.1.22
  - @justeattakeaway/pie-tag@0.22.19

## 0.10.5

### Patch Changes

- Updated dependencies [[`91d36b0`](https://github.com/justeattakeaway/pie/commit/91d36b0398aea51747fafee09fb871e4ab3bf3fc)]:
  - @justeattakeaway/pie-breadcrumb@0.8.1

## 0.10.4

### Patch Changes

- Updated dependencies [[`cc2dbb3`](https://github.com/justeattakeaway/pie/commit/cc2dbb3b36685983d3fdcadb33802436219311fc)]:
  - @justeattakeaway/pie-breadcrumb@0.8.0

## 0.10.3

### Patch Changes

- Updated dependencies [[`512f3b3`](https://github.com/justeattakeaway/pie/commit/512f3b3cd2af2747b58c75c6904bf984f110c55f), [`4a1bf7a`](https://github.com/justeattakeaway/pie/commit/4a1bf7a0ddb03ab491037b52128924a36c6a2f70)]:
  - @justeattakeaway/pie-tag@0.22.18
  - @justeattakeaway/pie-toast-provider@0.7.40
  - @justeattakeaway/pie-assistive-text@0.11.27
  - @justeattakeaway/pie-avatar@0.4.29
  - @justeattakeaway/pie-breadcrumb@0.7.30
  - @justeattakeaway/pie-checkbox@1.0.21
  - @justeattakeaway/pie-checkbox-group@1.0.20
  - @justeattakeaway/pie-chip@0.15.25
  - @justeattakeaway/pie-cookie-banner@1.7.25
  - @justeattakeaway/pie-icon-button@2.7.9
  - @justeattakeaway/pie-link@1.3.25
  - @justeattakeaway/pie-modal@1.26.1
  - @justeattakeaway/pie-notification@0.21.24
  - @justeattakeaway/pie-radio-group@1.0.20
  - @justeattakeaway/pie-select@0.8.29
  - @justeattakeaway/pie-switch@2.3.27
  - @justeattakeaway/pie-text-input@0.29.29
  - @justeattakeaway/pie-textarea@0.17.27
  - @justeattakeaway/pie-toast@0.12.39

## 0.10.2

### Patch Changes

- Updated dependencies [[`ea7eeca`](https://github.com/justeattakeaway/pie/commit/ea7eeca4cb8803747eda63307d59c55b427df398)]:
  - @justeattakeaway/pie-modal@1.26.0
  - @justeattakeaway/pie-cookie-banner@1.7.24
  - @justeattakeaway/pie-assistive-text@0.11.26
  - @justeattakeaway/pie-avatar@0.4.28
  - @justeattakeaway/pie-breadcrumb@0.7.29
  - @justeattakeaway/pie-chip@0.15.24
  - @justeattakeaway/pie-icon-button@2.7.8
  - @justeattakeaway/pie-link@1.3.24
  - @justeattakeaway/pie-notification@0.21.23
  - @justeattakeaway/pie-switch@2.3.26
  - @justeattakeaway/pie-text-input@0.29.28
  - @justeattakeaway/pie-toast@0.12.38
  - @justeattakeaway/pie-checkbox@1.0.20
  - @justeattakeaway/pie-checkbox-group@1.0.19
  - @justeattakeaway/pie-radio-group@1.0.19
  - @justeattakeaway/pie-select@0.8.28
  - @justeattakeaway/pie-textarea@0.17.26
  - @justeattakeaway/pie-toast-provider@0.7.39

## 0.10.1

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-assistive-text@0.11.25
  - @justeattakeaway/pie-avatar@0.4.27
  - @justeattakeaway/pie-breadcrumb@0.7.28
  - @justeattakeaway/pie-button@1.13.4
  - @justeattakeaway/pie-card@0.26.22
  - @justeattakeaway/pie-checkbox@1.0.19
  - @justeattakeaway/pie-checkbox-group@1.0.18
  - @justeattakeaway/pie-chip@0.15.23
  - @justeattakeaway/pie-cookie-banner@1.7.23
  - @justeattakeaway/pie-data-table@0.3.14
  - @justeattakeaway/pie-divider@1.5.21
  - @justeattakeaway/pie-form-label@0.18.22
  - @justeattakeaway/pie-icon-button@2.7.7
  - @justeattakeaway/pie-link@1.3.23
  - @justeattakeaway/pie-list@0.0.25
  - @justeattakeaway/pie-lottie-player@0.4.1
  - @justeattakeaway/pie-modal@1.25.13
  - @justeattakeaway/pie-notification@0.21.22
  - @justeattakeaway/pie-radio@1.1.11
  - @justeattakeaway/pie-radio-group@1.0.18
  - @justeattakeaway/pie-select@0.8.27
  - @justeattakeaway/pie-spinner@1.4.13
  - @justeattakeaway/pie-switch@2.3.25
  - @justeattakeaway/pie-tabs@0.1.21
  - @justeattakeaway/pie-tag@0.22.17
  - @justeattakeaway/pie-text-input@0.29.27
  - @justeattakeaway/pie-textarea@0.17.25
  - @justeattakeaway/pie-thumbnail@0.8.26
  - @justeattakeaway/pie-toast@0.12.37
  - @justeattakeaway/pie-toast-provider@0.7.38

## 0.10.0

### Minor Changes

- [Changed] - updating minor pkg deps ([#2754](https://github.com/justeattakeaway/pie/pull/2754)) by [@ashleynolan](https://github.com/ashleynolan)

### Patch Changes

- Updated dependencies [[`961be67`](https://github.com/justeattakeaway/pie/commit/961be6728cb1e9b5bd4023437b84e6cdeada71b2)]:
  - @justeattakeaway/pie-lottie-player@0.4.0
  - @justeattakeaway/pie-assistive-text@0.11.24
  - @justeattakeaway/pie-avatar@0.4.26
  - @justeattakeaway/pie-breadcrumb@0.7.27
  - @justeattakeaway/pie-button@1.13.3
  - @justeattakeaway/pie-card@0.26.21
  - @justeattakeaway/pie-checkbox@1.0.18
  - @justeattakeaway/pie-checkbox-group@1.0.17
  - @justeattakeaway/pie-chip@0.15.22
  - @justeattakeaway/pie-cookie-banner@1.7.22
  - @justeattakeaway/pie-data-table@0.3.13
  - @justeattakeaway/pie-divider@1.5.20
  - @justeattakeaway/pie-form-label@0.18.21
  - @justeattakeaway/pie-icon-button@2.7.6
  - @justeattakeaway/pie-link@1.3.22
  - @justeattakeaway/pie-list@0.0.24
  - @justeattakeaway/pie-modal@1.25.12
  - @justeattakeaway/pie-notification@0.21.21
  - @justeattakeaway/pie-radio@1.1.10
  - @justeattakeaway/pie-radio-group@1.0.17
  - @justeattakeaway/pie-select@0.8.26
  - @justeattakeaway/pie-spinner@1.4.12
  - @justeattakeaway/pie-switch@2.3.24
  - @justeattakeaway/pie-tabs@0.1.20
  - @justeattakeaway/pie-tag@0.22.16
  - @justeattakeaway/pie-text-input@0.29.26
  - @justeattakeaway/pie-textarea@0.17.24
  - @justeattakeaway/pie-thumbnail@0.8.25
  - @justeattakeaway/pie-toast@0.12.36
  - @justeattakeaway/pie-toast-provider@0.7.37

## 0.9.10

### Patch Changes

- Updated dependencies [[`31249c6`](https://github.com/justeattakeaway/pie/commit/31249c613e473c60d534551c7d6f2d768ad0d892)]:
  - @justeattakeaway/pie-assistive-text@0.11.23
  - @justeattakeaway/pie-notification@0.21.20
  - @justeattakeaway/pie-text-input@0.29.25
  - @justeattakeaway/pie-thumbnail@0.8.24
  - @justeattakeaway/pie-checkbox@1.0.17
  - @justeattakeaway/pie-textarea@0.17.23
  - @justeattakeaway/pie-modal@1.25.11
  - @justeattakeaway/pie-radio@1.1.9
  - @justeattakeaway/pie-toast@0.12.35
  - @justeattakeaway/pie-card@0.26.20
  - @justeattakeaway/pie-chip@0.15.21
  - @justeattakeaway/pie-link@1.3.21
  - @justeattakeaway/pie-tag@0.22.15
  - @justeattakeaway/pie-button@1.13.2
  - @justeattakeaway/pie-cookie-banner@1.7.21
  - @justeattakeaway/pie-divider@1.5.19
  - @justeattakeaway/pie-form-label@0.18.20
  - @justeattakeaway/pie-icon-button@2.7.5
  - @justeattakeaway/pie-spinner@1.4.11
  - @justeattakeaway/pie-switch@2.3.23
  - @justeattakeaway/pie-avatar@0.4.25
  - @justeattakeaway/pie-breadcrumb@0.7.26
  - @justeattakeaway/pie-checkbox-group@1.0.16
  - @justeattakeaway/pie-data-table@0.3.12
  - @justeattakeaway/pie-list@0.0.23
  - @justeattakeaway/pie-lottie-player@0.3.13
  - @justeattakeaway/pie-radio-group@1.0.16
  - @justeattakeaway/pie-select@0.8.25
  - @justeattakeaway/pie-tabs@0.1.19
  - @justeattakeaway/pie-toast-provider@0.7.36

## 0.9.9

### Patch Changes

- Updated dependencies [[`5ba9647`](https://github.com/justeattakeaway/pie/commit/5ba964738ac4a114c3a65663f3d1bd81da34fcca)]:
  - @justeattakeaway/pie-cookie-banner@1.7.20

## 0.9.8

### Patch Changes

- Updated dependencies [[`402ec79`](https://github.com/justeattakeaway/pie/commit/402ec79fb3ed5f77c241d19c09cff7bd66fe4e90)]:
  - @justeattakeaway/pie-button@1.13.1
  - @justeattakeaway/pie-cookie-banner@1.7.19
  - @justeattakeaway/pie-modal@1.25.10
  - @justeattakeaway/pie-notification@0.21.19
  - @justeattakeaway/pie-toast@0.12.34
  - @justeattakeaway/pie-toast-provider@0.7.35

## 0.9.7

### Patch Changes

- Updated dependencies [[`76e0750`](https://github.com/justeattakeaway/pie/commit/76e0750169bb9894b95548e9acee09a8ab339f5c)]:
  - @justeattakeaway/pie-button@1.13.0
  - @justeattakeaway/pie-cookie-banner@1.7.18
  - @justeattakeaway/pie-modal@1.25.9
  - @justeattakeaway/pie-toast@0.12.33
  - @justeattakeaway/pie-assistive-text@0.11.22
  - @justeattakeaway/pie-avatar@0.4.24
  - @justeattakeaway/pie-breadcrumb@0.7.25
  - @justeattakeaway/pie-card@0.26.19
  - @justeattakeaway/pie-checkbox@1.0.16
  - @justeattakeaway/pie-checkbox-group@1.0.15
  - @justeattakeaway/pie-chip@0.15.20
  - @justeattakeaway/pie-data-table@0.3.11
  - @justeattakeaway/pie-divider@1.5.18
  - @justeattakeaway/pie-form-label@0.18.19
  - @justeattakeaway/pie-icon-button@2.7.4
  - @justeattakeaway/pie-link@1.3.20
  - @justeattakeaway/pie-list@0.0.22
  - @justeattakeaway/pie-lottie-player@0.3.12
  - @justeattakeaway/pie-notification@0.21.18
  - @justeattakeaway/pie-radio@1.1.8
  - @justeattakeaway/pie-radio-group@1.0.15
  - @justeattakeaway/pie-select@0.8.24
  - @justeattakeaway/pie-spinner@1.4.10
  - @justeattakeaway/pie-switch@2.3.22
  - @justeattakeaway/pie-tabs@0.1.18
  - @justeattakeaway/pie-tag@0.22.14
  - @justeattakeaway/pie-text-input@0.29.24
  - @justeattakeaway/pie-textarea@0.17.22
  - @justeattakeaway/pie-thumbnail@0.8.23
  - @justeattakeaway/pie-toast-provider@0.7.34

## 0.9.6

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-assistive-text@0.11.21
  - @justeattakeaway/pie-avatar@0.4.23
  - @justeattakeaway/pie-breadcrumb@0.7.24
  - @justeattakeaway/pie-chip@0.15.19
  - @justeattakeaway/pie-icon-button@2.7.3
  - @justeattakeaway/pie-link@1.3.19
  - @justeattakeaway/pie-modal@1.25.8
  - @justeattakeaway/pie-notification@0.21.17
  - @justeattakeaway/pie-switch@2.3.21
  - @justeattakeaway/pie-tag@0.22.13
  - @justeattakeaway/pie-text-input@0.29.23
  - @justeattakeaway/pie-toast@0.12.32
  - @justeattakeaway/pie-button@1.12.9
  - @justeattakeaway/pie-card@0.26.18
  - @justeattakeaway/pie-checkbox@1.0.15
  - @justeattakeaway/pie-checkbox-group@1.0.14
  - @justeattakeaway/pie-cookie-banner@1.7.17
  - @justeattakeaway/pie-data-table@0.3.10
  - @justeattakeaway/pie-divider@1.5.17
  - @justeattakeaway/pie-form-label@0.18.18
  - @justeattakeaway/pie-list@0.0.21
  - @justeattakeaway/pie-lottie-player@0.3.11
  - @justeattakeaway/pie-radio@1.1.7
  - @justeattakeaway/pie-radio-group@1.0.14
  - @justeattakeaway/pie-select@0.8.23
  - @justeattakeaway/pie-spinner@1.4.9
  - @justeattakeaway/pie-tabs@0.1.17
  - @justeattakeaway/pie-textarea@0.17.21
  - @justeattakeaway/pie-thumbnail@0.8.22
  - @justeattakeaway/pie-toast-provider@0.7.33

## 0.9.5

### Patch Changes

- Updated dependencies [[`4e448d4`](https://github.com/justeattakeaway/pie/commit/4e448d48a8c4bdb04f28c136105cb7aa7bc6a0e0)]:
  - @justeattakeaway/pie-cookie-banner@1.7.16
  - @justeattakeaway/pie-data-table@0.3.9
  - @justeattakeaway/pie-assistive-text@0.11.20
  - @justeattakeaway/pie-avatar@0.4.22
  - @justeattakeaway/pie-breadcrumb@0.7.23
  - @justeattakeaway/pie-button@1.12.8
  - @justeattakeaway/pie-card@0.26.17
  - @justeattakeaway/pie-checkbox@1.0.14
  - @justeattakeaway/pie-checkbox-group@1.0.13
  - @justeattakeaway/pie-chip@0.15.18
  - @justeattakeaway/pie-divider@1.5.16
  - @justeattakeaway/pie-form-label@0.18.17
  - @justeattakeaway/pie-icon-button@2.7.2
  - @justeattakeaway/pie-link@1.3.18
  - @justeattakeaway/pie-list@0.0.20
  - @justeattakeaway/pie-lottie-player@0.3.10
  - @justeattakeaway/pie-modal@1.25.7
  - @justeattakeaway/pie-notification@0.21.16
  - @justeattakeaway/pie-radio@1.1.6
  - @justeattakeaway/pie-radio-group@1.0.13
  - @justeattakeaway/pie-select@0.8.22
  - @justeattakeaway/pie-spinner@1.4.8
  - @justeattakeaway/pie-switch@2.3.20
  - @justeattakeaway/pie-tabs@0.1.16
  - @justeattakeaway/pie-tag@0.22.12
  - @justeattakeaway/pie-text-input@0.29.22
  - @justeattakeaway/pie-textarea@0.17.20
  - @justeattakeaway/pie-thumbnail@0.8.21
  - @justeattakeaway/pie-toast@0.12.31
  - @justeattakeaway/pie-toast-provider@0.7.32

## 0.9.4

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-assistive-text@0.11.19
  - @justeattakeaway/pie-avatar@0.4.21
  - @justeattakeaway/pie-breadcrumb@0.7.22
  - @justeattakeaway/pie-button@1.12.7
  - @justeattakeaway/pie-card@0.26.16
  - @justeattakeaway/pie-checkbox@1.0.13
  - @justeattakeaway/pie-checkbox-group@1.0.12
  - @justeattakeaway/pie-chip@0.15.17
  - @justeattakeaway/pie-cookie-banner@1.7.15
  - @justeattakeaway/pie-data-table@0.3.8
  - @justeattakeaway/pie-divider@1.5.15
  - @justeattakeaway/pie-form-label@0.18.16
  - @justeattakeaway/pie-icon-button@2.7.1
  - @justeattakeaway/pie-link@1.3.17
  - @justeattakeaway/pie-list@0.0.19
  - @justeattakeaway/pie-lottie-player@0.3.9
  - @justeattakeaway/pie-modal@1.25.6
  - @justeattakeaway/pie-notification@0.21.15
  - @justeattakeaway/pie-radio@1.1.5
  - @justeattakeaway/pie-radio-group@1.0.12
  - @justeattakeaway/pie-select@0.8.21
  - @justeattakeaway/pie-spinner@1.4.7
  - @justeattakeaway/pie-switch@2.3.19
  - @justeattakeaway/pie-tabs@0.1.15
  - @justeattakeaway/pie-tag@0.22.11
  - @justeattakeaway/pie-text-input@0.29.21
  - @justeattakeaway/pie-textarea@0.17.19
  - @justeattakeaway/pie-thumbnail@0.8.20
  - @justeattakeaway/pie-toast@0.12.30
  - @justeattakeaway/pie-toast-provider@0.7.31

## 0.9.3

### Patch Changes

- Updated dependencies [[`443571d`](https://github.com/justeattakeaway/pie/commit/443571d17978a575711cbc73918bc0ee1461ea2b)]:
  - @justeattakeaway/pie-icon-button@2.7.0
  - @justeattakeaway/pie-cookie-banner@1.7.14
  - @justeattakeaway/pie-modal@1.25.5
  - @justeattakeaway/pie-notification@0.21.14
  - @justeattakeaway/pie-toast@0.12.29
  - @justeattakeaway/pie-toast-provider@0.7.30

## 0.9.2

### Patch Changes

- Updated dependencies [[`e0d34b4`](https://github.com/justeattakeaway/pie/commit/e0d34b489ba7704bc323a15bdbf6dec120c235c2)]:
  - @justeattakeaway/pie-notification@0.21.13
  - @justeattakeaway/pie-data-table@0.3.7
  - @justeattakeaway/pie-form-label@0.18.15
  - @justeattakeaway/pie-text-input@0.29.20
  - @justeattakeaway/pie-checkbox@1.0.12
  - @justeattakeaway/pie-divider@1.5.14
  - @justeattakeaway/pie-avatar@0.4.20
  - @justeattakeaway/pie-select@0.8.20
  - @justeattakeaway/pie-radio@1.1.4
  - @justeattakeaway/pie-toast@0.12.28
  - @justeattakeaway/pie-cookie-banner@1.7.13
  - @justeattakeaway/pie-toast-provider@0.7.29

## 0.9.1

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-assistive-text@0.11.18
  - @justeattakeaway/pie-avatar@0.4.19
  - @justeattakeaway/pie-breadcrumb@0.7.21
  - @justeattakeaway/pie-button@1.12.6
  - @justeattakeaway/pie-card@0.26.15
  - @justeattakeaway/pie-checkbox@1.0.11
  - @justeattakeaway/pie-checkbox-group@1.0.11
  - @justeattakeaway/pie-chip@0.15.16
  - @justeattakeaway/pie-cookie-banner@1.7.12
  - @justeattakeaway/pie-data-table@0.3.6
  - @justeattakeaway/pie-divider@1.5.13
  - @justeattakeaway/pie-form-label@0.18.14
  - @justeattakeaway/pie-icon-button@2.6.7
  - @justeattakeaway/pie-link@1.3.16
  - @justeattakeaway/pie-list@0.0.18
  - @justeattakeaway/pie-lottie-player@0.3.8
  - @justeattakeaway/pie-modal@1.25.4
  - @justeattakeaway/pie-notification@0.21.12
  - @justeattakeaway/pie-radio@1.1.3
  - @justeattakeaway/pie-radio-group@1.0.11
  - @justeattakeaway/pie-select@0.8.19
  - @justeattakeaway/pie-spinner@1.4.6
  - @justeattakeaway/pie-switch@2.3.18
  - @justeattakeaway/pie-tabs@0.1.14
  - @justeattakeaway/pie-tag@0.22.10
  - @justeattakeaway/pie-text-input@0.29.19
  - @justeattakeaway/pie-textarea@0.17.18
  - @justeattakeaway/pie-thumbnail@0.8.19
  - @justeattakeaway/pie-toast@0.12.27
  - @justeattakeaway/pie-toast-provider@0.7.28

## 0.9.0

### Minor Changes

- [Added] - pie-css to include new caption italic utility class ([#2708](https://github.com/justeattakeaway/pie/pull/2708)) by [@raoufswe](https://github.com/raoufswe)

  [Updated] - pie-css to store utility class docs

### Patch Changes

- [Updated] - package docs ([#2706](https://github.com/justeattakeaway/pie/pull/2706)) by [@raoufswe](https://github.com/raoufswe)

- Updated dependencies []:
  - @justeattakeaway/pie-assistive-text@0.11.17
  - @justeattakeaway/pie-avatar@0.4.18
  - @justeattakeaway/pie-breadcrumb@0.7.20
  - @justeattakeaway/pie-button@1.12.5
  - @justeattakeaway/pie-card@0.26.14
  - @justeattakeaway/pie-checkbox@1.0.10
  - @justeattakeaway/pie-checkbox-group@1.0.10
  - @justeattakeaway/pie-chip@0.15.15
  - @justeattakeaway/pie-cookie-banner@1.7.11
  - @justeattakeaway/pie-data-table@0.3.5
  - @justeattakeaway/pie-divider@1.5.12
  - @justeattakeaway/pie-form-label@0.18.13
  - @justeattakeaway/pie-icon-button@2.6.6
  - @justeattakeaway/pie-link@1.3.15
  - @justeattakeaway/pie-list@0.0.17
  - @justeattakeaway/pie-lottie-player@0.3.7
  - @justeattakeaway/pie-modal@1.25.3
  - @justeattakeaway/pie-notification@0.21.11
  - @justeattakeaway/pie-radio@1.1.2
  - @justeattakeaway/pie-radio-group@1.0.10
  - @justeattakeaway/pie-select@0.8.18
  - @justeattakeaway/pie-spinner@1.4.5
  - @justeattakeaway/pie-switch@2.3.17
  - @justeattakeaway/pie-tabs@0.1.13
  - @justeattakeaway/pie-tag@0.22.9
  - @justeattakeaway/pie-text-input@0.29.18
  - @justeattakeaway/pie-textarea@0.17.17
  - @justeattakeaway/pie-thumbnail@0.8.18
  - @justeattakeaway/pie-toast@0.12.26
  - @justeattakeaway/pie-toast-provider@0.7.27

## 0.8.6

### Patch Changes

- [Added] - move storybook docs to the packages ([#2702](https://github.com/justeattakeaway/pie/pull/2702)) by [@raoufswe](https://github.com/raoufswe)

- Updated dependencies []:
  - @justeattakeaway/pie-assistive-text@0.11.16
  - @justeattakeaway/pie-avatar@0.4.17
  - @justeattakeaway/pie-breadcrumb@0.7.19
  - @justeattakeaway/pie-button@1.12.4
  - @justeattakeaway/pie-card@0.26.13
  - @justeattakeaway/pie-checkbox@1.0.9
  - @justeattakeaway/pie-checkbox-group@1.0.9
  - @justeattakeaway/pie-chip@0.15.14
  - @justeattakeaway/pie-cookie-banner@1.7.10
  - @justeattakeaway/pie-data-table@0.3.4
  - @justeattakeaway/pie-divider@1.5.11
  - @justeattakeaway/pie-form-label@0.18.12
  - @justeattakeaway/pie-icon-button@2.6.5
  - @justeattakeaway/pie-link@1.3.14
  - @justeattakeaway/pie-list@0.0.16
  - @justeattakeaway/pie-lottie-player@0.3.6
  - @justeattakeaway/pie-modal@1.25.2
  - @justeattakeaway/pie-notification@0.21.10
  - @justeattakeaway/pie-radio@1.1.1
  - @justeattakeaway/pie-radio-group@1.0.9
  - @justeattakeaway/pie-select@0.8.17
  - @justeattakeaway/pie-spinner@1.4.4
  - @justeattakeaway/pie-switch@2.3.16
  - @justeattakeaway/pie-tabs@0.1.12
  - @justeattakeaway/pie-tag@0.22.8
  - @justeattakeaway/pie-text-input@0.29.17
  - @justeattakeaway/pie-textarea@0.17.16
  - @justeattakeaway/pie-thumbnail@0.8.17
  - @justeattakeaway/pie-toast@0.12.25
  - @justeattakeaway/pie-toast-provider@0.7.26

## 0.8.5

### Patch Changes

- Updated dependencies [[`4e4e76a`](https://github.com/justeattakeaway/pie/commit/4e4e76a9b667bc62739c089712c9c007287dbb87)]:
  - @justeattakeaway/pie-radio@1.1.0
  - @justeattakeaway/pie-assistive-text@0.11.15
  - @justeattakeaway/pie-avatar@0.4.16
  - @justeattakeaway/pie-breadcrumb@0.7.18
  - @justeattakeaway/pie-button@1.12.3
  - @justeattakeaway/pie-card@0.26.12
  - @justeattakeaway/pie-checkbox@1.0.8
  - @justeattakeaway/pie-checkbox-group@1.0.8
  - @justeattakeaway/pie-chip@0.15.13
  - @justeattakeaway/pie-cookie-banner@1.7.9
  - @justeattakeaway/pie-data-table@0.3.3
  - @justeattakeaway/pie-divider@1.5.10
  - @justeattakeaway/pie-form-label@0.18.11
  - @justeattakeaway/pie-icon-button@2.6.4
  - @justeattakeaway/pie-link@1.3.13
  - @justeattakeaway/pie-list@0.0.15
  - @justeattakeaway/pie-lottie-player@0.3.5
  - @justeattakeaway/pie-modal@1.25.1
  - @justeattakeaway/pie-notification@0.21.9
  - @justeattakeaway/pie-radio-group@1.0.8
  - @justeattakeaway/pie-select@0.8.16
  - @justeattakeaway/pie-spinner@1.4.3
  - @justeattakeaway/pie-switch@2.3.15
  - @justeattakeaway/pie-tabs@0.1.11
  - @justeattakeaway/pie-tag@0.22.7
  - @justeattakeaway/pie-text-input@0.29.16
  - @justeattakeaway/pie-textarea@0.17.15
  - @justeattakeaway/pie-thumbnail@0.8.16
  - @justeattakeaway/pie-toast@0.12.24
  - @justeattakeaway/pie-toast-provider@0.7.25

## 0.8.4

### Patch Changes

- Updated dependencies [[`09b544f`](https://github.com/justeattakeaway/pie/commit/09b544fff345f95d84e11d96b45620411ee99793), [`8e693f3`](https://github.com/justeattakeaway/pie/commit/8e693f3010125d5367584e4e5e8934f8ecf2f42d)]:
  - @justeattakeaway/pie-modal@1.25.0
  - @justeattakeaway/pie-cookie-banner@1.7.8
  - @justeattakeaway/pie-assistive-text@0.11.14
  - @justeattakeaway/pie-avatar@0.4.15
  - @justeattakeaway/pie-breadcrumb@0.7.17
  - @justeattakeaway/pie-button@1.12.2
  - @justeattakeaway/pie-card@0.26.11
  - @justeattakeaway/pie-checkbox@1.0.7
  - @justeattakeaway/pie-checkbox-group@1.0.7
  - @justeattakeaway/pie-chip@0.15.12
  - @justeattakeaway/pie-data-table@0.3.2
  - @justeattakeaway/pie-divider@1.5.9
  - @justeattakeaway/pie-form-label@0.18.10
  - @justeattakeaway/pie-icon-button@2.6.3
  - @justeattakeaway/pie-link@1.3.12
  - @justeattakeaway/pie-list@0.0.14
  - @justeattakeaway/pie-lottie-player@0.3.4
  - @justeattakeaway/pie-notification@0.21.8
  - @justeattakeaway/pie-radio@1.0.4
  - @justeattakeaway/pie-radio-group@1.0.7
  - @justeattakeaway/pie-select@0.8.15
  - @justeattakeaway/pie-spinner@1.4.2
  - @justeattakeaway/pie-switch@2.3.14
  - @justeattakeaway/pie-tabs@0.1.10
  - @justeattakeaway/pie-tag@0.22.6
  - @justeattakeaway/pie-text-input@0.29.15
  - @justeattakeaway/pie-textarea@0.17.14
  - @justeattakeaway/pie-thumbnail@0.8.15
  - @justeattakeaway/pie-toast@0.12.23
  - @justeattakeaway/pie-toast-provider@0.7.24

## 0.8.3

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-assistive-text@0.11.13
  - @justeattakeaway/pie-avatar@0.4.14
  - @justeattakeaway/pie-breadcrumb@0.7.16
  - @justeattakeaway/pie-button@1.12.1
  - @justeattakeaway/pie-card@0.26.10
  - @justeattakeaway/pie-checkbox@1.0.6
  - @justeattakeaway/pie-checkbox-group@1.0.6
  - @justeattakeaway/pie-chip@0.15.11
  - @justeattakeaway/pie-cookie-banner@1.7.7
  - @justeattakeaway/pie-data-table@0.3.1
  - @justeattakeaway/pie-divider@1.5.8
  - @justeattakeaway/pie-form-label@0.18.9
  - @justeattakeaway/pie-icon-button@2.6.2
  - @justeattakeaway/pie-link@1.3.11
  - @justeattakeaway/pie-list@0.0.13
  - @justeattakeaway/pie-lottie-player@0.3.3
  - @justeattakeaway/pie-modal@1.24.4
  - @justeattakeaway/pie-notification@0.21.7
  - @justeattakeaway/pie-radio@1.0.3
  - @justeattakeaway/pie-radio-group@1.0.6
  - @justeattakeaway/pie-select@0.8.14
  - @justeattakeaway/pie-spinner@1.4.1
  - @justeattakeaway/pie-switch@2.3.13
  - @justeattakeaway/pie-tabs@0.1.9
  - @justeattakeaway/pie-tag@0.22.5
  - @justeattakeaway/pie-text-input@0.29.14
  - @justeattakeaway/pie-textarea@0.17.13
  - @justeattakeaway/pie-thumbnail@0.8.14
  - @justeattakeaway/pie-toast@0.12.22
  - @justeattakeaway/pie-toast-provider@0.7.23

## 0.8.2

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-assistive-text@0.11.12
  - @justeattakeaway/pie-avatar@0.4.13
  - @justeattakeaway/pie-breadcrumb@0.7.15
  - @justeattakeaway/pie-chip@0.15.10
  - @justeattakeaway/pie-icon-button@2.6.1
  - @justeattakeaway/pie-link@1.3.10
  - @justeattakeaway/pie-modal@1.24.3
  - @justeattakeaway/pie-notification@0.21.6
  - @justeattakeaway/pie-switch@2.3.12
  - @justeattakeaway/pie-text-input@0.29.13
  - @justeattakeaway/pie-toast@0.12.21
  - @justeattakeaway/pie-checkbox@1.0.5
  - @justeattakeaway/pie-checkbox-group@1.0.5
  - @justeattakeaway/pie-radio-group@1.0.5
  - @justeattakeaway/pie-select@0.8.13
  - @justeattakeaway/pie-textarea@0.17.12
  - @justeattakeaway/pie-cookie-banner@1.7.6
  - @justeattakeaway/pie-toast-provider@0.7.22

## 0.8.1

### Patch Changes

- Updated dependencies [[`84bfb40`](https://github.com/justeattakeaway/pie/commit/84bfb4063d5012c234fe5801716c401a5a737ad9), [`84bfb40`](https://github.com/justeattakeaway/pie/commit/84bfb4063d5012c234fe5801716c401a5a737ad9), [`84bfb40`](https://github.com/justeattakeaway/pie/commit/84bfb4063d5012c234fe5801716c401a5a737ad9), [`84bfb40`](https://github.com/justeattakeaway/pie/commit/84bfb4063d5012c234fe5801716c401a5a737ad9)]:
  - @justeattakeaway/pie-button@1.12.0
  - @justeattakeaway/pie-modal@1.24.2
  - @justeattakeaway/pie-cookie-banner@1.7.5
  - @justeattakeaway/pie-toast@0.12.20
  - @justeattakeaway/pie-toast-provider@0.7.21

## 0.8.0

### Minor Changes

- [Added] - support package.json exports without the js extension ([#2683](https://github.com/justeattakeaway/pie/pull/2683)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- Updated dependencies [[`dda9b03`](https://github.com/justeattakeaway/pie/commit/dda9b0330125a36eddf1ad48add869aac801470b), [`5f88267`](https://github.com/justeattakeaway/pie/commit/5f8826738b77192020707e0b328c7f67e0719fec), [`dda9b03`](https://github.com/justeattakeaway/pie/commit/dda9b0330125a36eddf1ad48add869aac801470b), [`5f88267`](https://github.com/justeattakeaway/pie/commit/5f8826738b77192020707e0b328c7f67e0719fec), [`5f88267`](https://github.com/justeattakeaway/pie/commit/5f8826738b77192020707e0b328c7f67e0719fec)]:
  - @justeattakeaway/pie-icon-button@2.6.0
  - @justeattakeaway/pie-data-table@0.3.0
  - @justeattakeaway/pie-spinner@1.4.0
  - @justeattakeaway/pie-cookie-banner@1.7.4
  - @justeattakeaway/pie-modal@1.24.1
  - @justeattakeaway/pie-notification@0.21.5
  - @justeattakeaway/pie-toast@0.12.19
  - @justeattakeaway/pie-button@1.11.1
  - @justeattakeaway/pie-chip@0.15.9
  - @justeattakeaway/pie-toast-provider@0.7.20

## 0.7.46

### Patch Changes

- Updated dependencies [[`ca28e6d`](https://github.com/justeattakeaway/pie/commit/ca28e6d353d242a472cb07ac3a7c2ad247a59758), [`ca28e6d`](https://github.com/justeattakeaway/pie/commit/ca28e6d353d242a472cb07ac3a7c2ad247a59758)]:
  - @justeattakeaway/pie-modal@1.24.0
  - @justeattakeaway/pie-assistive-text@0.11.11
  - @justeattakeaway/pie-avatar@0.4.12
  - @justeattakeaway/pie-breadcrumb@0.7.14
  - @justeattakeaway/pie-chip@0.15.8
  - @justeattakeaway/pie-icon-button@2.5.1
  - @justeattakeaway/pie-link@1.3.9
  - @justeattakeaway/pie-notification@0.21.4
  - @justeattakeaway/pie-switch@2.3.11
  - @justeattakeaway/pie-text-input@0.29.12
  - @justeattakeaway/pie-toast@0.12.18
  - @justeattakeaway/pie-cookie-banner@1.7.3
  - @justeattakeaway/pie-checkbox@1.0.4
  - @justeattakeaway/pie-checkbox-group@1.0.4
  - @justeattakeaway/pie-radio-group@1.0.4
  - @justeattakeaway/pie-select@0.8.12
  - @justeattakeaway/pie-textarea@0.17.11
  - @justeattakeaway/pie-toast-provider@0.7.19

## 0.7.45

### Patch Changes

- Updated dependencies [[`4ef6f98`](https://github.com/justeattakeaway/pie/commit/4ef6f982ec6366f7100ca6da5dee569c307e0a64)]:
  - @justeattakeaway/pie-modal@1.23.0
  - @justeattakeaway/pie-cookie-banner@1.7.2

## 0.7.44

### Patch Changes

- Updated dependencies [[`4a7eed5`](https://github.com/justeattakeaway/pie/commit/4a7eed591afa3f435125c02c1a487dddb8c5e233), [`4a7eed5`](https://github.com/justeattakeaway/pie/commit/4a7eed591afa3f435125c02c1a487dddb8c5e233)]:
  - @justeattakeaway/pie-icon-button@2.5.0
  - @justeattakeaway/pie-button@1.11.0
  - @justeattakeaway/pie-cookie-banner@1.7.1
  - @justeattakeaway/pie-modal@1.22.5
  - @justeattakeaway/pie-notification@0.21.3
  - @justeattakeaway/pie-toast@0.12.17
  - @justeattakeaway/pie-toast-provider@0.7.18

## 0.7.43

### Patch Changes

- Updated dependencies [[`0821b55`](https://github.com/justeattakeaway/pie/commit/0821b5545fae10da93bb541a49e04c365b7a6534), [`dcb7d41`](https://github.com/justeattakeaway/pie/commit/dcb7d418f4a862da45869df69bc2fb5aa2019377), [`cface11`](https://github.com/justeattakeaway/pie/commit/cface11e9fbb32719354c210f90f2df3a2bf8cea)]:
  - @justeattakeaway/pie-cookie-banner@1.7.0
  - @justeattakeaway/pie-tag@0.22.4
  - @justeattakeaway/pie-modal@1.22.4

## 0.7.42

### Patch Changes

- Updated dependencies [[`30d7e8d`](https://github.com/justeattakeaway/pie/commit/30d7e8da1feb3ab9514b1089cf1bd53f44718d3d), [`e24f74b`](https://github.com/justeattakeaway/pie/commit/e24f74b99a27070a0e27a9440814d4b660631b11)]:
  - @justeattakeaway/pie-icon-button@2.4.0
  - @justeattakeaway/pie-modal@1.22.3
  - @justeattakeaway/pie-cookie-banner@1.6.40
  - @justeattakeaway/pie-notification@0.21.2
  - @justeattakeaway/pie-toast@0.12.16
  - @justeattakeaway/pie-assistive-text@0.11.10
  - @justeattakeaway/pie-avatar@0.4.11
  - @justeattakeaway/pie-breadcrumb@0.7.13
  - @justeattakeaway/pie-button@1.10.2
  - @justeattakeaway/pie-card@0.26.9
  - @justeattakeaway/pie-checkbox@1.0.3
  - @justeattakeaway/pie-checkbox-group@1.0.3
  - @justeattakeaway/pie-chip@0.15.7
  - @justeattakeaway/pie-data-table@0.2.3
  - @justeattakeaway/pie-divider@1.5.7
  - @justeattakeaway/pie-form-label@0.18.8
  - @justeattakeaway/pie-link@1.3.8
  - @justeattakeaway/pie-list@0.0.12
  - @justeattakeaway/pie-lottie-player@0.3.2
  - @justeattakeaway/pie-radio@1.0.2
  - @justeattakeaway/pie-radio-group@1.0.3
  - @justeattakeaway/pie-select@0.8.11
  - @justeattakeaway/pie-spinner@1.3.7
  - @justeattakeaway/pie-switch@2.3.10
  - @justeattakeaway/pie-tabs@0.1.8
  - @justeattakeaway/pie-tag@0.22.3
  - @justeattakeaway/pie-text-input@0.29.11
  - @justeattakeaway/pie-textarea@0.17.10
  - @justeattakeaway/pie-thumbnail@0.8.13
  - @justeattakeaway/pie-toast-provider@0.7.17

## 0.7.41

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-assistive-text@0.11.9
  - @justeattakeaway/pie-avatar@0.4.10
  - @justeattakeaway/pie-breadcrumb@0.7.12
  - @justeattakeaway/pie-button@1.10.1
  - @justeattakeaway/pie-card@0.26.8
  - @justeattakeaway/pie-checkbox@1.0.2
  - @justeattakeaway/pie-checkbox-group@1.0.2
  - @justeattakeaway/pie-chip@0.15.6
  - @justeattakeaway/pie-cookie-banner@1.6.39
  - @justeattakeaway/pie-data-table@0.2.2
  - @justeattakeaway/pie-divider@1.5.6
  - @justeattakeaway/pie-form-label@0.18.7
  - @justeattakeaway/pie-icon-button@2.3.5
  - @justeattakeaway/pie-link@1.3.7
  - @justeattakeaway/pie-list@0.0.11
  - @justeattakeaway/pie-lottie-player@0.3.1
  - @justeattakeaway/pie-modal@1.22.2
  - @justeattakeaway/pie-notification@0.21.1
  - @justeattakeaway/pie-radio@1.0.1
  - @justeattakeaway/pie-radio-group@1.0.2
  - @justeattakeaway/pie-select@0.8.10
  - @justeattakeaway/pie-spinner@1.3.6
  - @justeattakeaway/pie-switch@2.3.9
  - @justeattakeaway/pie-tabs@0.1.7
  - @justeattakeaway/pie-tag@0.22.2
  - @justeattakeaway/pie-text-input@0.29.10
  - @justeattakeaway/pie-textarea@0.17.9
  - @justeattakeaway/pie-thumbnail@0.8.12
  - @justeattakeaway/pie-toast@0.12.15
  - @justeattakeaway/pie-toast-provider@0.7.16

## 0.7.40

### Patch Changes

- Updated dependencies [[`161b519`](https://github.com/justeattakeaway/pie/commit/161b5193db8105bb042f633235b7a3f00c28e743), [`5531286`](https://github.com/justeattakeaway/pie/commit/5531286389bc6919ddcc7e5f15913ab313f52084)]:
  - @justeattakeaway/pie-notification@0.21.0
  - @justeattakeaway/pie-assistive-text@0.11.8
  - @justeattakeaway/pie-avatar@0.4.9
  - @justeattakeaway/pie-breadcrumb@0.7.11
  - @justeattakeaway/pie-chip@0.15.5
  - @justeattakeaway/pie-icon-button@2.3.4
  - @justeattakeaway/pie-link@1.3.6
  - @justeattakeaway/pie-modal@1.22.1
  - @justeattakeaway/pie-switch@2.3.8
  - @justeattakeaway/pie-text-input@0.29.9
  - @justeattakeaway/pie-toast@0.12.14
  - @justeattakeaway/pie-checkbox@1.0.1
  - @justeattakeaway/pie-checkbox-group@1.0.1
  - @justeattakeaway/pie-radio-group@1.0.1
  - @justeattakeaway/pie-select@0.8.9
  - @justeattakeaway/pie-textarea@0.17.8
  - @justeattakeaway/pie-cookie-banner@1.6.38
  - @justeattakeaway/pie-toast-provider@0.7.15

## 0.7.39

### Patch Changes

- Updated dependencies [[`c27dbfc`](https://github.com/justeattakeaway/pie/commit/c27dbfc0ea3da5ab781a5d4913b5d2b05ca1ad52)]:
  - @justeattakeaway/pie-modal@1.22.0
  - @justeattakeaway/pie-cookie-banner@1.6.37

## 0.7.38

### Patch Changes

- Updated dependencies [[`3e5b455`](https://github.com/justeattakeaway/pie/commit/3e5b4552503f0faaef82064a93ce807981d3cc8a)]:
  - @justeattakeaway/pie-checkbox@1.0.0
  - @justeattakeaway/pie-checkbox-group@1.0.0
  - @justeattakeaway/pie-radio@1.0.0
  - @justeattakeaway/pie-radio-group@1.0.0

## 0.7.37

### Patch Changes

- Updated dependencies [[`b143c14`](https://github.com/justeattakeaway/pie/commit/b143c14647e0083b959237ee10e385f1be16752d)]:
  - @justeattakeaway/pie-modal@1.21.0
  - @justeattakeaway/pie-cookie-banner@1.6.36

## 0.7.36

### Patch Changes

- Updated dependencies [[`abd061f`](https://github.com/justeattakeaway/pie/commit/abd061f315904e84c28c740502a91bd06e7a1fc7)]:
  - @justeattakeaway/pie-modal@1.20.1
  - @justeattakeaway/pie-cookie-banner@1.6.35

## 0.7.35

### Patch Changes

- Updated dependencies [[`d628c56`](https://github.com/justeattakeaway/pie/commit/d628c568ad04494ed4a2b9168e4f861c7bd15bf3), [`ed5386f`](https://github.com/justeattakeaway/pie/commit/ed5386f207943d866ad1a2de1e50b53adbf5d982), [`4201a63`](https://github.com/justeattakeaway/pie/commit/4201a63832cdf79e8d2795e0061ff95fe5e2ce61)]:
  - @justeattakeaway/pie-modal@1.20.0
  - @justeattakeaway/pie-lottie-player@0.3.0
  - @justeattakeaway/pie-cookie-banner@1.6.34

## 0.7.34

### Patch Changes

- Updated dependencies [[`4442ade`](https://github.com/justeattakeaway/pie/commit/4442ade25432b4752a412274109fe92c8f6781a0), [`4442ade`](https://github.com/justeattakeaway/pie/commit/4442ade25432b4752a412274109fe92c8f6781a0)]:
  - @justeattakeaway/pie-modal@1.19.0
  - @justeattakeaway/pie-button@1.10.0
  - @justeattakeaway/pie-cookie-banner@1.6.33
  - @justeattakeaway/pie-assistive-text@0.11.7
  - @justeattakeaway/pie-avatar@0.4.8
  - @justeattakeaway/pie-breadcrumb@0.7.10
  - @justeattakeaway/pie-card@0.26.7
  - @justeattakeaway/pie-checkbox@0.18.8
  - @justeattakeaway/pie-checkbox-group@0.9.19
  - @justeattakeaway/pie-chip@0.15.4
  - @justeattakeaway/pie-data-table@0.2.1
  - @justeattakeaway/pie-divider@1.5.5
  - @justeattakeaway/pie-form-label@0.18.6
  - @justeattakeaway/pie-icon-button@2.3.3
  - @justeattakeaway/pie-link@1.3.5
  - @justeattakeaway/pie-list@0.0.10
  - @justeattakeaway/pie-lottie-player@0.2.11
  - @justeattakeaway/pie-notification@0.20.3
  - @justeattakeaway/pie-radio@0.12.6
  - @justeattakeaway/pie-radio-group@0.9.22
  - @justeattakeaway/pie-select@0.8.8
  - @justeattakeaway/pie-spinner@1.3.5
  - @justeattakeaway/pie-switch@2.3.7
  - @justeattakeaway/pie-tabs@0.1.6
  - @justeattakeaway/pie-tag@0.22.1
  - @justeattakeaway/pie-text-input@0.29.8
  - @justeattakeaway/pie-textarea@0.17.7
  - @justeattakeaway/pie-thumbnail@0.8.11
  - @justeattakeaway/pie-toast@0.12.13
  - @justeattakeaway/pie-toast-provider@0.7.14

## 0.7.33

### Patch Changes

- Updated dependencies [[`2f1113b`](https://github.com/justeattakeaway/pie/commit/2f1113bb1a78eceef2aad9e404eb5f7c736fa4fe), [`74ef344`](https://github.com/justeattakeaway/pie/commit/74ef34494955ddebc7c2b9e9bf5279121cb702be), [`74ef344`](https://github.com/justeattakeaway/pie/commit/74ef34494955ddebc7c2b9e9bf5279121cb702be)]:
  - @justeattakeaway/pie-breadcrumb@0.7.9
  - @justeattakeaway/pie-form-label@0.18.5
  - @justeattakeaway/pie-checkbox@0.18.7
  - @justeattakeaway/pie-button@1.9.4
  - @justeattakeaway/pie-modal@1.18.2
  - @justeattakeaway/pie-radio@0.12.5
  - @justeattakeaway/pie-chip@0.15.3
  - @justeattakeaway/pie-link@1.3.4
  - @justeattakeaway/pie-data-table@0.2.0
  - @justeattakeaway/pie-cookie-banner@1.6.32
  - @justeattakeaway/pie-toast@0.12.12
  - @justeattakeaway/pie-toast-provider@0.7.13

## 0.7.32

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-assistive-text@0.11.6
  - @justeattakeaway/pie-avatar@0.4.7
  - @justeattakeaway/pie-breadcrumb@0.7.8
  - @justeattakeaway/pie-chip@0.15.2
  - @justeattakeaway/pie-icon-button@2.3.2
  - @justeattakeaway/pie-link@1.3.3
  - @justeattakeaway/pie-modal@1.18.1
  - @justeattakeaway/pie-notification@0.20.2
  - @justeattakeaway/pie-switch@2.3.6
  - @justeattakeaway/pie-text-input@0.29.7
  - @justeattakeaway/pie-toast@0.12.11
  - @justeattakeaway/pie-checkbox@0.18.6
  - @justeattakeaway/pie-checkbox-group@0.9.18
  - @justeattakeaway/pie-radio-group@0.9.21
  - @justeattakeaway/pie-select@0.8.7
  - @justeattakeaway/pie-textarea@0.17.6
  - @justeattakeaway/pie-cookie-banner@1.6.31
  - @justeattakeaway/pie-toast-provider@0.7.12

## 0.7.31

### Patch Changes

- Updated dependencies [[`af8c335`](https://github.com/justeattakeaway/pie/commit/af8c3354909c67da88c8a2101c812da3906bc8eb)]:
  - @justeattakeaway/pie-tag@0.22.0

## 0.7.30

### Patch Changes

- Updated dependencies [[`36c972d`](https://github.com/justeattakeaway/pie/commit/36c972d9996848bb9529f20cda4367c23a916f9d)]:
  - @justeattakeaway/pie-modal@1.18.0
  - @justeattakeaway/pie-cookie-banner@1.6.30
  - @justeattakeaway/pie-assistive-text@0.11.5
  - @justeattakeaway/pie-avatar@0.4.6
  - @justeattakeaway/pie-breadcrumb@0.7.7
  - @justeattakeaway/pie-button@1.9.3
  - @justeattakeaway/pie-card@0.26.6
  - @justeattakeaway/pie-checkbox@0.18.5
  - @justeattakeaway/pie-checkbox-group@0.9.17
  - @justeattakeaway/pie-chip@0.15.1
  - @justeattakeaway/pie-data-table@0.1.6
  - @justeattakeaway/pie-divider@1.5.4
  - @justeattakeaway/pie-form-label@0.18.4
  - @justeattakeaway/pie-icon-button@2.3.1
  - @justeattakeaway/pie-link@1.3.2
  - @justeattakeaway/pie-list@0.0.9
  - @justeattakeaway/pie-lottie-player@0.2.10
  - @justeattakeaway/pie-notification@0.20.1
  - @justeattakeaway/pie-radio@0.12.4
  - @justeattakeaway/pie-radio-group@0.9.20
  - @justeattakeaway/pie-select@0.8.6
  - @justeattakeaway/pie-spinner@1.3.4
  - @justeattakeaway/pie-switch@2.3.5
  - @justeattakeaway/pie-tabs@0.1.5
  - @justeattakeaway/pie-tag@0.21.4
  - @justeattakeaway/pie-text-input@0.29.6
  - @justeattakeaway/pie-textarea@0.17.5
  - @justeattakeaway/pie-thumbnail@0.8.10
  - @justeattakeaway/pie-toast@0.12.10
  - @justeattakeaway/pie-toast-provider@0.7.11

## 0.7.29

### Patch Changes

- Updated dependencies [[`0485b23`](https://github.com/justeattakeaway/pie/commit/0485b2343c58a68c9783afaa5323dcb5f3f83116), [`6113cbf`](https://github.com/justeattakeaway/pie/commit/6113cbf773bdadbcf051438196e50bfaf26c716c), [`fe51bf9`](https://github.com/justeattakeaway/pie/commit/fe51bf96e23a7db54c5fd923135649ddd5e358ab), [`fe51bf9`](https://github.com/justeattakeaway/pie/commit/fe51bf96e23a7db54c5fd923135649ddd5e358ab)]:
  - @justeattakeaway/pie-chip@0.15.0
  - @justeattakeaway/pie-modal@1.17.5
  - @justeattakeaway/pie-notification@0.20.0
  - @justeattakeaway/pie-icon-button@2.3.0
  - @justeattakeaway/pie-text-input@0.29.5
  - @justeattakeaway/pie-button@1.9.2
  - @justeattakeaway/pie-select@0.8.5
  - @justeattakeaway/pie-tag@0.21.3
  - @justeattakeaway/pie-cookie-banner@1.6.29
  - @justeattakeaway/pie-toast@0.12.9
  - @justeattakeaway/pie-toast-provider@0.7.10

## 0.7.28

### Patch Changes

- Updated dependencies [[`4b43d04`](https://github.com/justeattakeaway/pie/commit/4b43d04ea8f7a3a2f332e26083d57edfa877884e), [`9250d39`](https://github.com/justeattakeaway/pie/commit/9250d390b1b5c4e6a7a3d68f928b369930b66af3)]:
  - @justeattakeaway/pie-notification@0.19.0
  - @justeattakeaway/pie-modal@1.17.4
  - @justeattakeaway/pie-cookie-banner@1.6.28
  - @justeattakeaway/pie-assistive-text@0.11.4
  - @justeattakeaway/pie-avatar@0.4.5
  - @justeattakeaway/pie-breadcrumb@0.7.6
  - @justeattakeaway/pie-button@1.9.1
  - @justeattakeaway/pie-card@0.26.5
  - @justeattakeaway/pie-checkbox@0.18.4
  - @justeattakeaway/pie-checkbox-group@0.9.16
  - @justeattakeaway/pie-chip@0.14.4
  - @justeattakeaway/pie-data-table@0.1.5
  - @justeattakeaway/pie-divider@1.5.3
  - @justeattakeaway/pie-form-label@0.18.3
  - @justeattakeaway/pie-icon-button@2.2.4
  - @justeattakeaway/pie-link@1.3.1
  - @justeattakeaway/pie-list@0.0.8
  - @justeattakeaway/pie-lottie-player@0.2.9
  - @justeattakeaway/pie-radio@0.12.3
  - @justeattakeaway/pie-radio-group@0.9.19
  - @justeattakeaway/pie-select@0.8.4
  - @justeattakeaway/pie-spinner@1.3.3
  - @justeattakeaway/pie-switch@2.3.4
  - @justeattakeaway/pie-tabs@0.1.4
  - @justeattakeaway/pie-tag@0.21.2
  - @justeattakeaway/pie-text-input@0.29.4
  - @justeattakeaway/pie-textarea@0.17.4
  - @justeattakeaway/pie-thumbnail@0.8.9
  - @justeattakeaway/pie-toast@0.12.8
  - @justeattakeaway/pie-toast-provider@0.7.9

## 0.7.27

### Patch Changes

- Updated dependencies [[`3c1da54`](https://github.com/justeattakeaway/pie/commit/3c1da545d48e106f5b5307707a12fd4512c56293)]:
  - @justeattakeaway/pie-button@1.9.0
  - @justeattakeaway/pie-link@1.3.0
  - @justeattakeaway/pie-cookie-banner@1.6.27
  - @justeattakeaway/pie-modal@1.17.3
  - @justeattakeaway/pie-toast@0.12.7
  - @justeattakeaway/pie-breadcrumb@0.7.5
  - @justeattakeaway/pie-toast-provider@0.7.8

## 0.7.26

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-assistive-text@0.11.3
  - @justeattakeaway/pie-avatar@0.4.4
  - @justeattakeaway/pie-breadcrumb@0.7.4
  - @justeattakeaway/pie-chip@0.14.3
  - @justeattakeaway/pie-icon-button@2.2.3
  - @justeattakeaway/pie-link@1.2.14
  - @justeattakeaway/pie-modal@1.17.2
  - @justeattakeaway/pie-notification@0.18.3
  - @justeattakeaway/pie-switch@2.3.3
  - @justeattakeaway/pie-text-input@0.29.3
  - @justeattakeaway/pie-toast@0.12.6
  - @justeattakeaway/pie-checkbox@0.18.3
  - @justeattakeaway/pie-checkbox-group@0.9.15
  - @justeattakeaway/pie-radio-group@0.9.18
  - @justeattakeaway/pie-select@0.8.3
  - @justeattakeaway/pie-textarea@0.17.3
  - @justeattakeaway/pie-cookie-banner@1.6.26
  - @justeattakeaway/pie-toast-provider@0.7.7

## 0.7.25

### Patch Changes

- Updated dependencies [[`da89aa6`](https://github.com/justeattakeaway/pie/commit/da89aa6010281bc7f37560cabfcd2c7fb70c86df)]:
  - @justeattakeaway/pie-modal@1.17.1
  - @justeattakeaway/pie-cookie-banner@1.6.25
  - @justeattakeaway/pie-assistive-text@0.11.2
  - @justeattakeaway/pie-avatar@0.4.3
  - @justeattakeaway/pie-breadcrumb@0.7.3
  - @justeattakeaway/pie-button@1.8.2
  - @justeattakeaway/pie-card@0.26.4
  - @justeattakeaway/pie-checkbox@0.18.2
  - @justeattakeaway/pie-checkbox-group@0.9.14
  - @justeattakeaway/pie-chip@0.14.2
  - @justeattakeaway/pie-data-table@0.1.4
  - @justeattakeaway/pie-divider@1.5.2
  - @justeattakeaway/pie-form-label@0.18.2
  - @justeattakeaway/pie-icon-button@2.2.2
  - @justeattakeaway/pie-link@1.2.13
  - @justeattakeaway/pie-list@0.0.7
  - @justeattakeaway/pie-lottie-player@0.2.8
  - @justeattakeaway/pie-notification@0.18.2
  - @justeattakeaway/pie-radio@0.12.2
  - @justeattakeaway/pie-radio-group@0.9.17
  - @justeattakeaway/pie-select@0.8.2
  - @justeattakeaway/pie-spinner@1.3.2
  - @justeattakeaway/pie-switch@2.3.2
  - @justeattakeaway/pie-tabs@0.1.3
  - @justeattakeaway/pie-tag@0.21.1
  - @justeattakeaway/pie-text-input@0.29.2
  - @justeattakeaway/pie-textarea@0.17.2
  - @justeattakeaway/pie-thumbnail@0.8.8
  - @justeattakeaway/pie-toast@0.12.5
  - @justeattakeaway/pie-toast-provider@0.7.6

## 0.7.24

### Patch Changes

- Updated dependencies [[`e41ea88`](https://github.com/justeattakeaway/pie/commit/e41ea88f6f40e2b166d044ddb54180f10fee5835), [`9942b94`](https://github.com/justeattakeaway/pie/commit/9942b949c367b74cc7e3287cfbd74cbde33699a3)]:
  - @justeattakeaway/pie-modal@1.17.0
  - @justeattakeaway/pie-tag@0.21.0
  - @justeattakeaway/pie-cookie-banner@1.6.24
  - @justeattakeaway/pie-assistive-text@0.11.1
  - @justeattakeaway/pie-avatar@0.4.2
  - @justeattakeaway/pie-breadcrumb@0.7.2
  - @justeattakeaway/pie-button@1.8.1
  - @justeattakeaway/pie-card@0.26.3
  - @justeattakeaway/pie-checkbox@0.18.1
  - @justeattakeaway/pie-checkbox-group@0.9.13
  - @justeattakeaway/pie-chip@0.14.1
  - @justeattakeaway/pie-data-table@0.1.3
  - @justeattakeaway/pie-divider@1.5.1
  - @justeattakeaway/pie-form-label@0.18.1
  - @justeattakeaway/pie-icon-button@2.2.1
  - @justeattakeaway/pie-link@1.2.12
  - @justeattakeaway/pie-list@0.0.6
  - @justeattakeaway/pie-lottie-player@0.2.7
  - @justeattakeaway/pie-notification@0.18.1
  - @justeattakeaway/pie-radio@0.12.1
  - @justeattakeaway/pie-radio-group@0.9.16
  - @justeattakeaway/pie-select@0.8.1
  - @justeattakeaway/pie-spinner@1.3.1
  - @justeattakeaway/pie-switch@2.3.1
  - @justeattakeaway/pie-tabs@0.1.2
  - @justeattakeaway/pie-text-input@0.29.1
  - @justeattakeaway/pie-textarea@0.17.1
  - @justeattakeaway/pie-thumbnail@0.8.7
  - @justeattakeaway/pie-toast@0.12.4
  - @justeattakeaway/pie-toast-provider@0.7.5

## 0.7.23

### Patch Changes

- Updated dependencies [[`b9c7a96`](https://github.com/justeattakeaway/pie/commit/b9c7a9672a6c3b02383956227bc9b0b95d877ed0)]:
  - @justeattakeaway/pie-notification@0.18.0

## 0.7.22

### Patch Changes

- Updated dependencies [[`a148bb8`](https://github.com/justeattakeaway/pie/commit/a148bb8dd327b395f786e762463038234340db80)]:
  - @justeattakeaway/pie-chip@0.14.0

## 0.7.21

### Patch Changes

- Updated dependencies [[`6d7157b`](https://github.com/justeattakeaway/pie/commit/6d7157b6a2fb54f8136427c76220e5beaeee8575), [`e68681a`](https://github.com/justeattakeaway/pie/commit/e68681ac1b3242e88240a65446164522d048c26e)]:
  - @justeattakeaway/pie-icon-button@2.2.0
  - @justeattakeaway/pie-text-input@0.29.0
  - @justeattakeaway/pie-checkbox@0.18.0
  - @justeattakeaway/pie-textarea@0.17.0
  - @justeattakeaway/pie-button@1.8.0
  - @justeattakeaway/pie-select@0.8.0
  - @justeattakeaway/pie-switch@2.3.0
  - @justeattakeaway/pie-assistive-text@0.11.0
  - @justeattakeaway/pie-notification@0.17.0
  - @justeattakeaway/pie-form-label@0.18.0
  - @justeattakeaway/pie-divider@1.5.0
  - @justeattakeaway/pie-spinner@1.3.0
  - @justeattakeaway/pie-modal@1.16.0
  - @justeattakeaway/pie-radio@0.12.0
  - @justeattakeaway/pie-chip@0.13.0
  - @justeattakeaway/pie-tag@0.20.0
  - @justeattakeaway/pie-avatar@0.4.1
  - @justeattakeaway/pie-breadcrumb@0.7.1
  - @justeattakeaway/pie-card@0.26.2
  - @justeattakeaway/pie-checkbox-group@0.9.12
  - @justeattakeaway/pie-cookie-banner@1.6.23
  - @justeattakeaway/pie-data-table@0.1.2
  - @justeattakeaway/pie-link@1.2.11
  - @justeattakeaway/pie-list@0.0.5
  - @justeattakeaway/pie-lottie-player@0.2.6
  - @justeattakeaway/pie-radio-group@0.9.15
  - @justeattakeaway/pie-tabs@0.1.1
  - @justeattakeaway/pie-thumbnail@0.8.6
  - @justeattakeaway/pie-toast@0.12.3
  - @justeattakeaway/pie-toast-provider@0.7.4

## 0.7.20

### Patch Changes

- Updated dependencies [[`a8467a5`](https://github.com/justeattakeaway/pie/commit/a8467a5befeb0a9466841a1251b84bc4a72cb624), [`ef40d03`](https://github.com/justeattakeaway/pie/commit/ef40d0346be057001ebaadee43cf04e4fa4e8e49)]:
  - @justeattakeaway/pie-modal@1.15.0
  - @justeattakeaway/pie-select@0.7.1
  - @justeattakeaway/pie-cookie-banner@1.6.22

## 0.7.19

### Patch Changes

- Updated dependencies [[`40c4fbb`](https://github.com/justeattakeaway/pie/commit/40c4fbb19250c76fe640858f9589b778043e8df4), [`a4017f4`](https://github.com/justeattakeaway/pie/commit/a4017f499d3fbe854806d9a46b8ff320902e3b46), [`40c4fbb`](https://github.com/justeattakeaway/pie/commit/40c4fbb19250c76fe640858f9589b778043e8df4), [`1e5f6ea`](https://github.com/justeattakeaway/pie/commit/1e5f6ea9e982ffac8a56be2f6d554b677bdf72e7)]:
  - @justeattakeaway/pie-icon-button@2.1.0
  - @justeattakeaway/pie-modal@1.14.1
  - @justeattakeaway/pie-button@1.7.0
  - @justeattakeaway/pie-select@0.7.0
  - @justeattakeaway/pie-cookie-banner@1.6.21
  - @justeattakeaway/pie-notification@0.16.2
  - @justeattakeaway/pie-toast@0.12.2
  - @justeattakeaway/pie-toast-provider@0.7.3

## 0.7.18

### Patch Changes

- Updated dependencies [[`2621598`](https://github.com/justeattakeaway/pie/commit/26215982a55f51165e0ce31ea7802b18de9f59cc)]:
  - @justeattakeaway/pie-modal@1.14.0
  - @justeattakeaway/pie-tag@0.19.0
  - @justeattakeaway/pie-cookie-banner@1.6.20

## 0.7.17

### Patch Changes

- Updated dependencies [[`bb88a93`](https://github.com/justeattakeaway/pie/commit/bb88a93544a7b3c3e5a076c60cbdff8c0408d562)]:
  - @justeattakeaway/pie-modal@1.13.0
  - @justeattakeaway/pie-cookie-banner@1.6.19

## 0.7.16

### Patch Changes

- Updated dependencies [[`dde29c9`](https://github.com/justeattakeaway/pie/commit/dde29c90e438fb8173cca21746463ed7b1147f07)]:
  - @justeattakeaway/pie-avatar@0.4.0

## 0.7.15

### Patch Changes

- Updated dependencies [[`6b9948d`](https://github.com/justeattakeaway/pie/commit/6b9948d287948d98c11ee81e5d7013bed141a77f)]:
  - @justeattakeaway/pie-notification@0.16.1
  - @justeattakeaway/pie-toast@0.12.1
  - @justeattakeaway/pie-toast-provider@0.7.2

## 0.7.14

### Patch Changes

- Updated dependencies [[`e52d56a`](https://github.com/justeattakeaway/pie/commit/e52d56a68d1075ad1a92e0a4603258e1eaedaf96), [`a58797b`](https://github.com/justeattakeaway/pie/commit/a58797b07e69cdafdee86ea10eac1285f942d600), [`e52d56a`](https://github.com/justeattakeaway/pie/commit/e52d56a68d1075ad1a92e0a4603258e1eaedaf96)]:
  - @justeattakeaway/pie-switch@2.2.0
  - @justeattakeaway/pie-modal@1.12.0
  - @justeattakeaway/pie-tag@0.18.0
  - @justeattakeaway/pie-notification@0.16.0
  - @justeattakeaway/pie-toast@0.12.0
  - @justeattakeaway/pie-cookie-banner@1.6.18
  - @justeattakeaway/pie-toast-provider@0.7.1

## 0.7.13

### Patch Changes

- Updated dependencies [[`c5ae5a7`](https://github.com/justeattakeaway/pie/commit/c5ae5a7c1bf52f7687c12325d5aa9111f2019743)]:
  - @justeattakeaway/pie-avatar@0.3.0

## 0.7.12

### Patch Changes

- Updated dependencies [[`e6ee309`](https://github.com/justeattakeaway/pie/commit/e6ee30973b0cedb68a246483ba7e85339bf11efd)]:
  - @justeattakeaway/pie-avatar@0.2.0

## 0.7.11

### Patch Changes

- Updated dependencies [[`0ad2724`](https://github.com/justeattakeaway/pie/commit/0ad2724a1db425012b69639c91290c4ed78ca33f)]:
  - @justeattakeaway/pie-tabs@0.1.0

## 0.7.10

### Patch Changes

- Updated dependencies [[`afd39cf`](https://github.com/justeattakeaway/pie/commit/afd39cfd880f10fad92c2e2d8023dace26110229), [`40802c7`](https://github.com/justeattakeaway/pie/commit/40802c7d498310a96fa2f620707b15e06efcc5de)]:
  - @justeattakeaway/pie-toast-provider@0.7.0
  - @justeattakeaway/pie-breadcrumb@0.7.0
  - @justeattakeaway/pie-form-label@0.17.0
  - @justeattakeaway/pie-checkbox@0.17.0
  - @justeattakeaway/pie-switch@2.1.0
  - @justeattakeaway/pie-modal@1.11.0
  - @justeattakeaway/pie-radio@0.11.6
  - @justeattakeaway/pie-assistive-text@0.10.11
  - @justeattakeaway/pie-avatar@0.1.1
  - @justeattakeaway/pie-button@1.6.7
  - @justeattakeaway/pie-card@0.26.1
  - @justeattakeaway/pie-checkbox-group@0.9.11
  - @justeattakeaway/pie-chip@0.12.11
  - @justeattakeaway/pie-cookie-banner@1.6.17
  - @justeattakeaway/pie-data-table@0.1.1
  - @justeattakeaway/pie-divider@1.4.6
  - @justeattakeaway/pie-icon-button@2.0.6
  - @justeattakeaway/pie-link@1.2.10
  - @justeattakeaway/pie-list@0.0.4
  - @justeattakeaway/pie-lottie-player@0.2.5
  - @justeattakeaway/pie-notification@0.15.1
  - @justeattakeaway/pie-radio-group@0.9.14
  - @justeattakeaway/pie-select@0.6.11
  - @justeattakeaway/pie-spinner@1.2.5
  - @justeattakeaway/pie-tag@0.17.5
  - @justeattakeaway/pie-text-input@0.28.12
  - @justeattakeaway/pie-textarea@0.16.12
  - @justeattakeaway/pie-thumbnail@0.8.5
  - @justeattakeaway/pie-toast@0.11.1

## 0.7.9

### Patch Changes

- Updated dependencies [[`f872212`](https://github.com/justeattakeaway/pie/commit/f872212649ce325f11f5e2d37b218b14025070c9), [`64fd449`](https://github.com/justeattakeaway/pie/commit/64fd449050e7e166b853443129b3d940f20900b0), [`ad6a768`](https://github.com/justeattakeaway/pie/commit/ad6a768adc0cdd3a2a2f525933f8c3362a50cb79)]:
  - @justeattakeaway/pie-switch@2.0.7
  - @justeattakeaway/pie-radio@0.11.5
  - @justeattakeaway/pie-notification@0.15.0
  - @justeattakeaway/pie-modal@1.10.1
  - @justeattakeaway/pie-cookie-banner@1.6.16

## 0.7.8

### Patch Changes

- Updated dependencies [[`310b376`](https://github.com/justeattakeaway/pie/commit/310b3763c15a85e6a3a55e4c0cf41cb3db5bbe58), [`7031ae2`](https://github.com/justeattakeaway/pie/commit/7031ae2d37f9234108686a02cbb343ef4aab65c3), [`e78ae24`](https://github.com/justeattakeaway/pie/commit/e78ae24c8795104b06cc10766896b15fa042385d)]:
  - @justeattakeaway/pie-modal@1.10.0
  - @justeattakeaway/pie-toast@0.11.0
  - @justeattakeaway/pie-card@0.26.0
  - @justeattakeaway/pie-data-table@0.1.0
  - @justeattakeaway/pie-assistive-text@0.10.10
  - @justeattakeaway/pie-breadcrumb@0.6.5
  - @justeattakeaway/pie-chip@0.12.10
  - @justeattakeaway/pie-icon-button@2.0.5
  - @justeattakeaway/pie-link@1.2.9
  - @justeattakeaway/pie-notification@0.14.10
  - @justeattakeaway/pie-switch@2.0.6
  - @justeattakeaway/pie-text-input@0.28.11
  - @justeattakeaway/pie-cookie-banner@1.6.15
  - @justeattakeaway/pie-checkbox@0.16.11
  - @justeattakeaway/pie-checkbox-group@0.9.10
  - @justeattakeaway/pie-radio-group@0.9.13
  - @justeattakeaway/pie-select@0.6.10
  - @justeattakeaway/pie-textarea@0.16.11
  - @justeattakeaway/pie-toast-provider@0.6.4

## 0.7.7

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-assistive-text@0.10.9
  - @justeattakeaway/pie-breadcrumb@0.6.4
  - @justeattakeaway/pie-chip@0.12.9
  - @justeattakeaway/pie-icon-button@2.0.4
  - @justeattakeaway/pie-link@1.2.8
  - @justeattakeaway/pie-modal@1.9.1
  - @justeattakeaway/pie-notification@0.14.9
  - @justeattakeaway/pie-switch@2.0.5
  - @justeattakeaway/pie-text-input@0.28.10
  - @justeattakeaway/pie-toast@0.10.2
  - @justeattakeaway/pie-checkbox@0.16.10
  - @justeattakeaway/pie-checkbox-group@0.9.9
  - @justeattakeaway/pie-radio-group@0.9.12
  - @justeattakeaway/pie-select@0.6.9
  - @justeattakeaway/pie-textarea@0.16.10
  - @justeattakeaway/pie-cookie-banner@1.6.14
  - @justeattakeaway/pie-toast-provider@0.6.3

## 0.7.6

### Patch Changes

- Updated dependencies [[`9cb36da`](https://github.com/justeattakeaway/pie/commit/9cb36da59c6f13f860cb1546c4a2671dcf84110b)]:
  - @justeattakeaway/pie-checkbox@0.16.9

## 0.7.5

### Patch Changes

- Updated dependencies [[`a9278c3`](https://github.com/justeattakeaway/pie/commit/a9278c3ec67ad66130e6f52cdf881baf0716fbb7)]:
  - @justeattakeaway/pie-modal@1.9.0
  - @justeattakeaway/pie-cookie-banner@1.6.13

## 0.7.4

### Patch Changes

- Updated dependencies [[`8276827`](https://github.com/justeattakeaway/pie/commit/8276827b3614c16d4030413fc0c762e3717863a7)]:
  - @justeattakeaway/pie-text-input@0.28.9
  - @justeattakeaway/pie-textarea@0.16.9

## 0.7.3

### Patch Changes

- Updated dependencies [[`d5a4622`](https://github.com/justeattakeaway/pie/commit/d5a4622dce4f0502a5c45aabe23fd1ce19b9beb0), [`9c50321`](https://github.com/justeattakeaway/pie/commit/9c50321ccacf29fed58a3b143a6f1fc6545b8cca)]:
  - @justeattakeaway/pie-toast-provider@0.6.2
  - @justeattakeaway/pie-modal@1.8.0
  - @justeattakeaway/pie-cookie-banner@1.6.12

## 0.7.2

### Patch Changes

- Updated dependencies [[`2f947b3`](https://github.com/justeattakeaway/pie/commit/2f947b355f45d0165e358d6f9f904300e4eae5fd)]:
  - @justeattakeaway/pie-radio-group@0.9.11

## 0.7.1

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-assistive-text@0.10.8
  - @justeattakeaway/pie-breadcrumb@0.6.3
  - @justeattakeaway/pie-chip@0.12.8
  - @justeattakeaway/pie-icon-button@2.0.3
  - @justeattakeaway/pie-link@1.2.7
  - @justeattakeaway/pie-modal@1.7.10
  - @justeattakeaway/pie-notification@0.14.8
  - @justeattakeaway/pie-switch@2.0.4
  - @justeattakeaway/pie-text-input@0.28.8
  - @justeattakeaway/pie-toast@0.10.1
  - @justeattakeaway/pie-checkbox@0.16.8
  - @justeattakeaway/pie-checkbox-group@0.9.8
  - @justeattakeaway/pie-radio-group@0.9.10
  - @justeattakeaway/pie-select@0.6.8
  - @justeattakeaway/pie-textarea@0.16.8
  - @justeattakeaway/pie-cookie-banner@1.6.11
  - @justeattakeaway/pie-toast-provider@0.6.1

## 0.7.0

### Minor Changes

- creating the pie-avatar web component ([#2449](https://github.com/justeattakeaway/pie/pull/2449)) by [@KatarinaNeskovic](https://github.com/KatarinaNeskovic)

### Patch Changes

- Updated dependencies [[`a790653`](https://github.com/justeattakeaway/pie/commit/a790653fabfa9301ea4d0cb89899ee50ae10ffab), [`a790653`](https://github.com/justeattakeaway/pie/commit/a790653fabfa9301ea4d0cb89899ee50ae10ffab), [`5fd79d4`](https://github.com/justeattakeaway/pie/commit/5fd79d4396b3170d99b20710c97580cee8744cbe), [`024074c`](https://github.com/justeattakeaway/pie/commit/024074cbb428968ffee71c39f7f94cb8828f5156), [`2327fff`](https://github.com/justeattakeaway/pie/commit/2327fffa4e335e7807308a0ca5e11e76f3cf0394)]:
  - @justeattakeaway/pie-toast@0.10.0
  - @justeattakeaway/pie-toast-provider@0.6.0
  - @justeattakeaway/pie-button@1.6.6
  - @justeattakeaway/pie-avatar@0.1.0
  - @justeattakeaway/pie-radio-group@0.9.9
  - @justeattakeaway/pie-cookie-banner@1.6.10
  - @justeattakeaway/pie-modal@1.7.9

## 0.6.45

### Patch Changes

- Updated dependencies [[`d63ca7c`](https://github.com/justeattakeaway/pie/commit/d63ca7ccb1a40619f0118bc436550c6c02f70309)]:
  - @justeattakeaway/pie-assistive-text@0.10.7
  - @justeattakeaway/pie-checkbox-group@0.9.7
  - @justeattakeaway/pie-toast-provider@0.5.7
  - @justeattakeaway/pie-cookie-banner@1.6.9
  - @justeattakeaway/pie-lottie-player@0.2.4
  - @justeattakeaway/pie-notification@0.14.7
  - @justeattakeaway/pie-icon-button@2.0.2
  - @justeattakeaway/pie-radio-group@0.9.8
  - @justeattakeaway/pie-breadcrumb@0.6.2
  - @justeattakeaway/pie-form-label@0.16.4
  - @justeattakeaway/pie-text-input@0.28.7
  - @justeattakeaway/pie-thumbnail@0.8.4
  - @justeattakeaway/pie-checkbox@0.16.7
  - @justeattakeaway/pie-textarea@0.16.7
  - @justeattakeaway/pie-divider@1.4.5
  - @justeattakeaway/pie-spinner@1.2.4
  - @justeattakeaway/pie-button@1.6.5
  - @justeattakeaway/pie-select@0.6.7
  - @justeattakeaway/pie-switch@2.0.3
  - @justeattakeaway/pie-modal@1.7.8
  - @justeattakeaway/pie-radio@0.11.4
  - @justeattakeaway/pie-toast@0.9.7
  - @justeattakeaway/pie-card@0.25.5
  - @justeattakeaway/pie-chip@0.12.7
  - @justeattakeaway/pie-link@1.2.6
  - @justeattakeaway/pie-tag@0.17.4

## 0.6.44

### Patch Changes

- Updated dependencies [[`44bdcbf`](https://github.com/justeattakeaway/pie/commit/44bdcbf0d4b70b82ad6df0f82417f18eae7e45e7), [`1b60673`](https://github.com/justeattakeaway/pie/commit/1b606730bc23c35251d8878c891ad2eb63e75d7b), [`44bdcbf`](https://github.com/justeattakeaway/pie/commit/44bdcbf0d4b70b82ad6df0f82417f18eae7e45e7)]:
  - @justeattakeaway/pie-radio-group@0.9.7
  - @justeattakeaway/pie-switch@2.0.2
  - @justeattakeaway/pie-cookie-banner@1.6.8

## 0.6.43

### Patch Changes

- Updated dependencies [[`2449d26`](https://github.com/justeattakeaway/pie/commit/2449d26e61628c9cff5f86c53c8a65d989623638), [`608bd67`](https://github.com/justeattakeaway/pie/commit/608bd672f9b85d3f3dc4ff5b332a2bd0ba341e4d), [`2449d26`](https://github.com/justeattakeaway/pie/commit/2449d26e61628c9cff5f86c53c8a65d989623638), [`2e029b9`](https://github.com/justeattakeaway/pie/commit/2e029b914df0989bea6e0bbceb08c0271024f85d)]:
  - @justeattakeaway/pie-link@1.2.5
  - @justeattakeaway/pie-divider@1.4.4
  - @justeattakeaway/pie-breadcrumb@0.6.1
  - @justeattakeaway/pie-cookie-banner@1.6.7
  - @justeattakeaway/pie-assistive-text@0.10.6
  - @justeattakeaway/pie-chip@0.12.6
  - @justeattakeaway/pie-icon-button@2.0.1
  - @justeattakeaway/pie-modal@1.7.7
  - @justeattakeaway/pie-notification@0.14.6
  - @justeattakeaway/pie-switch@2.0.1
  - @justeattakeaway/pie-text-input@0.28.6
  - @justeattakeaway/pie-toast@0.9.6
  - @justeattakeaway/pie-checkbox@0.16.6
  - @justeattakeaway/pie-checkbox-group@0.9.6
  - @justeattakeaway/pie-radio-group@0.9.6
  - @justeattakeaway/pie-select@0.6.6
  - @justeattakeaway/pie-textarea@0.16.6
  - @justeattakeaway/pie-toast-provider@0.5.6

## 0.6.42

### Patch Changes

- Updated dependencies [[`c8df2cd`](https://github.com/justeattakeaway/pie/commit/c8df2cdcd5a19296321b008d9a1284176d6c8855), [`c8df2cd`](https://github.com/justeattakeaway/pie/commit/c8df2cdcd5a19296321b008d9a1284176d6c8855), [`c8df2cd`](https://github.com/justeattakeaway/pie/commit/c8df2cdcd5a19296321b008d9a1284176d6c8855), [`c8df2cd`](https://github.com/justeattakeaway/pie/commit/c8df2cdcd5a19296321b008d9a1284176d6c8855), [`882325f`](https://github.com/justeattakeaway/pie/commit/882325fc0347d65c61137b3f1676d1ea33fe2661), [`c8df2cd`](https://github.com/justeattakeaway/pie/commit/c8df2cdcd5a19296321b008d9a1284176d6c8855), [`c8df2cd`](https://github.com/justeattakeaway/pie/commit/c8df2cdcd5a19296321b008d9a1284176d6c8855)]:
  - @justeattakeaway/pie-switch@2.0.0
  - @justeattakeaway/pie-icon-button@2.0.0
  - @justeattakeaway/pie-assistive-text@0.10.5
  - @justeattakeaway/pie-breadcrumb@0.6.0
  - @justeattakeaway/pie-button@1.6.4
  - @justeattakeaway/pie-card@0.25.4
  - @justeattakeaway/pie-checkbox@0.16.5
  - @justeattakeaway/pie-checkbox-group@0.9.5
  - @justeattakeaway/pie-chip@0.12.5
  - @justeattakeaway/pie-divider@1.4.3
  - @justeattakeaway/pie-form-label@0.16.3
  - @justeattakeaway/pie-link@1.2.4
  - @justeattakeaway/pie-list@0.0.3
  - @justeattakeaway/pie-lottie-player@0.2.3
  - @justeattakeaway/pie-notification@0.14.5
  - @justeattakeaway/pie-radio@0.11.3
  - @justeattakeaway/pie-radio-group@0.9.5
  - @justeattakeaway/pie-select@0.6.5
  - @justeattakeaway/pie-spinner@1.2.3
  - @justeattakeaway/pie-tag@0.17.3
  - @justeattakeaway/pie-text-input@0.28.5
  - @justeattakeaway/pie-textarea@0.16.5
  - @justeattakeaway/pie-thumbnail@0.8.3
  - @justeattakeaway/pie-cookie-banner@1.6.6
  - @justeattakeaway/pie-modal@1.7.6
  - @justeattakeaway/pie-toast@0.9.5
  - @justeattakeaway/pie-toast-provider@0.5.5

## 0.6.41

### Patch Changes

- Updated dependencies [[`80d36c5`](https://github.com/justeattakeaway/pie/commit/80d36c5877ba3dc5eceda05e7b2c6d72729cdc4f), [`80d36c5`](https://github.com/justeattakeaway/pie/commit/80d36c5877ba3dc5eceda05e7b2c6d72729cdc4f), [`ab8d2e0`](https://github.com/justeattakeaway/pie/commit/ab8d2e08305131ec6f8dfe9c4a1228dd91703254)]:
  - @justeattakeaway/pie-toast-provider@0.5.4
  - @justeattakeaway/pie-text-input@0.28.4
  - @justeattakeaway/pie-thumbnail@0.8.2
  - @justeattakeaway/pie-textarea@0.16.4
  - @justeattakeaway/pie-toast@0.9.4
  - @justeattakeaway/pie-form-label@0.16.2
  - @justeattakeaway/pie-divider@1.4.2
  - @justeattakeaway/pie-card@0.25.3
  - @justeattakeaway/pie-tag@0.17.2
  - @justeattakeaway/pie-radio-group@0.9.4
  - @justeattakeaway/pie-select@0.6.4
  - @justeattakeaway/pie-switch@1.4.3
  - @justeattakeaway/pie-spinner@1.2.2
  - @justeattakeaway/pie-modal@1.7.5
  - @justeattakeaway/pie-assistive-text@0.10.4
  - @justeattakeaway/pie-chip@0.12.4
  - @justeattakeaway/pie-icon-button@1.5.3
  - @justeattakeaway/pie-notification@0.14.4
  - @justeattakeaway/pie-cookie-banner@1.6.5
  - @justeattakeaway/pie-button@1.6.3
  - @justeattakeaway/pie-checkbox@0.16.4
  - @justeattakeaway/pie-checkbox-group@0.9.4

## 0.6.40

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-assistive-text@0.10.3
  - @justeattakeaway/pie-chip@0.12.3
  - @justeattakeaway/pie-icon-button@1.5.2
  - @justeattakeaway/pie-modal@1.7.4
  - @justeattakeaway/pie-notification@0.14.3
  - @justeattakeaway/pie-switch@1.4.2
  - @justeattakeaway/pie-text-input@0.28.3
  - @justeattakeaway/pie-toast@0.9.3
  - @justeattakeaway/pie-checkbox@0.16.3
  - @justeattakeaway/pie-checkbox-group@0.9.3
  - @justeattakeaway/pie-radio-group@0.9.3
  - @justeattakeaway/pie-select@0.6.3
  - @justeattakeaway/pie-textarea@0.16.3
  - @justeattakeaway/pie-cookie-banner@1.6.4
  - @justeattakeaway/pie-toast-provider@0.5.3

## 0.6.39

### Patch Changes

- Updated dependencies [[`0b8785e`](https://github.com/justeattakeaway/pie/commit/0b8785ea18785198ae02ebd33b47c92e803763d1)]:
  - @justeattakeaway/pie-breadcrumb@0.5.0

## 0.6.38

### Patch Changes

- Updated dependencies [[`bd6505d`](https://github.com/justeattakeaway/pie/commit/bd6505d0542de8f5aa19d8f1b3da6b1e63761aae)]:
  - @justeattakeaway/pie-link@1.2.3
  - @justeattakeaway/pie-modal@1.7.3
  - @justeattakeaway/pie-notification@0.14.2
  - @justeattakeaway/pie-lottie-player@0.2.2
  - @justeattakeaway/pie-radio@0.11.2
  - @justeattakeaway/pie-cookie-banner@1.6.3

## 0.6.37

### Patch Changes

- Updated dependencies [[`978d2df`](https://github.com/justeattakeaway/pie/commit/978d2df07bdab122c0ecaed0f73b8a20de9ffdc4)]:
  - @justeattakeaway/pie-checkbox-group@0.9.2
  - @justeattakeaway/pie-cookie-banner@1.6.2
  - @justeattakeaway/pie-icon-button@1.5.1
  - @justeattakeaway/pie-form-label@0.16.1
  - @justeattakeaway/pie-divider@1.4.1
  - @justeattakeaway/pie-modal@1.7.2
  - @justeattakeaway/pie-notification@0.14.1
  - @justeattakeaway/pie-toast@0.9.2
  - @justeattakeaway/pie-assistive-text@0.10.2
  - @justeattakeaway/pie-breadcrumb@0.4.1
  - @justeattakeaway/pie-button@1.6.2
  - @justeattakeaway/pie-card@0.25.2
  - @justeattakeaway/pie-checkbox@0.16.2
  - @justeattakeaway/pie-chip@0.12.2
  - @justeattakeaway/pie-link@1.2.2
  - @justeattakeaway/pie-list@0.0.2
  - @justeattakeaway/pie-lottie-player@0.2.1
  - @justeattakeaway/pie-radio@0.11.1
  - @justeattakeaway/pie-radio-group@0.9.2
  - @justeattakeaway/pie-select@0.6.2
  - @justeattakeaway/pie-spinner@1.2.1
  - @justeattakeaway/pie-switch@1.4.1
  - @justeattakeaway/pie-tag@0.17.1
  - @justeattakeaway/pie-text-input@0.28.2
  - @justeattakeaway/pie-textarea@0.16.2
  - @justeattakeaway/pie-thumbnail@0.8.1
  - @justeattakeaway/pie-toast-provider@0.5.2

## 0.6.36

### Patch Changes

- Updated dependencies [[`0d3dfc0`](https://github.com/justeattakeaway/pie/commit/0d3dfc0f19ca502433e2f15ad5a6e03cdf77c1a3), [`551a73a`](https://github.com/justeattakeaway/pie/commit/551a73a2aa69ff4d0fc3daa8b48fda3d240b0d3a), [`551a73a`](https://github.com/justeattakeaway/pie/commit/551a73a2aa69ff4d0fc3daa8b48fda3d240b0d3a)]:
  - @justeattakeaway/pie-assistive-text@0.10.1
  - @justeattakeaway/pie-checkbox-group@0.9.1
  - @justeattakeaway/pie-checkbox@0.16.1
  - @justeattakeaway/pie-button@1.6.1
  - @justeattakeaway/pie-card@0.25.1
  - @justeattakeaway/pie-chip@0.12.1
  - @justeattakeaway/pie-link@1.2.1
  - @justeattakeaway/pie-breadcrumb@0.4.0
  - @justeattakeaway/pie-radio-group@0.9.1
  - @justeattakeaway/pie-select@0.6.1
  - @justeattakeaway/pie-text-input@0.28.1
  - @justeattakeaway/pie-textarea@0.16.1
  - @justeattakeaway/pie-cookie-banner@1.6.1
  - @justeattakeaway/pie-modal@1.7.1
  - @justeattakeaway/pie-toast@0.9.1
  - @justeattakeaway/pie-toast-provider@0.5.1

## 0.6.35

### Patch Changes

- Updated dependencies [[`07b8fca`](https://github.com/justeattakeaway/pie/commit/07b8fca26662f794e8e5f6137b1ee7c7f755f6b0), [`6fcf0b2`](https://github.com/justeattakeaway/pie/commit/6fcf0b21cedfd48c21f5f743bc7537dcec63d82c), [`07b8fca`](https://github.com/justeattakeaway/pie/commit/07b8fca26662f794e8e5f6137b1ee7c7f755f6b0)]:
  - @justeattakeaway/pie-assistive-text@0.10.0
  - @justeattakeaway/pie-checkbox-group@0.9.0
  - @justeattakeaway/pie-toast-provider@0.5.0
  - @justeattakeaway/pie-cookie-banner@1.6.0
  - @justeattakeaway/pie-lottie-player@0.2.0
  - @justeattakeaway/pie-notification@0.14.0
  - @justeattakeaway/pie-icon-button@1.5.0
  - @justeattakeaway/pie-radio-group@0.9.0
  - @justeattakeaway/pie-form-label@0.16.0
  - @justeattakeaway/pie-text-input@0.28.0
  - @justeattakeaway/pie-thumbnail@0.8.0
  - @justeattakeaway/pie-checkbox@0.16.0
  - @justeattakeaway/pie-textarea@0.16.0
  - @justeattakeaway/pie-divider@1.4.0
  - @justeattakeaway/pie-spinner@1.2.0
  - @justeattakeaway/pie-button@1.6.0
  - @justeattakeaway/pie-select@0.6.0
  - @justeattakeaway/pie-switch@1.4.0
  - @justeattakeaway/pie-modal@1.7.0
  - @justeattakeaway/pie-radio@0.11.0
  - @justeattakeaway/pie-toast@0.9.0
  - @justeattakeaway/pie-card@0.25.0
  - @justeattakeaway/pie-chip@0.12.0
  - @justeattakeaway/pie-link@1.2.0
  - @justeattakeaway/pie-tag@0.17.0
  - @justeattakeaway/pie-breadcrumb@0.3.1
  - @justeattakeaway/pie-list@0.0.1

## 0.6.34

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-assistive-text@0.9.4
  - @justeattakeaway/pie-chip@0.11.4
  - @justeattakeaway/pie-icon-button@1.4.4
  - @justeattakeaway/pie-modal@1.6.2
  - @justeattakeaway/pie-notification@0.13.4
  - @justeattakeaway/pie-switch@1.3.7
  - @justeattakeaway/pie-text-input@0.27.6
  - @justeattakeaway/pie-toast@0.8.4
  - @justeattakeaway/pie-checkbox@0.15.6
  - @justeattakeaway/pie-checkbox-group@0.8.5
  - @justeattakeaway/pie-radio-group@0.8.6
  - @justeattakeaway/pie-select@0.5.2
  - @justeattakeaway/pie-textarea@0.15.6
  - @justeattakeaway/pie-cookie-banner@1.5.8
  - @justeattakeaway/pie-toast-provider@0.4.2

## 0.6.33

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-assistive-text@0.9.3
  - @justeattakeaway/pie-chip@0.11.3
  - @justeattakeaway/pie-icon-button@1.4.3
  - @justeattakeaway/pie-modal@1.6.1
  - @justeattakeaway/pie-notification@0.13.3
  - @justeattakeaway/pie-switch@1.3.6
  - @justeattakeaway/pie-text-input@0.27.5
  - @justeattakeaway/pie-toast@0.8.3
  - @justeattakeaway/pie-checkbox@0.15.5
  - @justeattakeaway/pie-checkbox-group@0.8.4
  - @justeattakeaway/pie-radio-group@0.8.5
  - @justeattakeaway/pie-select@0.5.1
  - @justeattakeaway/pie-textarea@0.15.5
  - @justeattakeaway/pie-cookie-banner@1.5.7
  - @justeattakeaway/pie-toast-provider@0.4.1

## 0.6.32

### Patch Changes

- Updated dependencies [[`59ca7b6`](https://github.com/justeattakeaway/pie/commit/59ca7b6fd732e1857bba3476a69c07e6472712b5), [`ffb2ca3`](https://github.com/justeattakeaway/pie/commit/ffb2ca3a7381cb7971a3ad391623af1ae23e278a)]:
  - @justeattakeaway/pie-breadcrumb@0.3.0
  - @justeattakeaway/pie-switch@1.3.5
  - @justeattakeaway/pie-cookie-banner@1.5.6

## 0.6.31

### Patch Changes

- Updated dependencies [[`c5ade73`](https://github.com/justeattakeaway/pie/commit/c5ade73c71e8daabeb529ecceb39dae455e507d2), [`3cb641e`](https://github.com/justeattakeaway/pie/commit/3cb641ee52af1076d6ce64767802a23509cdaf62)]:
  - @justeattakeaway/pie-select@0.5.0
  - @justeattakeaway/pie-toast-provider@0.4.0

## 0.6.30

### Patch Changes

- Updated dependencies [[`b0e1b70`](https://github.com/justeattakeaway/pie/commit/b0e1b70de67665e5866de2250e4246609dfcb032), [`343e483`](https://github.com/justeattakeaway/pie/commit/343e4831eee1225dbd0ba2bc79e50da339e96cae)]:
  - @justeattakeaway/pie-radio-group@0.8.4
  - @justeattakeaway/pie-text-input@0.27.4
  - @justeattakeaway/pie-checkbox@0.15.4
  - @justeattakeaway/pie-textarea@0.15.4
  - @justeattakeaway/pie-select@0.4.4
  - @justeattakeaway/pie-switch@1.3.4
  - @justeattakeaway/pie-radio@0.10.3
  - @justeattakeaway/pie-cookie-banner@1.5.5

## 0.6.29

### Patch Changes

- Updated dependencies [[`57b5aea`](https://github.com/justeattakeaway/pie/commit/57b5aea9e926dc97287d0502b4f6cd0d668c8ccc), [`311fa23`](https://github.com/justeattakeaway/pie/commit/311fa2367a16ae300fa572352e91d5e9d0eae914), [`4ad9e3d`](https://github.com/justeattakeaway/pie/commit/4ad9e3d19e44606a39ae765828ac825946a4428c)]:
  - @justeattakeaway/pie-breadcrumb@0.2.0
  - @justeattakeaway/pie-checkbox-group@0.8.3
  - @justeattakeaway/pie-radio-group@0.8.3
  - @justeattakeaway/pie-text-input@0.27.3
  - @justeattakeaway/pie-checkbox@0.15.3
  - @justeattakeaway/pie-textarea@0.15.3
  - @justeattakeaway/pie-select@0.4.3
  - @justeattakeaway/pie-switch@1.3.3
  - @justeattakeaway/pie-radio@0.10.2
  - @justeattakeaway/pie-cookie-banner@1.5.4

## 0.6.28

### Patch Changes

- Updated dependencies [[`a70523e`](https://github.com/justeattakeaway/pie/commit/a70523eecf62adde827093bb53d4104f84513d29)]:
  - @justeattakeaway/pie-modal@1.6.0
  - @justeattakeaway/pie-cookie-banner@1.5.3

## 0.6.27

### Patch Changes

- Updated dependencies [[`acb3832`](https://github.com/justeattakeaway/pie/commit/acb383245c139b58926cb79917eac435917d72cf)]:
  - @justeattakeaway/pie-textarea@0.15.2
  - @justeattakeaway/pie-assistive-text@0.9.2
  - @justeattakeaway/pie-checkbox@0.15.2
  - @justeattakeaway/pie-checkbox-group@0.8.2
  - @justeattakeaway/pie-chip@0.11.2
  - @justeattakeaway/pie-cookie-banner@1.5.2
  - @justeattakeaway/pie-icon-button@1.4.2
  - @justeattakeaway/pie-modal@1.5.2
  - @justeattakeaway/pie-notification@0.13.2
  - @justeattakeaway/pie-radio-group@0.8.2
  - @justeattakeaway/pie-select@0.4.2
  - @justeattakeaway/pie-switch@1.3.2
  - @justeattakeaway/pie-text-input@0.27.2
  - @justeattakeaway/pie-toast@0.8.2
  - @justeattakeaway/pie-toast-provider@0.3.2

## 0.6.26

### Patch Changes

- Updated dependencies [[`edb0490`](https://github.com/justeattakeaway/pie/commit/edb049031b49a1d8a752c93db4cb164aa90eed3e)]:
  - @justeattakeaway/pie-assistive-text@0.9.1
  - @justeattakeaway/pie-checkbox-group@0.8.1
  - @justeattakeaway/pie-toast-provider@0.3.1
  - @justeattakeaway/pie-cookie-banner@1.5.1
  - @justeattakeaway/pie-lottie-player@0.1.1
  - @justeattakeaway/pie-notification@0.13.1
  - @justeattakeaway/pie-icon-button@1.4.1
  - @justeattakeaway/pie-radio-group@0.8.1
  - @justeattakeaway/pie-breadcrumb@0.1.1
  - @justeattakeaway/pie-form-label@0.15.1
  - @justeattakeaway/pie-text-input@0.27.1
  - @justeattakeaway/pie-thumbnail@0.7.1
  - @justeattakeaway/pie-checkbox@0.15.1
  - @justeattakeaway/pie-textarea@0.15.1
  - @justeattakeaway/pie-divider@1.3.1
  - @justeattakeaway/pie-spinner@1.1.1
  - @justeattakeaway/pie-button@1.5.1
  - @justeattakeaway/pie-select@0.4.1
  - @justeattakeaway/pie-switch@1.3.1
  - @justeattakeaway/pie-modal@1.5.1
  - @justeattakeaway/pie-radio@0.10.1
  - @justeattakeaway/pie-toast@0.8.1
  - @justeattakeaway/pie-card@0.24.1
  - @justeattakeaway/pie-chip@0.11.1
  - @justeattakeaway/pie-link@1.1.1
  - @justeattakeaway/pie-tag@0.16.1

## 0.6.25

### Patch Changes

- Updated dependencies [[`87e902f`](https://github.com/justeattakeaway/pie/commit/87e902f4995af214770200e430eaec2bad7d21b3)]:
  - @justeattakeaway/pie-assistive-text@0.9.0
  - @justeattakeaway/pie-checkbox-group@0.8.0
  - @justeattakeaway/pie-toast-provider@0.3.0
  - @justeattakeaway/pie-cookie-banner@1.5.0
  - @justeattakeaway/pie-lottie-player@0.1.0
  - @justeattakeaway/pie-notification@0.13.0
  - @justeattakeaway/pie-icon-button@1.4.0
  - @justeattakeaway/pie-radio-group@0.8.0
  - @justeattakeaway/pie-breadcrumb@0.1.0
  - @justeattakeaway/pie-form-label@0.15.0
  - @justeattakeaway/pie-text-input@0.27.0
  - @justeattakeaway/pie-thumbnail@0.7.0
  - @justeattakeaway/pie-checkbox@0.15.0
  - @justeattakeaway/pie-textarea@0.15.0
  - @justeattakeaway/pie-divider@1.3.0
  - @justeattakeaway/pie-spinner@1.1.0
  - @justeattakeaway/pie-button@1.5.0
  - @justeattakeaway/pie-select@0.4.0
  - @justeattakeaway/pie-switch@1.3.0
  - @justeattakeaway/pie-modal@1.5.0
  - @justeattakeaway/pie-radio@0.10.0
  - @justeattakeaway/pie-toast@0.8.0
  - @justeattakeaway/pie-card@0.24.0
  - @justeattakeaway/pie-chip@0.11.0
  - @justeattakeaway/pie-link@1.1.0
  - @justeattakeaway/pie-tag@0.16.0

## 0.6.24

### Patch Changes

- [Added] - pie-breadcrumb component basic markup ([#2257](https://github.com/justeattakeaway/pie/pull/2257)) by [@thejfreitas](https://github.com/thejfreitas)

- Updated dependencies [[`7cc33e0`](https://github.com/justeattakeaway/pie/commit/7cc33e0a1b50eb8225bd80b52160996f5db573ed), [`6b4307b`](https://github.com/justeattakeaway/pie/commit/6b4307b392d400ecdc07f6b7445bda543650f26f)]:
  - @justeattakeaway/pie-select@0.3.0
  - @justeattakeaway/pie-breadcrumb@0.0.1

## 0.6.23

### Patch Changes

- Updated dependencies [[`2efac2e`](https://github.com/justeattakeaway/pie/commit/2efac2e8a7822998ffded9eba35cfb162812e483)]:
  - @justeattakeaway/pie-select@0.2.0

## 0.6.22

### Patch Changes

- Updated dependencies [[`76053d7`](https://github.com/justeattakeaway/pie/commit/76053d76eee9cd0cfa026f5d128c55d7a57999a0)]:
  - @justeattakeaway/pie-cookie-banner@1.4.1

## 0.6.21

### Patch Changes

- Updated dependencies [[`4ec1e6b`](https://github.com/justeattakeaway/pie/commit/4ec1e6b06f3f68ce23a31d17b5ac313894dbe64b), [`b7ea0a0`](https://github.com/justeattakeaway/pie/commit/b7ea0a040ebc98b46bb71a229b321029a315b666)]:
  - @justeattakeaway/pie-cookie-banner@1.4.0
  - @justeattakeaway/pie-select@0.1.0

## 0.6.20

### Patch Changes

- Updated dependencies [[`19d12f0`](https://github.com/justeattakeaway/pie/commit/19d12f091474aa1c1d73a4fa6f877f78497dc536)]:
  - @justeattakeaway/pie-checkbox@0.14.3
  - @justeattakeaway/pie-radio@0.9.1

## 0.6.19

### Patch Changes

- Updated dependencies [[`61fd885`](https://github.com/justeattakeaway/pie/commit/61fd8853fc34a8169c6439bd639a110c1c84413f)]:
  - @justeattakeaway/pie-cookie-banner@1.3.0

## 0.6.18

### Patch Changes

- Updated dependencies [[`0652c2a`](https://github.com/justeattakeaway/pie/commit/0652c2aea35015e047141d9249b869a76640cc1b)]:
  - @justeattakeaway/pie-cookie-banner@1.2.14

## 0.6.17

### Patch Changes

- Updated dependencies [[`2774a61`](https://github.com/justeattakeaway/pie/commit/2774a61a8809ae356722602dd0295a968dc1f8c0), [`6b6e7b3`](https://github.com/justeattakeaway/pie/commit/6b6e7b3a70036323aefbec874c8f904fc04ed8d4)]:
  - @justeattakeaway/pie-tag@0.15.0
  - @justeattakeaway/pie-cookie-banner@1.2.13

## 0.6.16

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-assistive-text@0.8.5
  - @justeattakeaway/pie-chip@0.10.2
  - @justeattakeaway/pie-icon-button@1.3.2
  - @justeattakeaway/pie-modal@1.4.3
  - @justeattakeaway/pie-notification@0.12.15
  - @justeattakeaway/pie-switch@1.2.2
  - @justeattakeaway/pie-text-input@0.26.2
  - @justeattakeaway/pie-toast@0.7.8
  - @justeattakeaway/pie-checkbox@0.14.2
  - @justeattakeaway/pie-checkbox-group@0.7.12
  - @justeattakeaway/pie-radio-group@0.7.3
  - @justeattakeaway/pie-textarea@0.14.1
  - @justeattakeaway/pie-cookie-banner@1.2.12
  - @justeattakeaway/pie-toast-provider@0.2.8

## 0.6.15

### Patch Changes

- Updated dependencies [[`f87b488`](https://github.com/justeattakeaway/pie/commit/f87b4884467373f2475abefef3d8f6067c35f03e)]:
  - @justeattakeaway/pie-button@1.4.0
  - @justeattakeaway/pie-cookie-banner@1.2.11
  - @justeattakeaway/pie-modal@1.4.2
  - @justeattakeaway/pie-toast@0.7.7
  - @justeattakeaway/pie-toast-provider@0.2.7

## 0.6.14

### Patch Changes

- [Added] - repository and homepage references to packages ([#2246](https://github.com/justeattakeaway/pie/pull/2246)) by [@ashleynolan](https://github.com/ashleynolan)

- Updated dependencies [[`46ebcee`](https://github.com/justeattakeaway/pie/commit/46ebceec9e0a16f9b4663daa72091abf687e839f)]:
  - @justeattakeaway/pie-checkbox-group@0.7.11
  - @justeattakeaway/pie-toast-provider@0.2.6
  - @justeattakeaway/pie-cookie-banner@1.2.10
  - @justeattakeaway/pie-notification@0.12.14
  - @justeattakeaway/pie-icon-button@1.3.1
  - @justeattakeaway/pie-form-label@0.14.5
  - @justeattakeaway/pie-text-input@0.26.1
  - @justeattakeaway/pie-thumbnail@0.6.3
  - @justeattakeaway/pie-checkbox@0.14.1
  - @justeattakeaway/pie-divider@1.2.1
  - @justeattakeaway/pie-spinner@1.0.1
  - @justeattakeaway/pie-button@1.3.1
  - @justeattakeaway/pie-switch@1.2.1
  - @justeattakeaway/pie-modal@1.4.1
  - @justeattakeaway/pie-toast@0.7.6
  - @justeattakeaway/pie-card@0.23.1
  - @justeattakeaway/pie-chip@0.10.1
  - @justeattakeaway/pie-link@1.0.1
  - @justeattakeaway/pie-tag@0.14.1

## 0.6.13

### Patch Changes

- Updated dependencies [[`270c19d`](https://github.com/justeattakeaway/pie/commit/270c19d9ac091b74d57a9cb95278c7a57814f1f5), [`270c19d`](https://github.com/justeattakeaway/pie/commit/270c19d9ac091b74d57a9cb95278c7a57814f1f5), [`2644f9e`](https://github.com/justeattakeaway/pie/commit/2644f9eb82ffd12894a6efee060bc22588d42417)]:
  - @justeattakeaway/pie-icon-button@1.3.0
  - @justeattakeaway/pie-text-input@0.26.0
  - @justeattakeaway/pie-checkbox@0.14.0
  - @justeattakeaway/pie-textarea@0.14.0
  - @justeattakeaway/pie-button@1.3.0
  - @justeattakeaway/pie-switch@1.2.0
  - @justeattakeaway/pie-radio@0.9.0
  - @justeattakeaway/pie-card@0.23.0
  - @justeattakeaway/pie-chip@0.10.0
  - @justeattakeaway/pie-tag@0.14.0
  - @justeattakeaway/pie-modal@1.4.0
  - @justeattakeaway/pie-cookie-banner@1.2.9
  - @justeattakeaway/pie-notification@0.12.13
  - @justeattakeaway/pie-toast@0.7.5
  - @justeattakeaway/pie-toast-provider@0.2.5

## 0.6.12

### Patch Changes

- Updated dependencies [[`3c85d23`](https://github.com/justeattakeaway/pie/commit/3c85d2330c6ab9bd346fe0b865323b6c3e2d7d68)]:
  - @justeattakeaway/pie-thumbnail@0.6.2
  - @justeattakeaway/pie-assistive-text@0.8.4
  - @justeattakeaway/pie-chip@0.9.7
  - @justeattakeaway/pie-icon-button@1.2.2
  - @justeattakeaway/pie-modal@1.3.2
  - @justeattakeaway/pie-notification@0.12.12
  - @justeattakeaway/pie-switch@1.1.2
  - @justeattakeaway/pie-text-input@0.25.3
  - @justeattakeaway/pie-toast@0.7.4
  - @justeattakeaway/pie-checkbox@0.13.10
  - @justeattakeaway/pie-checkbox-group@0.7.10
  - @justeattakeaway/pie-radio-group@0.7.2
  - @justeattakeaway/pie-textarea@0.13.4
  - @justeattakeaway/pie-cookie-banner@1.2.8
  - @justeattakeaway/pie-toast-provider@0.2.4

## 0.6.11

### Patch Changes

- Updated dependencies [[`7543ead`](https://github.com/justeattakeaway/pie/commit/7543ead23c09331f0ae14905c970c6101101ad76), [`bd9bc87`](https://github.com/justeattakeaway/pie/commit/bd9bc873a8c9b179c7e761be4a86b13a8ef389aa)]:
  - @justeattakeaway/pie-text-input@0.25.2
  - @justeattakeaway/pie-checkbox@0.13.9
  - @justeattakeaway/pie-textarea@0.13.3
  - @justeattakeaway/pie-radio@0.8.1
  - @justeattakeaway/pie-select@0.0.1
  - @justeattakeaway/pie-modal@1.3.1
  - @justeattakeaway/pie-checkbox-group@0.7.9
  - @justeattakeaway/pie-radio-group@0.7.1
  - @justeattakeaway/pie-assistive-text@0.8.3
  - @justeattakeaway/pie-chip@0.9.6
  - @justeattakeaway/pie-icon-button@1.2.1
  - @justeattakeaway/pie-notification@0.12.11
  - @justeattakeaway/pie-switch@1.1.1
  - @justeattakeaway/pie-toast@0.7.3
  - @justeattakeaway/pie-cookie-banner@1.2.7
  - @justeattakeaway/pie-toast-provider@0.2.3

## 0.6.10

### Patch Changes

- Updated dependencies [[`00262a7`](https://github.com/justeattakeaway/pie/commit/00262a78b856ea568934b2a739e3f255e9df45b4)]:
  - @justeattakeaway/pie-thumbnail@0.6.1

## 0.6.9

### Patch Changes

- Updated dependencies [[`df8ddf7`](https://github.com/justeattakeaway/pie/commit/df8ddf76dc0c2016f168e30d563cf70af0eedbbd)]:
  - @justeattakeaway/pie-thumbnail@0.6.0

## 0.6.8

### Patch Changes

- Updated dependencies [[`903664e`](https://github.com/justeattakeaway/pie/commit/903664ee5e4db410a6a2db76af899df5df3dfdf5)]:
  - @justeattakeaway/pie-notification@0.12.10

## 0.6.7

### Patch Changes

- Updated dependencies [[`4cf5835`](https://github.com/justeattakeaway/pie/commit/4cf5835f9dd77f1e931fa14cb6818fbb7674c41d), [`1adeb2e`](https://github.com/justeattakeaway/pie/commit/1adeb2ee29fc327b057d24d829f90a123efb5d54)]:
  - @justeattakeaway/pie-button@1.2.0
  - @justeattakeaway/pie-divider@1.2.0
  - @justeattakeaway/pie-icon-button@1.2.0
  - @justeattakeaway/pie-modal@1.3.0
  - @justeattakeaway/pie-switch@1.1.0
  - @justeattakeaway/pie-tag@0.13.0
  - @justeattakeaway/pie-thumbnail@0.5.0
  - @justeattakeaway/pie-cookie-banner@1.2.6
  - @justeattakeaway/pie-toast@0.7.2
  - @justeattakeaway/pie-notification@0.12.9
  - @justeattakeaway/pie-toast-provider@0.2.2

## 0.6.6

### Patch Changes

- Updated dependencies [[`601b98c`](https://github.com/justeattakeaway/pie/commit/601b98cfe18f08a1a6a8c630598b1305760f46a3), [`e631ea7`](https://github.com/justeattakeaway/pie/commit/e631ea7aed6ac221130bd014baea888286c499db), [`18c17c6`](https://github.com/justeattakeaway/pie/commit/18c17c63f28dac91d0dcb15f21ad1e2ded96dd4b), [`f4b445c`](https://github.com/justeattakeaway/pie/commit/f4b445c749574aabfbc2e8e1dbe762762ebff613)]:
  - @justeattakeaway/pie-radio@0.8.0
  - @justeattakeaway/pie-modal@1.2.0
  - @justeattakeaway/pie-thumbnail@0.4.0
  - @justeattakeaway/pie-radio-group@0.7.0
  - @justeattakeaway/pie-cookie-banner@1.2.5
  - @justeattakeaway/pie-assistive-text@0.8.2
  - @justeattakeaway/pie-chip@0.9.5
  - @justeattakeaway/pie-icon-button@1.1.1
  - @justeattakeaway/pie-notification@0.12.8
  - @justeattakeaway/pie-switch@1.0.2
  - @justeattakeaway/pie-text-input@0.25.1
  - @justeattakeaway/pie-toast@0.7.1
  - @justeattakeaway/pie-checkbox@0.13.8
  - @justeattakeaway/pie-checkbox-group@0.7.8
  - @justeattakeaway/pie-textarea@0.13.2
  - @justeattakeaway/pie-toast-provider@0.2.1

## 0.6.5

### Patch Changes

- Updated dependencies [[`25bc42c`](https://github.com/justeattakeaway/pie/commit/25bc42cc7db7d07b6b1675723a233fb7a0493e00), [`26661d9`](https://github.com/justeattakeaway/pie/commit/26661d915191b8b0baf7a985ddac5454f354be23), [`1784ddb`](https://github.com/justeattakeaway/pie/commit/1784ddb98bac14340559bbc7c1714e2e39fe37c7)]:
  - @justeattakeaway/pie-thumbnail@0.3.0

## 0.6.4

### Patch Changes

- Updated dependencies [[`4303fef`](https://github.com/justeattakeaway/pie/commit/4303fef22a391101d542e7d08b322c20d160b289)]:
  - @justeattakeaway/pie-radio-group@0.6.0

## 0.6.3

### Patch Changes

- Updated dependencies [[`9d66d1c`](https://github.com/justeattakeaway/pie/commit/9d66d1cdd23d9f986da3e33c3dd9ad1ac63d4915), [`678283f`](https://github.com/justeattakeaway/pie/commit/678283fbdc0da22c9377e18c55fac2ef4deb66c2), [`210f849`](https://github.com/justeattakeaway/pie/commit/210f849531601f29d4d27f27ce4cbd671d041e86)]:
  - @justeattakeaway/pie-modal@1.1.1
  - @justeattakeaway/pie-radio-group@0.5.0
  - @justeattakeaway/pie-radio@0.7.0
  - @justeattakeaway/pie-cookie-banner@1.2.4

## 0.6.2

### Patch Changes

- Updated dependencies [[`e637001`](https://github.com/justeattakeaway/pie/commit/e637001f2a5adc4ef582941344d76bf1e5fcde77), [`d53513c`](https://github.com/justeattakeaway/pie/commit/d53513c263039ea2cca47e6381716e732c4e6906), [`e637001`](https://github.com/justeattakeaway/pie/commit/e637001f2a5adc4ef582941344d76bf1e5fcde77), [`d53513c`](https://github.com/justeattakeaway/pie/commit/d53513c263039ea2cca47e6381716e732c4e6906), [`7471690`](https://github.com/justeattakeaway/pie/commit/74716905d3ec748fc55ccaa51ac67adf1da44846)]:
  - @justeattakeaway/pie-card@0.22.0
  - @justeattakeaway/pie-text-input@0.25.0
  - @justeattakeaway/pie-modal@1.1.0
  - @justeattakeaway/pie-divider@1.1.0
  - @justeattakeaway/pie-thumbnail@0.2.0
  - @justeattakeaway/pie-cookie-banner@1.2.3

## 0.6.1

### Patch Changes

- Updated dependencies [[`6820b64`](https://github.com/justeattakeaway/pie/commit/6820b64a2cc4b10653829d3b87228fa1b1758c6d), [`c3fa7c9`](https://github.com/justeattakeaway/pie/commit/c3fa7c9e9ffcea22eff18b0b47a159fd4ee23b22)]:
  - @justeattakeaway/pie-toast-provider@0.2.0
  - @justeattakeaway/pie-toast@0.7.0

## 0.6.0

### Minor Changes

- [Added] - priority order for the toast provider ([#2098](https://github.com/justeattakeaway/pie/pull/2098)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- Updated dependencies [[`109dd8e`](https://github.com/justeattakeaway/pie/commit/109dd8ec7af3cf9bbacc0af1c7c18a17e62c8fa1)]:
  - @justeattakeaway/pie-toast-provider@0.1.0
  - @justeattakeaway/pie-toast@0.6.0

## 0.5.59

### Patch Changes

- Updated dependencies [[`c926464`](https://github.com/justeattakeaway/pie/commit/c926464254ff33fdd116435151194bc9e2ed581c), [`c926464`](https://github.com/justeattakeaway/pie/commit/c926464254ff33fdd116435151194bc9e2ed581c)]:
  - @justeattakeaway/pie-radio@0.6.0
  - @justeattakeaway/pie-radio-group@0.4.0

## 0.5.58

### Patch Changes

- Updated dependencies [[`55c347b`](https://github.com/justeattakeaway/pie/commit/55c347bdf0682ffdbe8244149a72029157862668)]:
  - @justeattakeaway/pie-thumbnail@0.1.0

## 0.5.57

### Patch Changes

- Updated dependencies [[`c7482cf`](https://github.com/justeattakeaway/pie/commit/c7482cf48f8dc169fba87b095c294b7247f95a72), [`5ca0be3`](https://github.com/justeattakeaway/pie/commit/5ca0be39dfa0d83f3a07f7d36739aca840f6c6a0)]:
  - @justeattakeaway/pie-icon-button@1.1.0
  - @justeattakeaway/pie-textarea@0.13.1
  - @justeattakeaway/pie-assistive-text@0.8.1
  - @justeattakeaway/pie-chip@0.9.4
  - @justeattakeaway/pie-modal@1.0.2
  - @justeattakeaway/pie-notification@0.12.7
  - @justeattakeaway/pie-switch@1.0.1
  - @justeattakeaway/pie-text-input@0.24.6
  - @justeattakeaway/pie-toast@0.5.2
  - @justeattakeaway/pie-cookie-banner@1.2.2
  - @justeattakeaway/pie-checkbox@0.13.7
  - @justeattakeaway/pie-checkbox-group@0.7.7
  - @justeattakeaway/pie-radio-group@0.3.1

## 0.5.56

### Patch Changes

- Updated dependencies [[`59743d9`](https://github.com/justeattakeaway/pie/commit/59743d9cdfca179d6322c6806402491fc1fe3788), [`59743d9`](https://github.com/justeattakeaway/pie/commit/59743d9cdfca179d6322c6806402491fc1fe3788)]:
  - @justeattakeaway/pie-button@1.1.0
  - @justeattakeaway/pie-cookie-banner@1.2.1
  - @justeattakeaway/pie-modal@1.0.1
  - @justeattakeaway/pie-toast@0.5.1

## 0.5.55

### Patch Changes

- Updated dependencies [[`fed802c`](https://github.com/justeattakeaway/pie/commit/fed802cfa90afc1bb6e20b91dc80aa655e07ea5c), [`9f666e6`](https://github.com/justeattakeaway/pie/commit/9f666e6660bd23fda54fddbfe00ee134f72959b5)]:
  - @justeattakeaway/pie-toast@0.5.0

## 0.5.54

### Patch Changes

- Updated dependencies [[`f903bc078`](https://github.com/justeattakeaway/pie/commit/f903bc0783149f5f59495075521d184fc08b0004)]:
  - @justeattakeaway/pie-cookie-banner@1.2.0

## 0.5.53

### Patch Changes

- Updated dependencies [[`2dd4d5378`](https://github.com/justeattakeaway/pie/commit/2dd4d53786ce0582f2436e4dd063b6adbb4485f0), [`d9284517b`](https://github.com/justeattakeaway/pie/commit/d9284517bab53ed0dbcb746829bf26d7fee4376e)]:
  - @justeattakeaway/pie-cookie-banner@1.1.0
  - @justeattakeaway/pie-toast@0.4.6

## 0.5.52

### Patch Changes

- Updated dependencies [[`b55f6837c`](https://github.com/justeattakeaway/pie/commit/b55f6837c9c51ac1011fb9a2d4864470c1018fac), [`64544570e`](https://github.com/justeattakeaway/pie/commit/64544570e992a58c1dc37935bd6b04a95fc51037)]:
  - @justeattakeaway/pie-toast@0.4.5
  - @justeattakeaway/pie-textarea@0.13.0

## 0.5.51

### Patch Changes

- Updated dependencies [[`9696d0088`](https://github.com/justeattakeaway/pie/commit/9696d00884a4705c5ea9f264a7ac5e280e7f6f22)]:
  - @justeattakeaway/pie-textarea@0.12.0

## 0.5.50

### Patch Changes

- Updated dependencies [[`f78d77ae1`](https://github.com/justeattakeaway/pie/commit/f78d77ae10c9856f801e48dcaed55f2e670a20b2), [`7df4bd2ff`](https://github.com/justeattakeaway/pie/commit/7df4bd2ffd332dcd8c01f1825beb22bd316ec13f), [`50ebed5e7`](https://github.com/justeattakeaway/pie/commit/50ebed5e71da97b44f1952e1b5b1e100a311cc5b)]:
  - @justeattakeaway/pie-tag@0.12.0
  - @justeattakeaway/pie-icon-button@1.0.0
  - @justeattakeaway/pie-divider@1.0.0
  - @justeattakeaway/pie-spinner@1.0.0
  - @justeattakeaway/pie-switch@1.0.0
  - @justeattakeaway/pie-button@1.0.0
  - @justeattakeaway/pie-modal@1.0.0
  - @justeattakeaway/pie-link@1.0.0
  - @justeattakeaway/pie-cookie-banner@1.0.4
  - @justeattakeaway/pie-notification@0.12.6
  - @justeattakeaway/pie-toast@0.4.4
  - @justeattakeaway/pie-chip@0.9.3

## 0.5.49

### Patch Changes

- [Removed] - unused lint:style scripts ([#2000](https://github.com/justeattakeaway/pie/pull/2000)) by [@xander-marjoram](https://github.com/xander-marjoram)

- Updated dependencies [[`8d03ebaae`](https://github.com/justeattakeaway/pie/commit/8d03ebaae477b6a68a7d2af53224c05e787c7f4f), [`92f9965d3`](https://github.com/justeattakeaway/pie/commit/92f9965d3b48d7ad7765a25ce7304c0cbcaac072)]:
  - @justeattakeaway/pie-checkbox-group@0.7.6
  - @justeattakeaway/pie-lottie-player@0.0.5
  - @justeattakeaway/pie-notification@0.12.5
  - @justeattakeaway/pie-icon-button@0.29.2
  - @justeattakeaway/pie-form-label@0.14.4
  - @justeattakeaway/pie-checkbox@0.13.6
  - @justeattakeaway/pie-spinner@0.7.3
  - @justeattakeaway/pie-switch@0.30.6
  - @justeattakeaway/pie-modal@0.49.4
  - @justeattakeaway/pie-toast@0.4.3
  - @justeattakeaway/pie-card@0.21.3
  - @justeattakeaway/pie-chip@0.9.2
  - @justeattakeaway/pie-link@0.18.3
  - @justeattakeaway/pie-assistive-text@0.8.0
  - @justeattakeaway/pie-radio-group@0.3.0
  - @justeattakeaway/pie-radio@0.5.0
  - @justeattakeaway/pie-cookie-banner@1.0.3
  - @justeattakeaway/pie-textarea@0.11.1
  - @justeattakeaway/pie-button@0.49.4
  - @justeattakeaway/pie-text-input@0.24.5

## 0.5.48

### Patch Changes

- Updated dependencies [[`f2672091f`](https://github.com/justeattakeaway/pie/commit/f2672091f08995751a4aceaf2c4aa8f333764fee)]:
  - @justeattakeaway/pie-tag@0.11.1
  - @justeattakeaway/pie-assistive-text@0.7.5
  - @justeattakeaway/pie-chip@0.9.1
  - @justeattakeaway/pie-icon-button@0.29.1
  - @justeattakeaway/pie-modal@0.49.3
  - @justeattakeaway/pie-notification@0.12.4
  - @justeattakeaway/pie-switch@0.30.5
  - @justeattakeaway/pie-text-input@0.24.4
  - @justeattakeaway/pie-toast@0.4.2
  - @justeattakeaway/pie-checkbox@0.13.5
  - @justeattakeaway/pie-checkbox-group@0.7.5
  - @justeattakeaway/pie-radio-group@0.2.1
  - @justeattakeaway/pie-cookie-banner@1.0.2

## 0.5.47

### Patch Changes

- Updated dependencies [[`7fc0ea399`](https://github.com/justeattakeaway/pie/commit/7fc0ea39907e48d9bd44aac249be50426edf2d5f), [`3fdd13af4`](https://github.com/justeattakeaway/pie/commit/3fdd13af4a803d2fe0c7cb3eb7d5d2bb42a5c44d), [`7fc0ea399`](https://github.com/justeattakeaway/pie/commit/7fc0ea39907e48d9bd44aac249be50426edf2d5f)]:
  - @justeattakeaway/pie-radio-group@0.2.0
  - @justeattakeaway/pie-radio@0.4.0
  - @justeattakeaway/pie-modal@0.49.2
  - @justeattakeaway/pie-checkbox-group@0.7.4
  - @justeattakeaway/pie-checkbox@0.13.4
  - @justeattakeaway/pie-cookie-banner@1.0.1

## 0.5.46

### Patch Changes

- Updated dependencies [[`c33b1002a`](https://github.com/justeattakeaway/pie/commit/c33b1002aa031147b173c73c3ff8b24f7015477a)]:
  - @justeattakeaway/pie-chip@0.9.0

## 0.5.45

### Patch Changes

- Updated dependencies [[`0aca04661`](https://github.com/justeattakeaway/pie/commit/0aca04661b4e559632b4562cbd5c87e1b2aa2c19), [`427e613e1`](https://github.com/justeattakeaway/pie/commit/427e613e1c049b9e81996f4f45d22c3ea61ec289), [`7c92877e4`](https://github.com/justeattakeaway/pie/commit/7c92877e48807a70ff2a515cd389d90ca6482af0), [`b4fe49ed5`](https://github.com/justeattakeaway/pie/commit/b4fe49ed53ddbe0f8fdb25e80d344506e1803715)]:
  - @justeattakeaway/pie-tag@0.11.0
  - @justeattakeaway/pie-cookie-banner@1.0.0
  - @justeattakeaway/pie-textarea@0.11.0

## 0.5.44

### Patch Changes

- [Changed] - Ensure to update `package.json` exports in alphabetical order ([#1970](https://github.com/justeattakeaway/pie/pull/1970)) by [@fernandofranca](https://github.com/fernandofranca)

- Updated dependencies [[`c55581f90`](https://github.com/justeattakeaway/pie/commit/c55581f9033395645ba59947a76bfbe6f17cd904)]:
  - @justeattakeaway/pie-icon-button@0.29.0
  - @justeattakeaway/pie-assistive-text@0.7.4
  - @justeattakeaway/pie-chip@0.8.6
  - @justeattakeaway/pie-modal@0.49.1
  - @justeattakeaway/pie-notification@0.12.3
  - @justeattakeaway/pie-switch@0.30.4
  - @justeattakeaway/pie-text-input@0.24.3
  - @justeattakeaway/pie-toast@0.4.1
  - @justeattakeaway/pie-cookie-banner@0.26.11
  - @justeattakeaway/pie-checkbox@0.13.3
  - @justeattakeaway/pie-checkbox-group@0.7.3

## 0.5.43

### Patch Changes

- Updated dependencies [[`e921c5efa`](https://github.com/justeattakeaway/pie/commit/e921c5efadee57ac8f1eec326d317da42bf48db1), [`e921c5efa`](https://github.com/justeattakeaway/pie/commit/e921c5efadee57ac8f1eec326d317da42bf48db1)]:
  - @justeattakeaway/pie-modal@0.49.0
  - @justeattakeaway/pie-cookie-banner@0.26.10

## 0.5.42

### Patch Changes

- Updated dependencies [[`a58702b6f`](https://github.com/justeattakeaway/pie/commit/a58702b6ffb1dbf8d82faf1b6307643859a8283d)]:
  - @justeattakeaway/pie-radio@0.3.0

## 0.5.41

### Patch Changes

- Updated dependencies [[`efb35af66`](https://github.com/justeattakeaway/pie/commit/efb35af6604ca86d0b39ec01421a376050698edf), [`c5ba7c941`](https://github.com/justeattakeaway/pie/commit/c5ba7c941a01b09f23a2f462529d51ec7ea69802)]:
  - @justeattakeaway/pie-assistive-text@0.7.3
  - @justeattakeaway/pie-button@0.49.3
  - @justeattakeaway/pie-card@0.21.2
  - @justeattakeaway/pie-checkbox@0.13.2
  - @justeattakeaway/pie-checkbox-group@0.7.2
  - @justeattakeaway/pie-chip@0.8.5
  - @justeattakeaway/pie-form-label@0.14.3
  - @justeattakeaway/pie-icon-button@0.28.14
  - @justeattakeaway/pie-lottie-player@0.0.4
  - @justeattakeaway/pie-modal@0.48.1
  - @justeattakeaway/pie-notification@0.12.2
  - @justeattakeaway/pie-switch@0.30.3
  - @justeattakeaway/pie-textarea@0.10.2
  - @justeattakeaway/pie-toast@0.4.0
  - @justeattakeaway/pie-text-input@0.24.2
  - @justeattakeaway/pie-cookie-banner@0.26.9
  - @justeattakeaway/pie-divider@0.14.2
  - @justeattakeaway/pie-link@0.18.2
  - @justeattakeaway/pie-radio@0.2.2
  - @justeattakeaway/pie-radio-group@0.1.2
  - @justeattakeaway/pie-spinner@0.7.2
  - @justeattakeaway/pie-tag@0.10.2

## 0.5.40

### Patch Changes

- Updated dependencies [[`41b5725be`](https://github.com/justeattakeaway/pie/commit/41b5725be16fde119c533b953c51db28f01c1706)]:
  - @justeattakeaway/pie-modal@0.48.0
  - @justeattakeaway/pie-cookie-banner@0.26.8

## 0.5.39

### Patch Changes

- Updated dependencies [[`8a12ac58a`](https://github.com/justeattakeaway/pie/commit/8a12ac58a83a501e441d859af9e5719259a0e4c2)]:
  - @justeattakeaway/pie-cookie-banner@0.26.7

## 0.5.38

### Patch Changes

- Updated dependencies [[`e34c9c5dc`](https://github.com/justeattakeaway/pie/commit/e34c9c5dcb272fbc970fa64f65426d8c51f1093a)]:
  - @justeattakeaway/pie-card@0.21.1
  - @justeattakeaway/pie-assistive-text@0.7.2
  - @justeattakeaway/pie-button@0.49.2
  - @justeattakeaway/pie-checkbox@0.13.1
  - @justeattakeaway/pie-checkbox-group@0.7.1
  - @justeattakeaway/pie-chip@0.8.4
  - @justeattakeaway/pie-cookie-banner@0.26.6
  - @justeattakeaway/pie-divider@0.14.1
  - @justeattakeaway/pie-form-label@0.14.2
  - @justeattakeaway/pie-icon-button@0.28.13
  - @justeattakeaway/pie-link@0.18.1
  - @justeattakeaway/pie-lottie-player@0.0.3
  - @justeattakeaway/pie-modal@0.47.1
  - @justeattakeaway/pie-notification@0.12.1
  - @justeattakeaway/pie-radio@0.2.1
  - @justeattakeaway/pie-radio-group@0.1.1
  - @justeattakeaway/pie-spinner@0.7.1
  - @justeattakeaway/pie-switch@0.30.2
  - @justeattakeaway/pie-tag@0.10.1
  - @justeattakeaway/pie-text-input@0.24.1
  - @justeattakeaway/pie-textarea@0.10.1
  - @justeattakeaway/pie-toast@0.3.4

## 0.5.37

### Patch Changes

- Updated dependencies [[`db1d4c890`](https://github.com/justeattakeaway/pie/commit/db1d4c8901bb4c4b6776dd1c33b9fa149561da5c), [`3f3e1d4ca`](https://github.com/justeattakeaway/pie/commit/3f3e1d4caebe0aa5c654c5d7d4620c72aa5d065d)]:
  - @justeattakeaway/pie-card@0.21.0
  - @justeattakeaway/pie-radio@0.2.0

## 0.5.36

### Patch Changes

- Updated dependencies [[`77dea2fc1`](https://github.com/justeattakeaway/pie/commit/77dea2fc10942df226a33dbd3a8ac86a33955f5b), [`77dea2fc1`](https://github.com/justeattakeaway/pie/commit/77dea2fc10942df226a33dbd3a8ac86a33955f5b)]:
  - @justeattakeaway/pie-cookie-banner@0.26.5
  - @justeattakeaway/pie-notification@0.12.0
  - @justeattakeaway/pie-modal@0.47.0

## 0.5.35

### Patch Changes

- Updated dependencies [[`3450fbb55`](https://github.com/justeattakeaway/pie/commit/3450fbb55c6902b23b554f5d023329c12a60af37)]:
  - @justeattakeaway/pie-radio@0.1.0

## 0.5.34

### Patch Changes

- Updated dependencies [[`602ca5366`](https://github.com/justeattakeaway/pie/commit/602ca5366a19197dadbbdba59def27ed091233b4)]:
  - @justeattakeaway/pie-checkbox@0.13.0

## 0.5.33

### Patch Changes

- Updated dependencies [[`05f750dd8`](https://github.com/justeattakeaway/pie/commit/05f750dd81fd817ae34e46e90912bad704b91a9d), [`097cdfaf9`](https://github.com/justeattakeaway/pie/commit/097cdfaf9e64c9c5b75cf17cd773363ef7398447)]:
  - @justeattakeaway/pie-card@0.20.1
  - @justeattakeaway/pie-chip@0.8.3

## 0.5.32

### Patch Changes

- [Added] - pie-radio-group skeleton from component generator ([#1821](https://github.com/justeattakeaway/pie/pull/1821)) by [@xander-marjoram](https://github.com/xander-marjoram)

- Updated dependencies [[`984455d07`](https://github.com/justeattakeaway/pie/commit/984455d07790ddd44956476d50fcb306df2c3c24), [`179dc6f49`](https://github.com/justeattakeaway/pie/commit/179dc6f49b3958983e3ff774a75a479554da5997), [`e35c49aff`](https://github.com/justeattakeaway/pie/commit/e35c49aff02a36c1374572291835066c8d59fc63)]:
  - @justeattakeaway/pie-lottie-player@0.0.2
  - @justeattakeaway/pie-notification@0.11.0
  - @justeattakeaway/pie-radio-group@0.1.0

## 0.5.31

### Patch Changes

- Updated dependencies [[`8478fee23`](https://github.com/justeattakeaway/pie/commit/8478fee2338f0fe1d724fe79662d883763e501e2), [`ce0ea6f0d`](https://github.com/justeattakeaway/pie/commit/ce0ea6f0dd3210b21a08e945d90e0be945485fb4), [`2989a05be`](https://github.com/justeattakeaway/pie/commit/2989a05be1f04d738a0dd35081aba0adb1e52e86), [`f9e6c541c`](https://github.com/justeattakeaway/pie/commit/f9e6c541c90d55b45a18e1fb43091c0ed4eb5e8b)]:
  - @justeattakeaway/pie-text-input@0.24.0
  - @justeattakeaway/pie-card@0.20.0
  - @justeattakeaway/pie-lottie-player@0.0.1
  - @justeattakeaway/pie-textarea@0.10.0

## 0.5.30

### Patch Changes

- [Added] - initial `pie-radio` files from component generator ([#1795](https://github.com/justeattakeaway/pie/pull/1795)) by [@leksaBoiko](https://github.com/leksaBoiko)

- Updated dependencies [[`d2629cce7`](https://github.com/justeattakeaway/pie/commit/d2629cce769458e1eca0fcf68bca3215c93d6bd4), [`c46fceb99`](https://github.com/justeattakeaway/pie/commit/c46fceb99429784155fb016c687d9692e350715c), [`4435d0aee`](https://github.com/justeattakeaway/pie/commit/4435d0aee2115b8ec8b916c387711e1288e55540)]:
  - @justeattakeaway/pie-link@0.18.0
  - @justeattakeaway/pie-cookie-banner@0.26.4
  - @justeattakeaway/pie-checkbox-group@0.7.0

## 0.5.29

### Patch Changes

- Updated dependencies [[`e99674628`](https://github.com/justeattakeaway/pie/commit/e99674628547f4603663e36634c8f04a4757bdc7), [`61c372964`](https://github.com/justeattakeaway/pie/commit/61c37296475b870eec3c54b2fad8fa6b19e31ced), [`e99674628`](https://github.com/justeattakeaway/pie/commit/e99674628547f4603663e36634c8f04a4757bdc7)]:
  - @justeattakeaway/pie-spinner@0.7.0
  - @justeattakeaway/pie-tag@0.10.0
  - @justeattakeaway/pie-button@0.49.1
  - @justeattakeaway/pie-chip@0.8.2
  - @justeattakeaway/pie-icon-button@0.28.12
  - @justeattakeaway/pie-modal@0.46.2
  - @justeattakeaway/pie-cookie-banner@0.26.3
  - @justeattakeaway/pie-toast@0.3.3
  - @justeattakeaway/pie-notification@0.10.2

## 0.5.28

### Patch Changes

- Updated dependencies [[`8566e9062`](https://github.com/justeattakeaway/pie/commit/8566e9062b3fbf1d7283ce7663a377acea4be8cc), [`ba44e6df8`](https://github.com/justeattakeaway/pie/commit/ba44e6df8756e3b827b99b528b88487a5cee4cc6), [`1108446ab`](https://github.com/justeattakeaway/pie/commit/1108446ab5bae36f35892d0c190a9648c40c88f4), [`ba44e6df8`](https://github.com/justeattakeaway/pie/commit/ba44e6df8756e3b827b99b528b88487a5cee4cc6)]:
  - @justeattakeaway/pie-divider@0.14.0
  - @justeattakeaway/pie-text-input@0.23.6
  - @justeattakeaway/pie-tag@0.9.10
  - @justeattakeaway/pie-textarea@0.9.0
  - @justeattakeaway/pie-cookie-banner@0.26.2

## 0.5.27

### Patch Changes

- Updated dependencies [[`7de240b2d`](https://github.com/justeattakeaway/pie/commit/7de240b2d00df37493f4d29d9a7baac10ebc90ee)]:
  - @justeattakeaway/pie-button@0.49.0
  - @justeattakeaway/pie-cookie-banner@0.26.1
  - @justeattakeaway/pie-modal@0.46.1
  - @justeattakeaway/pie-toast@0.3.2
  - @justeattakeaway/pie-assistive-text@0.7.1
  - @justeattakeaway/pie-chip@0.8.1
  - @justeattakeaway/pie-icon-button@0.28.11
  - @justeattakeaway/pie-notification@0.10.1
  - @justeattakeaway/pie-switch@0.30.1
  - @justeattakeaway/pie-text-input@0.23.5
  - @justeattakeaway/pie-checkbox@0.12.3
  - @justeattakeaway/pie-checkbox-group@0.6.3

## 0.5.26

### Patch Changes

- Updated dependencies [[`415046470`](https://github.com/justeattakeaway/pie/commit/41504647009fa672b1d7e8309a4188fcd3d24a55)]:
  - @justeattakeaway/pie-cookie-banner@0.26.0

## 0.5.25

### Patch Changes

- Updated dependencies [[`af1eb5eb2`](https://github.com/justeattakeaway/pie/commit/af1eb5eb22552ffcd604589173986cee77bfb5f1), [`54daf4fb4`](https://github.com/justeattakeaway/pie/commit/54daf4fb47659c996ad525139c9ad8db99a125c7), [`54daf4fb4`](https://github.com/justeattakeaway/pie/commit/54daf4fb47659c996ad525139c9ad8db99a125c7), [`339be3140`](https://github.com/justeattakeaway/pie/commit/339be314031e9121c40127820cbb7105d7a76a42), [`00688a2a9`](https://github.com/justeattakeaway/pie/commit/00688a2a92916225c676e3937814b21d12052056)]:
  - @justeattakeaway/pie-textarea@0.8.0
  - @justeattakeaway/pie-chip@0.8.0
  - @justeattakeaway/pie-checkbox-group@0.6.2
  - @justeattakeaway/pie-checkbox@0.12.2

## 0.5.24

### Patch Changes

- Updated dependencies [[`95fbc5e5f`](https://github.com/justeattakeaway/pie/commit/95fbc5e5f71a1eb9af08ef6689eeabf3360c5254)]:
  - @justeattakeaway/pie-switch@0.30.0
  - @justeattakeaway/pie-cookie-banner@0.25.1

## 0.5.23

### Patch Changes

- Updated dependencies [[`de81be88f`](https://github.com/justeattakeaway/pie/commit/de81be88fb0f6343fc76f83436d765d281ad86f5)]:
  - @justeattakeaway/pie-textarea@0.7.0

## 0.5.22

### Patch Changes

- Updated dependencies [[`0789f0e36`](https://github.com/justeattakeaway/pie/commit/0789f0e36316a0e84dc2b4f2786519811ad8a630), [`4472c2445`](https://github.com/justeattakeaway/pie/commit/4472c2445aaf5b8a2a11f83f94c5268b791227f0)]:
  - @justeattakeaway/pie-cookie-banner@0.25.0
  - @justeattakeaway/pie-divider@0.13.9

## 0.5.21

### Patch Changes

- Updated dependencies [[`ccb4ced90`](https://github.com/justeattakeaway/pie/commit/ccb4ced90fb719567b9e2f0e5c89535108d662d1), [`ccb4ced90`](https://github.com/justeattakeaway/pie/commit/ccb4ced90fb719567b9e2f0e5c89535108d662d1)]:
  - @justeattakeaway/pie-modal@0.46.0
  - @justeattakeaway/pie-cookie-banner@0.24.1

## 0.5.20

### Patch Changes

- Updated dependencies [[`e2274aaac`](https://github.com/justeattakeaway/pie/commit/e2274aaac986fcc288760a22a09e9b4d3b7822b3)]:
  - @justeattakeaway/pie-assistive-text@0.7.0
  - @justeattakeaway/pie-checkbox@0.12.1
  - @justeattakeaway/pie-checkbox-group@0.6.1
  - @justeattakeaway/pie-text-input@0.23.4

## 0.5.19

### Patch Changes

- Updated dependencies [[`651222101`](https://github.com/justeattakeaway/pie/commit/651222101b349b3c537d1f09c2d33a49851f9d8b), [`395a6dd72`](https://github.com/justeattakeaway/pie/commit/395a6dd72f2dd892d01feffdb0c391276b8214b4), [`70501ef09`](https://github.com/justeattakeaway/pie/commit/70501ef09555e3d16f1e2b020ae2ea5ce0c1e203), [`1801e656a`](https://github.com/justeattakeaway/pie/commit/1801e656a4c7c4c7859a9260821ae10a05f92f8f), [`04141b19f`](https://github.com/justeattakeaway/pie/commit/04141b19f67a43102c73d2b592a151cda426f03a), [`1904ca3db`](https://github.com/justeattakeaway/pie/commit/1904ca3dbaa6c2e23c8822c262887f418e5be40b), [`b32bf5d25`](https://github.com/justeattakeaway/pie/commit/b32bf5d257bb87da130194a9fe2ddf3ec93bced9), [`1904ca3db`](https://github.com/justeattakeaway/pie/commit/1904ca3dbaa6c2e23c8822c262887f418e5be40b)]:
  - @justeattakeaway/pie-cookie-banner@0.24.0
  - @justeattakeaway/pie-modal@0.45.0
  - @justeattakeaway/pie-checkbox@0.12.0
  - @justeattakeaway/pie-checkbox-group@0.6.0
  - @justeattakeaway/pie-notification@0.10.0
  - @justeattakeaway/pie-assistive-text@0.6.1
  - @justeattakeaway/pie-icon-button@0.28.10
  - @justeattakeaway/pie-form-label@0.14.1
  - @justeattakeaway/pie-text-input@0.23.3
  - @justeattakeaway/pie-textarea@0.6.1
  - @justeattakeaway/pie-divider@0.13.8
  - @justeattakeaway/pie-spinner@0.6.7
  - @justeattakeaway/pie-button@0.48.1
  - @justeattakeaway/pie-switch@0.29.12
  - @justeattakeaway/pie-toast@0.3.1
  - @justeattakeaway/pie-card@0.19.8
  - @justeattakeaway/pie-chip@0.7.2
  - @justeattakeaway/pie-link@0.17.8
  - @justeattakeaway/pie-tag@0.9.9

## 0.5.18

### Patch Changes

- Updated dependencies [[`576945ab0`](https://github.com/justeattakeaway/pie/commit/576945ab03497a7ad333a818dc0fa212beb18e58), [`576945ab0`](https://github.com/justeattakeaway/pie/commit/576945ab03497a7ad333a818dc0fa212beb18e58), [`2af0d5093`](https://github.com/justeattakeaway/pie/commit/2af0d5093e456195083bbff32d075b24aee3354e)]:
  - @justeattakeaway/pie-form-label@0.14.0
  - @justeattakeaway/pie-textarea@0.6.0
  - @justeattakeaway/pie-toast@0.3.0

## 0.5.17

### Patch Changes

- Updated dependencies [[`bde5fdf8e`](https://github.com/justeattakeaway/pie/commit/bde5fdf8e7988963227fbf03229589199073cdcb), [`55857dadc`](https://github.com/justeattakeaway/pie/commit/55857dadc970f8883e1a90b9d0e62da8a90f4a9e), [`61fadf0f2`](https://github.com/justeattakeaway/pie/commit/61fadf0f2e56efcf583a8268e30c442c92e3b075), [`971a6a314`](https://github.com/justeattakeaway/pie/commit/971a6a314693cb6389291dc68d60bff0af929c5b), [`bde5fdf8e`](https://github.com/justeattakeaway/pie/commit/bde5fdf8e7988963227fbf03229589199073cdcb)]:
  - @justeattakeaway/pie-checkbox@0.11.0
  - @justeattakeaway/pie-toast@0.2.1
  - @justeattakeaway/pie-cookie-banner@0.23.0
  - @justeattakeaway/pie-modal@0.44.0
  - @justeattakeaway/pie-textarea@0.5.0
  - @justeattakeaway/pie-checkbox-group@0.5.0

## 0.5.16

### Patch Changes

- Updated dependencies [[`100701cf3`](https://github.com/justeattakeaway/pie/commit/100701cf3ce41cd29e24035d628e226e9e322d66), [`42cc25ee9`](https://github.com/justeattakeaway/pie/commit/42cc25ee922dfd47c8cb36277ba4f4f7e749b828), [`42cc25ee9`](https://github.com/justeattakeaway/pie/commit/42cc25ee922dfd47c8cb36277ba4f4f7e749b828), [`42cc25ee9`](https://github.com/justeattakeaway/pie/commit/42cc25ee922dfd47c8cb36277ba4f4f7e749b828)]:
  - @justeattakeaway/pie-toast@0.2.0
  - @justeattakeaway/pie-assistive-text@0.6.0
  - @justeattakeaway/pie-checkbox-group@0.4.0
  - @justeattakeaway/pie-checkbox@0.10.0
  - @justeattakeaway/pie-text-input@0.23.2

## 0.5.15

### Patch Changes

- [Changed] - isRtl attr changed to data-is-rtl ([#1625](https://github.com/justeattakeaway/pie/pull/1625)) by [@dandel10n](https://github.com/dandel10n)

- Updated dependencies [[`d47b4cc02`](https://github.com/justeattakeaway/pie/commit/d47b4cc02465db340b8be94f5e24a09d363713c8), [`d3d974c76`](https://github.com/justeattakeaway/pie/commit/d3d974c76a5ee1e800c30b59e81002d089b5a26d), [`927b800ed`](https://github.com/justeattakeaway/pie/commit/927b800ed2456c6db299694fbf850dea4aed34bd), [`d47b4cc02`](https://github.com/justeattakeaway/pie/commit/d47b4cc02465db340b8be94f5e24a09d363713c8)]:
  - @justeattakeaway/pie-checkbox@0.9.0
  - @justeattakeaway/pie-button@0.48.0
  - @justeattakeaway/pie-switch@0.29.11
  - @justeattakeaway/pie-checkbox-group@0.3.0
  - @justeattakeaway/pie-cookie-banner@0.22.1
  - @justeattakeaway/pie-modal@0.43.5

## 0.5.14

### Patch Changes

- Updated dependencies [[`46bdcbe01`](https://github.com/justeattakeaway/pie/commit/46bdcbe01aeb7309bb7616114310736af70317d8), [`d2b3e77e8`](https://github.com/justeattakeaway/pie/commit/d2b3e77e8c90c6638294100f3f3aa56c5e69d02b), [`acbf96324`](https://github.com/justeattakeaway/pie/commit/acbf9632400026a3c08b7090283479b4c1049ffc), [`46bdcbe01`](https://github.com/justeattakeaway/pie/commit/46bdcbe01aeb7309bb7616114310736af70317d8)]:
  - @justeattakeaway/pie-checkbox-group@0.2.0
  - @justeattakeaway/pie-cookie-banner@0.22.0
  - @justeattakeaway/pie-checkbox@0.8.0

## 0.5.13

### Patch Changes

- Updated dependencies [[`8e4ab30d7`](https://github.com/justeattakeaway/pie/commit/8e4ab30d7c35e8a5cc5120dcce1420b533cf62e9)]:
  - @justeattakeaway/pie-textarea@0.4.0

## 0.5.12

### Patch Changes

- [Added] - initial pie-checkbox-group files from component generator ([#1570](https://github.com/justeattakeaway/pie/pull/1570)) by [@dandel10n](https://github.com/dandel10n)

- Updated dependencies [[`ff65968f6`](https://github.com/justeattakeaway/pie/commit/ff65968f61ef9c998662416f72c1b9999567d9f7), [`58636fcf3`](https://github.com/justeattakeaway/pie/commit/58636fcf3428fe047259a761d4c5091796a695c0), [`96ea944af`](https://github.com/justeattakeaway/pie/commit/96ea944afa3526717ca253f66057823afa95839d)]:
  - @justeattakeaway/pie-assistive-text@0.5.1
  - @justeattakeaway/pie-cookie-banner@0.21.0
  - @justeattakeaway/pie-notification@0.9.3
  - @justeattakeaway/pie-icon-button@0.28.9
  - @justeattakeaway/pie-checkbox@0.7.1
  - @justeattakeaway/pie-textarea@0.3.1
  - @justeattakeaway/pie-divider@0.13.7
  - @justeattakeaway/pie-spinner@0.6.6
  - @justeattakeaway/pie-button@0.47.8
  - @justeattakeaway/pie-switch@0.29.10
  - @justeattakeaway/pie-modal@0.43.4
  - @justeattakeaway/pie-card@0.19.7
  - @justeattakeaway/pie-chip@0.7.1
  - @justeattakeaway/pie-link@0.17.7
  - @justeattakeaway/pie-tag@0.9.8
  - @justeattakeaway/pie-checkbox-group@0.1.0
  - @justeattakeaway/pie-form-label@0.13.6
  - @justeattakeaway/pie-text-input@0.23.1
  - @justeattakeaway/pie-toast@0.1.1

## 0.5.11

### Patch Changes

- Updated dependencies [[`46eee070d`](https://github.com/justeattakeaway/pie/commit/46eee070d9b9861a79715c83eb8a8f63b4802350), [`d2819ce1f`](https://github.com/justeattakeaway/pie/commit/d2819ce1f7f9ac0772aaa7aecec7004b2251ca91)]:
  - @justeattakeaway/pie-checkbox@0.7.0

## 0.5.10

### Patch Changes

- Updated dependencies [[`5741ab327`](https://github.com/justeattakeaway/pie/commit/5741ab3271576381c1864f74e86337657c853ceb), [`86c3764c2`](https://github.com/justeattakeaway/pie/commit/86c3764c28ab7431a5aaff1e0e439a5e440f963b), [`760c20a23`](https://github.com/justeattakeaway/pie/commit/760c20a2301a9393bde1c301bdef1023dba7a2eb)]:
  - @justeattakeaway/pie-textarea@0.3.0
  - @justeattakeaway/pie-icon-button@0.28.8
  - @justeattakeaway/pie-divider@0.13.6
  - @justeattakeaway/pie-button@0.47.7
  - @justeattakeaway/pie-switch@0.29.9
  - @justeattakeaway/pie-modal@0.43.3
  - @justeattakeaway/pie-card@0.19.6
  - @justeattakeaway/pie-chip@0.7.0
  - @justeattakeaway/pie-link@0.17.6
  - @justeattakeaway/pie-tag@0.9.7
  - @justeattakeaway/pie-cookie-banner@0.20.5
  - @justeattakeaway/pie-notification@0.9.2

## 0.5.9

### Patch Changes

- Updated dependencies [[`ddd2dca0f`](https://github.com/justeattakeaway/pie/commit/ddd2dca0f44724e7308011c6e63733e172b091bc), [`f582e9263`](https://github.com/justeattakeaway/pie/commit/f582e92638dfb142833602200354fb3add131a45)]:
  - @justeattakeaway/pie-cookie-banner@0.20.4
  - @justeattakeaway/pie-modal@0.43.2
  - @justeattakeaway/pie-textarea@0.2.0

## 0.5.8

### Patch Changes

- Updated dependencies [[`f3562d62b`](https://github.com/justeattakeaway/pie/commit/f3562d62b7270ab270f8e329e260654c5e9b86a7), [`8d4a611f0`](https://github.com/justeattakeaway/pie/commit/8d4a611f0adcda8496139eeb1213ca85299ff3a5), [`8252356ee`](https://github.com/justeattakeaway/pie/commit/8252356ee250979ef0569df96b11dcf543e000fb), [`e0152be7f`](https://github.com/justeattakeaway/pie/commit/e0152be7fb7dfc0e1c5813160895a88a2bc34d89), [`9dfb31c68`](https://github.com/justeattakeaway/pie/commit/9dfb31c681c526dc4d1fc9f36b9028d9feac1330), [`e0152be7f`](https://github.com/justeattakeaway/pie/commit/e0152be7fb7dfc0e1c5813160895a88a2bc34d89), [`29ec6b66a`](https://github.com/justeattakeaway/pie/commit/29ec6b66a5b6e4dcb4e72c5f16aeddffb118b0a2)]:
  - @justeattakeaway/pie-text-input@0.23.0
  - @justeattakeaway/pie-checkbox@0.6.0
  - @justeattakeaway/pie-assistive-text@0.5.0

## 0.5.7

### Patch Changes

- [Added] - initial pie-textarea files from component generator ([#1518](https://github.com/justeattakeaway/pie/pull/1518)) by [@xander-marjoram](https://github.com/xander-marjoram)

- Updated dependencies [[`18bc95a0f`](https://github.com/justeattakeaway/pie/commit/18bc95a0f036befc3b5ec6ac58635494b1ae5445), [`d2b2fa52f`](https://github.com/justeattakeaway/pie/commit/d2b2fa52f02e22bf4b4c5aaf787e5287dd7a8bd1), [`6df12416d`](https://github.com/justeattakeaway/pie/commit/6df12416dc3623d607babda8a5d74d738dd8ae42)]:
  - @justeattakeaway/pie-textarea@0.1.0
  - @justeattakeaway/pie-toast@0.1.0
  - @justeattakeaway/pie-modal@0.43.1
  - @justeattakeaway/pie-cookie-banner@0.20.3

## 0.5.6

### Patch Changes

- Updated dependencies [[`cae00e9c7`](https://github.com/justeattakeaway/pie/commit/cae00e9c7418c1afc772f2c0a6962f13f912d196), [`4922de534`](https://github.com/justeattakeaway/pie/commit/4922de534027e6f6373e32efead3042f95d87753), [`63ac0da64`](https://github.com/justeattakeaway/pie/commit/63ac0da64c2919739f1071fde334a710ff2b1b25)]:
  - @justeattakeaway/pie-checkbox@0.5.0
  - @justeattakeaway/pie-modal@0.43.0
  - @justeattakeaway/pie-notification@0.9.1
  - @justeattakeaway/pie-cookie-banner@0.20.2

## 0.5.5

### Patch Changes

- Updated dependencies [[`9462db3b8`](https://github.com/justeattakeaway/pie/commit/9462db3b8b6a4593d2971b8f15160b11a12d768b)]:
  - @justeattakeaway/pie-notification@0.9.0
  - @justeattakeaway/pie-cookie-banner@0.20.1
  - @justeattakeaway/pie-icon-button@0.28.7
  - @justeattakeaway/pie-modal@0.42.8
  - @justeattakeaway/pie-switch@0.29.8
  - @justeattakeaway/pie-text-input@0.22.2
  - @justeattakeaway/pie-assistive-text@0.4.1
  - @justeattakeaway/pie-chip@0.6.4

## 0.5.4

### Patch Changes

- Updated dependencies [[`fddbbe9cc`](https://github.com/justeattakeaway/pie/commit/fddbbe9ccab4cc458175af7204dcb1d05d49f5ad), [`1903de88d`](https://github.com/justeattakeaway/pie/commit/1903de88d5f9df71483c4f521beb5d999bf4ed1f)]:
  - @justeattakeaway/pie-notification@0.8.0
  - @justeattakeaway/pie-cookie-banner@0.20.0

## 0.5.3

### Patch Changes

- Updated dependencies [[`ccea27bfb`](https://github.com/justeattakeaway/pie/commit/ccea27bfbd5ed3e9112f251b1c7549885982bc06), [`ccea27bfb`](https://github.com/justeattakeaway/pie/commit/ccea27bfbd5ed3e9112f251b1c7549885982bc06), [`ccea27bfb`](https://github.com/justeattakeaway/pie/commit/ccea27bfbd5ed3e9112f251b1c7549885982bc06)]:
  - @justeattakeaway/pie-text-input@0.22.1
  - @justeattakeaway/pie-switch@0.29.7
  - @justeattakeaway/pie-checkbox@0.4.0
  - @justeattakeaway/pie-cookie-banner@0.19.9

## 0.5.2

### Patch Changes

- Updated dependencies [[`bd8f779ae`](https://github.com/justeattakeaway/pie/commit/bd8f779aee5b62fe539805efd23c31efc637548c), [`bd8f779ae`](https://github.com/justeattakeaway/pie/commit/bd8f779aee5b62fe539805efd23c31efc637548c), [`ac9e2a837`](https://github.com/justeattakeaway/pie/commit/ac9e2a837675026b62931a1e9531655bc581659d), [`bd8f779ae`](https://github.com/justeattakeaway/pie/commit/bd8f779aee5b62fe539805efd23c31efc637548c)]:
  - @justeattakeaway/pie-assistive-text@0.4.0
  - @justeattakeaway/pie-text-input@0.22.0
  - @justeattakeaway/pie-button@0.47.6
  - @justeattakeaway/pie-switch@0.29.6
  - @justeattakeaway/pie-cookie-banner@0.19.8
  - @justeattakeaway/pie-modal@0.42.7

## 0.5.1

### Patch Changes

- Updated dependencies [[`fab76fafe`](https://github.com/justeattakeaway/pie/commit/fab76fafedf3619449d9817ec3ef8bf3f4b746d9), [`5411e59fe`](https://github.com/justeattakeaway/pie/commit/5411e59fe66521a1bcba191f58acbdb4d48e7b15)]:
  - @justeattakeaway/pie-text-input@0.21.0
  - @justeattakeaway/pie-notification@0.7.0

## 0.5.0

### Minor Changes

- [Changed] - Rename pie-input to pie-text-input ([#1462](https://github.com/justeattakeaway/pie/pull/1462)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`82915502e`](https://github.com/justeattakeaway/pie/commit/82915502e357f0ec8068ec7434eb872a9125ada6)]:
  - @justeattakeaway/pie-text-input@0.20.0

## 0.4.2

### Patch Changes

- Updated dependencies [[`bfb142f84`](https://github.com/justeattakeaway/pie/commit/bfb142f848a06a8ac6662b300289e34eb22bb6bd)]:
  - @justeattakeaway/pie-assistive-text@0.3.7
  - @justeattakeaway/pie-cookie-banner@0.19.7
  - @justeattakeaway/pie-notification@0.6.1
  - @justeattakeaway/pie-icon-button@0.28.6
  - @justeattakeaway/pie-checkbox@0.3.1
  - @justeattakeaway/pie-divider@0.13.5
  - @justeattakeaway/pie-spinner@0.6.5
  - @justeattakeaway/pie-button@0.47.5
  - @justeattakeaway/pie-switch@0.29.5
  - @justeattakeaway/pie-input@0.19.1
  - @justeattakeaway/pie-modal@0.42.6
  - @justeattakeaway/pie-card@0.19.5
  - @justeattakeaway/pie-chip@0.6.3
  - @justeattakeaway/pie-link@0.17.5
  - @justeattakeaway/pie-tag@0.9.6
  - @justeattakeaway/pie-form-label@0.13.5

## 0.4.1

### Patch Changes

- Updated dependencies [[`5d9fea26f`](https://github.com/justeattakeaway/pie/commit/5d9fea26f1e3ff1abf3df241fb9f9a4b4dfc5221)]:
  - @justeattakeaway/pie-checkbox@0.3.0

## 0.4.0

### Minor Changes

- [Added] - An automation script named `add-components` which will add all pie components into pie-webc ([#1426](https://github.com/justeattakeaway/pie/pull/1426)) by [@jamieomaguire](https://github.com/jamieomaguire)

  [Added] - Supporting unit tests

## 0.3.2

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-button@0.47.4
  - @justeattakeaway/pie-modal@0.42.5

## 0.3.1

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-modal@0.42.4

## 0.3.0

### Minor Changes

- [Added] - Passthrough of type definitions from component packages ([#1397](https://github.com/justeattakeaway/pie/pull/1397)) by [@xander-marjoram](https://github.com/xander-marjoram)

  [Changed] - Package exports to allow properly importing individual components

## 0.2.9

### Patch Changes

- [Removed] - Unneeded `bundledJetDeps` array (patch versions are required because pie-components-config is a dev dependency) ([#1378](https://github.com/justeattakeaway/pie/pull/1378)) by [@xander-marjoram](https://github.com/xander-marjoram)

- Updated dependencies [[`9bdd9c947`](https://github.com/justeattakeaway/pie/commit/9bdd9c947110688f509140bfa480dbe8d7770ff9), [`9bdd9c947`](https://github.com/justeattakeaway/pie/commit/9bdd9c947110688f509140bfa480dbe8d7770ff9)]:
  - @justeattakeaway/pie-button@0.47.3
  - @justeattakeaway/pie-modal@0.42.3
  - @justeattakeaway/pie-webc-core@0.21.1

## 0.2.8

### Patch Changes

- Updated dependencies [[`1086464e8`](https://github.com/justeattakeaway/pie/commit/1086464e86fbce635f4a30783b0c145b7f5854e3)]:
  - @justeattakeaway/pie-webc-core@0.21.0
  - @justeattakeaway/pie-button@0.47.2
  - @justeattakeaway/pie-modal@0.42.2

## 0.2.7

### Patch Changes

- Updated dependencies [[`a7495cba5`](https://github.com/justeattakeaway/pie/commit/a7495cba55203b5dea71e9c51d50cb04fe4bb759)]:
  - @justeattakeaway/pie-button@0.47.1
  - @justeattakeaway/pie-modal@0.42.1

## 0.2.6

### Patch Changes

- Updated dependencies [[`130f1aaa3`](https://github.com/justeattakeaway/pie/commit/130f1aaa32ccd464b213febf75dd147e6b8aecc3)]:
  - @justeattakeaway/pie-button@0.47.0
  - @justeattakeaway/pie-modal@0.42.0
  - @justeattakeaway/pie-webc-core@0.20.0

## 0.2.5

### Patch Changes

- Updated dependencies [[`e71ede482`](https://github.com/justeattakeaway/pie/commit/e71ede482c2257e95ba2844029bff00fd54e20ac)]:
  - @justeattakeaway/pie-button@0.46.0
  - @justeattakeaway/pie-modal@0.41.0

## 0.2.4

### Patch Changes

- Updated dependencies [[`a400bc394`](https://github.com/justeattakeaway/pie/commit/a400bc39491660a1ef04e29eeb15553b80714c44)]:
  - @justeattakeaway/pie-modal@0.40.0

## 0.2.3

### Patch Changes

- Updated dependencies [[`b91297ea3`](https://github.com/justeattakeaway/pie/commit/b91297ea312cb668301b6fa01790371dcf63d830), [`2c85aecb9`](https://github.com/justeattakeaway/pie/commit/2c85aecb9da3989c5a3111a140a87be33d441094), [`a3305634e`](https://github.com/justeattakeaway/pie/commit/a3305634e069e32415bc8fb89e03a85a384560ea), [`2c85aecb9`](https://github.com/justeattakeaway/pie/commit/2c85aecb9da3989c5a3111a140a87be33d441094)]:
  - @justeattakeaway/pie-webc-core@0.19.1
  - @justeattakeaway/pie-button@0.45.6
  - @justeattakeaway/pie-modal@0.39.0

## 0.2.2

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-modal@0.38.8

## 0.2.1

### Patch Changes

- Updated dependencies [[`4f89146dc`](https://github.com/justeattakeaway/pie/commit/4f89146dc83c7eb72cecc0b83be6d718aa395ae1), [`4f89146dc`](https://github.com/justeattakeaway/pie/commit/4f89146dc83c7eb72cecc0b83be6d718aa395ae1)]:
  - @justeattakeaway/pie-modal@0.38.7
  - @justeattakeaway/pie-webc-core@0.19.0
  - @justeattakeaway/pie-button@0.45.5

## 0.2.0

### Minor Changes

- [Added] - pie-button and pie-modal to pie-webc ([#1276](https://github.com/justeattakeaway/pie/pull/1276)) by [@xander-marjoram](https://github.com/xander-marjoram)

### Patch Changes

- Updated dependencies [[`86791bd11`](https://github.com/justeattakeaway/pie/commit/86791bd11b7b5e53f171b212699831a79ec4e2d2)]:
  - @justeattakeaway/pie-webc-core@0.18.0
  - @justeattakeaway/pie-button@0.45.4
  - @justeattakeaway/pie-modal@0.38.6

## 0.1.0

### Minor Changes

- [Added] - New package for PIE component bundle ([#1211](https://github.com/justeattakeaway/pie/pull/1211)) by [@siggerzz](https://github.com/siggerzz)
