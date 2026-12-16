# Changelog

## 22.2.0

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

- [Added] - Optional `cancelable` support and event return value in `dispatchCustomEvent`. Existing callers are unaffected: `cancelable` defaults to `false` and the returned event can be ignored. ([#3379](https://github.com/justeattakeaway/pie/pull/3379)) by [@nindyahapsari](https://github.com/nindyahapsari)

## 22.1.2

### Patch Changes

- [Changed] - Published to npm with trusted publishing, so each version on npm shows the commit and workflow run that built it. ([#3373](https://github.com/justeattakeaway/pie/pull/3373)) by [@siggerzz](https://github.com/siggerzz)

- Updated dependencies [[`cf43f53`](https://github.com/justeattakeaway/pie/commit/cf43f5376a3851bd2f76383d6df73ac7ed1c8bbf)]:
  - @justeattakeaway/pie-css@1.9.4

## 22.1.1

### Patch Changes

- [Added] - Added the `repository` field to `package.json`, so npm links to the source code. ([#3370](https://github.com/justeattakeaway/pie/pull/3370)) by [@siggerzz](https://github.com/siggerzz)

## 22.1.0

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

## 22.0.1

### Patch Changes

- [Added] - TypeScript declarations (`dist/index.d.ts`) are now built and published with the package, so TypeScript consumers get first-class types via the new `types` entry point ([#3235](https://github.com/justeattakeaway/pie/pull/3235)) by [@jamieomaguire](https://github.com/jamieomaguire)

  [Fixed] - A `typesVersions` mapping now resolves the `@justeattakeaway/pie-webc-core/src/internals/PieElement` type import used by published components' declaration files (via the new `dist/internals.d.ts`), fixing unresolvable module errors for TypeScript consumers

## 22.0.0

### Patch Changes

- Updated dependencies [[`7b8d860`](https://github.com/justeattakeaway/pie/commit/7b8d86031062564e46029fc4c57a3f38898656c9)]:
  - @justeattakeaway/pie-css@1.9.0

## 21.0.0

### Patch Changes

- Updated dependencies [[`efb9e72`](https://github.com/justeattakeaway/pie/commit/efb9e722981bbe2304b5a1a448fb6dace56e9f42)]:
  - @justeattakeaway/pie-css@1.8.0

## 20.0.0

### Patch Changes

- Updated dependencies [[`e21b220`](https://github.com/justeattakeaway/pie/commit/e21b2205b06a2d524686414dd35f6025333539ad)]:
  - @justeattakeaway/pie-css@1.7.0

## 19.0.0

### Patch Changes

- Updated dependencies [[`3d7d0f2`](https://github.com/justeattakeaway/pie/commit/3d7d0f2610d9cf95b628ce1e6045157e63857cf0)]:
  - @justeattakeaway/pie-css@1.6.0

## 18.1.0

### Minor Changes

- [Removed] - requiredProperty decorator. This was only used once in the repo and caused issues in React. Given the lack of use and the fact it doesn't really stop component misuse, it is ok to remove. ([#3135](https://github.com/justeattakeaway/pie/pull/3135)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 18.0.0

### Patch Changes

- Updated dependencies [[`0767fcb`](https://github.com/justeattakeaway/pie/commit/0767fcbcbc618aac34c91a6f731f47a7035d2845)]:
  - @justeattakeaway/pie-css@1.5.0

## 17.0.0

### Patch Changes

- Updated dependencies [[`0f44ca1`](https://github.com/justeattakeaway/pie/commit/0f44ca14bb50ad75186e74747d92af8bab8e12fe)]:
  - @justeattakeaway/pie-css@1.4.0

## 16.1.1

### Patch Changes

- [Changed] - Dependency updates: lit 3.2.0 → 3.3.3 ([#3082](https://github.com/justeattakeaway/pie/pull/3082)) by [@dependabot](https://github.com/apps/dependabot)

## 16.1.0

### Minor Changes

- [Added] - A shared, extensible ARIA context: `ariaContext` and the `ContextualAria` type. It lets an ancestor component supply an accessible name and description to a descendant control across the shadow boundary (where `aria-labelledby` / `aria-describedby` cannot reach) and at any depth, without prop drilling. Any control can consume it and decide how to apply each field; a control's own ARIA props take precedence. ([#3001](https://github.com/justeattakeaway/pie/pull/3001)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - `parentDisabledContext`, a generic context a disabling ancestor (such as a `pie-radio-group` or `pie-checkbox-group`) uses to tell its descendants it is disabled, so they can reflect it. Crosses shadow boundaries and reaches descendants at any depth without prop drilling. ([#3001](https://github.com/justeattakeaway/pie/pull/3001)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 16.0.0

### Patch Changes

- Updated dependencies [[`56c23f1`](https://github.com/justeattakeaway/pie/commit/56c23f194ccb55e4cc064f7426022341dfacef39)]:
  - @justeattakeaway/pie-css@1.3.0

## 15.1.0

### Minor Changes

- [Added] - New `AssociatedLabelMixin`, extracted from `pie-switch`, for mirroring the text content of a form-associated custom element's associated `<label>`(s) onto an `associatedLabelText` property (used as a Safari `aria-label` fallback) ([#2985](https://github.com/justeattakeaway/pie/pull/2985)) by [@raoufswe](https://github.com/raoufswe)

## 15.0.1

### Patch Changes

- [Fixed] - `requiredProperty` decorator now also validates on `connectedCallback`, so a missing required prop is reported even when its attribute is never set at all (previously only caught if explicitly set to an empty/null/undefined value). This warning is only logged once per element instance, even if it reconnects to the DOM multiple times while still missing the prop. ([#2982](https://github.com/justeattakeaway/pie/pull/2982)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 15.0.0

### Patch Changes

- Updated dependencies [[`da31857`](https://github.com/justeattakeaway/pie/commit/da318577ba5f2fd6f9d31b1c8312d0b37c772ba0)]:
  - @justeattakeaway/pie-css@1.2.0

## 14.0.2

### Patch Changes

- [Changed] - script invocation patterns, replacing npx with yarn ([#2891](https://github.com/justeattakeaway/pie/pull/2891)) by [@fernandofranca](https://github.com/fernandofranca)

## 14.0.1

### Patch Changes

- [Changed] - updated pie-css peerDep to non-pinned version ([#2766](https://github.com/justeattakeaway/pie/pull/2766)) by [@ashleynolan](https://github.com/ashleynolan)

## 14.0.0

### Patch Changes

- Updated dependencies [[`961be67`](https://github.com/justeattakeaway/pie/commit/961be6728cb1e9b5bd4023437b84e6cdeada71b2)]:
  - @justeattakeaway/pie-css@1.1.0

## 13.0.0

### Patch Changes

- Updated dependencies [[`31249c6`](https://github.com/justeattakeaway/pie/commit/31249c613e473c60d534551c7d6f2d768ad0d892)]:
  - @justeattakeaway/pie-css@1.0.0

## 12.0.0

### Patch Changes

- Updated dependencies [[`76e0750`](https://github.com/justeattakeaway/pie/commit/76e0750169bb9894b95548e9acee09a8ab339f5c)]:
  - @justeattakeaway/pie-css@0.32.0

## 11.0.2

### Patch Changes

- Updated dependencies [[`5caa125`](https://github.com/justeattakeaway/pie/commit/5caa12502af479ecb618eb7f64458bcda4c43e74)]:
  - @justeattakeaway/pie-css@0.31.2

## 11.0.1

### Patch Changes

- Updated dependencies [[`4e448d4`](https://github.com/justeattakeaway/pie/commit/4e448d48a8c4bdb04f28c136105cb7aa7bc6a0e0)]:
  - @justeattakeaway/pie-css@0.31.1

## 11.0.0

### Patch Changes

- Updated dependencies [[`25ffbc9`](https://github.com/justeattakeaway/pie/commit/25ffbc9c435d18ae1ee3ae746e2a2dde12aa1371)]:
  - @justeattakeaway/pie-css@0.31.0

## 10.0.0

### Patch Changes

- Updated dependencies [[`715efb5`](https://github.com/justeattakeaway/pie/commit/715efb5f685015184a68d95bd702254c8cd4b2b5)]:
  - @justeattakeaway/pie-css@0.30.0

## 9.0.0

### Patch Changes

- Updated dependencies [[`08fb264`](https://github.com/justeattakeaway/pie/commit/08fb2646a3d4f370ff368707e2bab75b0c0fb177)]:
  - @justeattakeaway/pie-css@0.29.0

## 8.0.1

### Patch Changes

- Updated dependencies [[`b6b49de`](https://github.com/justeattakeaway/pie/commit/b6b49de3535874a15788380bb4673edc1af9e776)]:
  - @justeattakeaway/pie-css@0.28.1

## 8.0.0

### Patch Changes

- Updated dependencies [[`4e4e76a`](https://github.com/justeattakeaway/pie/commit/4e4e76a9b667bc62739c089712c9c007287dbb87)]:
  - @justeattakeaway/pie-css@0.28.0

## 7.0.0

### Patch Changes

- Updated dependencies [[`09b544f`](https://github.com/justeattakeaway/pie/commit/09b544fff345f95d84e11d96b45620411ee99793)]:
  - @justeattakeaway/pie-css@0.27.0

## 6.0.2

### Patch Changes

- Updated dependencies [[`c6fcedc`](https://github.com/justeattakeaway/pie/commit/c6fcedc76232ea5898b25bbebfdc95c4ee544798)]:
  - @justeattakeaway/pie-css@0.26.2

## 6.0.1

### Patch Changes

- Updated dependencies [[`e24f74b`](https://github.com/justeattakeaway/pie/commit/e24f74b99a27070a0e27a9440814d4b660631b11)]:
  - @justeattakeaway/pie-css@0.26.1

## 6.0.0

### Patch Changes

- Updated dependencies [[`563a638`](https://github.com/justeattakeaway/pie/commit/563a6389880f88e5fe654b73b8eaac558bdecde5)]:
  - @justeattakeaway/pie-css@0.26.0

## 5.0.0

### Patch Changes

- Updated dependencies [[`4442ade`](https://github.com/justeattakeaway/pie/commit/4442ade25432b4752a412274109fe92c8f6781a0)]:
  - @justeattakeaway/pie-css@0.25.0

## 4.0.0

### Patch Changes

- Updated dependencies [[`36c972d`](https://github.com/justeattakeaway/pie/commit/36c972d9996848bb9529f20cda4367c23a916f9d)]:
  - @justeattakeaway/pie-css@0.24.0

## 3.0.2

### Patch Changes

- Updated dependencies [[`9250d39`](https://github.com/justeattakeaway/pie/commit/9250d390b1b5c4e6a7a3d68f928b369930b66af3)]:
  - @justeattakeaway/pie-css@0.23.2

## 3.0.1

### Patch Changes

- Updated dependencies [[`da89aa6`](https://github.com/justeattakeaway/pie/commit/da89aa6010281bc7f37560cabfcd2c7fb70c86df)]:
  - @justeattakeaway/pie-css@0.23.1

## 3.0.0

### Patch Changes

- Updated dependencies [[`e41ea88`](https://github.com/justeattakeaway/pie/commit/e41ea88f6f40e2b166d044ddb54180f10fee5835)]:
  - @justeattakeaway/pie-css@0.23.0

## 2.0.0

### Minor Changes

- [Added] - DelegatesFocusMixin for components that need to pass focus to the first focusable element in the template ([#2561](https://github.com/justeattakeaway/pie/pull/2561)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - mark pie-css as a peer-dependency ([#2556](https://github.com/justeattakeaway/pie/pull/2556)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- Updated dependencies [[`e68681a`](https://github.com/justeattakeaway/pie/commit/e68681ac1b3242e88240a65446164522d048c26e)]:
  - @justeattakeaway/pie-css@0.22.0

## 1.1.0

### Minor Changes

- [Updated] - use the :dir() pseudo-class for RTL styling instead of the RTL mixin to ensure proper support during SSR. ([#2518](https://github.com/justeattakeaway/pie/pull/2518)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- [Fixed] - ensure the RTL mixin respects the dir attribute value set on the document after server-side rendering. ([#2518](https://github.com/justeattakeaway/pie/pull/2518)) by [@raoufswe](https://github.com/raoufswe)

## 1.0.0

### Major Changes

- [Changed] - Removed the defineCustomElement function and use a decorator for all custom elements to register them ([#2386](https://github.com/justeattakeaway/pie/pull/2386)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.26.0

### Minor Changes

- [Added] - decorator that wraps the lit customElement decorator with error handling ([#2286](https://github.com/justeattakeaway/pie/pull/2286)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.25.1

### Patch Changes

- [Changed] - use a centralised TS declaration file for common duplicated declares ([#2303](https://github.com/justeattakeaway/pie/pull/2303)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.25.0

### Minor Changes

- [Changed] - Add a v property to all components using vite to bake the version number into the code ([#2301](https://github.com/justeattakeaway/pie/pull/2301)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.24.2

### Patch Changes

- [Fixed] - Imports to align with new linting rule ([#1622](https://github.com/justeattakeaway/pie/pull/1622)) by [@xander-marjoram](https://github.com/xander-marjoram)

  [Removed] - Empty lines at the start of some files

## 0.24.1

### Patch Changes

- [Changed] - Suggested package updates for security ([#1953](https://github.com/justeattakeaway/pie/pull/1953)) by [@xander-marjoram](https://github.com/xander-marjoram)

## 0.24.0

### Minor Changes

- [Changed] - Update default props generic helper type to include all props by default ([#1582](https://github.com/justeattakeaway/pie/pull/1582)) by [@xander-marjoram](https://github.com/xander-marjoram)

  [Changed] - Naming of generic type
  [Added] - JSDoc comment

## 0.23.0

### Minor Changes

- [Added] - Generic type for components default props ([#1451](https://github.com/justeattakeaway/pie/pull/1451)) by [@fernandofranca](https://github.com/fernandofranca)

## 0.22.0

### Minor Changes

- [Changed] - Updated Lit from 3.1.2 to 3.1.3 ([#1427](https://github.com/justeattakeaway/pie/pull/1427)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.21.1

### Patch Changes

- [Removed] - Unneeded `bundledJetDeps` array (patch versions are required because pie-components-config is a dev dependency) ([#1378](https://github.com/justeattakeaway/pie/pull/1378)) by [@xander-marjoram](https://github.com/xander-marjoram)

## 0.21.0

### Minor Changes

- [Added] - Bundle visualiser that runs during build for webc icons, webc core and our components ([#1391](https://github.com/justeattakeaway/pie/pull/1391)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.20.0

### Minor Changes

- [Changed] - Update tsconfig target to es2021 ([#1341](https://github.com/justeattakeaway/pie/pull/1341)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.19.1

### Patch Changes

- [Changed] - Updated lit to `3.1.2` ([#1300](https://github.com/justeattakeaway/pie/pull/1300)) by [@renovate](https://github.com/apps/renovate)

## 0.19.0

### Minor Changes

- [Added] - dispatchCustomEvent helper function. ([#1272](https://github.com/justeattakeaway/pie/pull/1272)) by [@dandel10n](https://github.com/dandel10n)

## 0.18.0

### Minor Changes

- [Added] - PIEInputElement interface ([#1257](https://github.com/justeattakeaway/pie/pull/1257)) by [@fernandofranca](https://github.com/fernandofranca)

## 0.17.1

### Patch Changes

- [Changed] - Updated Lit to 3.1.1 ([#1178](https://github.com/justeattakeaway/pie/pull/1178)) by [@renovate](https://github.com/apps/renovate)

## 0.17.0

### Minor Changes

- [Added] - new wrapNativeEvent function to standardise how we structure custom versions of native browser events such as 'change' ([#1173](https://github.com/justeattakeaway/pie/pull/1173)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.16.0

### Minor Changes

- [Removed] - unused LitElementMixin type as we do not need it anywhere ([#1145](https://github.com/justeattakeaway/pie/pull/1145)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Changed] - Added `@justeattakeaway/pie-wrapper-react` as a devDependency as `build` now relies on the publish `add-react-wrapper` executable ([#1144](https://github.com/justeattakeaway/pie/pull/1144)) by [@siggerzz](https://github.com/siggerzz)

- [Changed] - Use proper interface keyword for RTLmixin interface. Was using a class before which is incorrect. ([#1145](https://github.com/justeattakeaway/pie/pull/1145)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.15.0

### Minor Changes

- [Changed] - Updated LitElement imports where it is only used as a type to include the 'type' keyword (fixes a TS error in some consumers) ([#1143](https://github.com/justeattakeaway/pie/pull/1143)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.14.0

### Minor Changes

- [Added] - Form Control Mixin for adding native form association behaviour to web components ([#1142](https://github.com/justeattakeaway/pie/pull/1142)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Changed] - Re organised test structure and added playwright testing ([#1142](https://github.com/justeattakeaway/pie/pull/1142)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.13.0

### Minor Changes

- [Added] - Build webc-core using vite ([#1037](https://github.com/justeattakeaway/pie/pull/1037)) by [@xander-marjoram](https://github.com/xander-marjoram)

- [Changed] - Move lit dependency from storybook to webc-core ([#1037](https://github.com/justeattakeaway/pie/pull/1037)) by [@xander-marjoram](https://github.com/xander-marjoram)

## 0.12.0

### Minor Changes

- [Changed] - `@validPropertyValues` and `@requiredProperty` decorators to support Lit 3. ([#1027](https://github.com/justeattakeaway/pie/pull/1027)) by [@raoufswe](https://github.com/raoufswe)

## 0.12.0-next.0

### Minor Changes

- [Changed] - `@validPropertyValues` and `@requiredProperty` decorators to support Lit 3. ([#1025](https://github.com/justeattakeaway/pie/pull/1025)) by [@raoufswe](https://github.com/raoufswe)

## 0.11.0

### Minor Changes

- [Added] - defineCustomElement helper function to protect against duplicate component registration errors ([#905](https://github.com/justeattakeaway/pie/pull/905)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.10.0

### Minor Changes

- [Fixed] - License removed from packages ([#869](https://github.com/justeattakeaway/pie/pull/869)) by [@kevinrodrigues](https://github.com/kevinrodrigues)

## 0.9.1

### Patch Changes

- [Changed] - Align author field for all packages ([#852](https://github.com/justeattakeaway/pie/pull/852)) by [@xander-marjoram](https://github.com/xander-marjoram)

## 0.9.0

### Minor Changes

- [Changed] - Rewrite RTL mixin to remove the dir property. The LitElement base class is a subclass of HTMLElement, so a Lit component inherits all of the standard HTMLElement properties and methods. This means that the dir property is already available on the component and we don't need to add it again. [Reference](https://lit.dev/docs/components/defining/#a-lit-component-is-an-html-element). During SSR, if no dir is provided, it will be inferred from the document.documentElement once it's instantiated on the client. ([#818](https://github.com/justeattakeaway/pie/pull/818)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Changed] - Removed the DependantMap type and replaced all references with Lit's own PropertyValues helper. This provides exactly the same strongly typed map for a component's properties which makes our own type a little redundant. [Reference](https://lit.dev/docs/components/lifecycle/#typescript-types-for-changedproperties) ([#818](https://github.com/justeattakeaway/pie/pull/818)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.8.0

### Minor Changes

- [Changed] - Update RTL mixin to infer dir by default and document ([#745](https://github.com/justeattakeaway/pie/pull/745)) by [@raoufswe](https://github.com/raoufswe)

## 0.7.0

### Minor Changes

- [Changed] - Add js/ts linting and fix errors ([#653](https://github.com/justeattakeaway/pie/pull/653)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.6.0

### Minor Changes

- [Changed] - Improve TS typings in RTL mixin and provde extendable prop interface for components ([#623](https://github.com/justeattakeaway/pie/pull/623)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.5.0

### Minor Changes

- [Removed] - Function for CSS loading in Safari visual tests due to fix on Percy side. ([#575](https://github.com/justeattakeaway/pie/pull/575)) by [@JoshuaNg2332](https://github.com/JoshuaNg2332)

## 0.4.0

### Minor Changes

- [Added] - New function to fix CSS loading in Safari Percy tests ([#534](https://github.com/justeattakeaway/pie/pull/534)) by [@siggerzz](https://github.com/siggerzz)

## 0.3.0

### Minor Changes

- [Added] - new WebComponentTestWrapper test component for adding labels to visual tests ([#519](https://github.com/justeattakeaway/pie/pull/519)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - a helper module to generate all prop variants of a given component ([#499](https://github.com/justeattakeaway/pie/pull/499)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - `required` property decorator ([#530](https://github.com/justeattakeaway/pie/pull/530)) by [@raoufswe](https://github.com/raoufswe)

- [Changed] - Make pie-webc-core public ([#523](https://github.com/justeattakeaway/pie/pull/523)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.2.0

### Minor Changes

- [Added] - Property validation decorator ([#491](https://github.com/justeattakeaway/pie/pull/491)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.1.0

### Minor Changes

- [Added] - RTL Mixin and base project ([#478](https://github.com/justeattakeaway/pie/pull/478)) by [@jamieomaguire](https://github.com/jamieomaguire)
