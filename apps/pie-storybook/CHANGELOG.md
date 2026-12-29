# Changelog

## 1.93.4

### Patch Changes

- Updated dependencies [[`a68ddea`](https://github.com/justeattakeaway/pie/commit/a68ddea1828ab8377c618c7499e0b68580cfeb00)]:
  - @justeat/pie-design-tokens@7.17.0
  - @justeattakeaway/pie-css@1.9.5

## 1.93.3

### Patch Changes

- Updated dependencies [[`0410423`](https://github.com/justeattakeaway/pie/commit/0410423d2548474fa6551549d6a6df8caf30d359)]:
  - @justeattakeaway/pie-icons-webc@1.33.0
  - @justeattakeaway/pie-webc@1.4.3

## 1.93.2

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@1.4.2

## 1.93.1

### Patch Changes

- [Updated] - `dompurify` to `3.5.2` to address high-risk XSS vulnerabilities ([#3415](https://github.com/justeattakeaway/pie/pull/3415)) by [@fernandofranca](https://github.com/fernandofranca)

- Updated dependencies []:
  - @justeattakeaway/pie-webc@1.4.1

## 1.93.0

### Minor Changes

- [Added] - Display each component's status as a `pie-tag` at the end of its sidebar item. ([#3412](https://github.com/justeattakeaway/pie/pull/3412)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - Added popover placement and surface sizing options, including scrolling for constrained content. ([#3406](https://github.com/justeattakeaway/pie/pull/3406)) by [@jamieomaguire](https://github.com/jamieomaguire)

  [Changed] - Split popover surface padding into block and inline CSS variables.

### Patch Changes

- [Changed] - Document and demonstrate using a `pie-button` in the `pie-list-item` `trailing` slot. ([#3413](https://github.com/justeattakeaway/pie/pull/3413)) by [@jamieomaguire](https://github.com/jamieomaguire)

- Updated dependencies [[`d3dfe44`](https://github.com/justeattakeaway/pie/commit/d3dfe44cc82adfb18e46a1fa56ae3c145fdaea8a)]:
  - @justeattakeaway/pie-webc@1.4.0

## 1.92.2

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@1.3.2

## 1.92.1

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@1.3.1

## 1.92.0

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

- [Added] - An npm setup section in the contribution guide, for new packages. ([#3381](https://github.com/justeattakeaway/pie/pull/3381)) by [@siggerzz](https://github.com/siggerzz)

  [Changed] - The CI Tooling page says that snapshots publish with trusted publishing, and what to do when a package is not on npm yet.

- Updated dependencies [[`97ecc27`](https://github.com/justeattakeaway/pie/commit/97ecc27a747230d538266dd6434ad784b4c7dc14)]:
  - @justeattakeaway/pie-webc@1.3.0
  - @justeattakeaway/pie-icons-webc@1.32.3

## 1.91.1

### Patch Changes

- Updated dependencies [[`cf43f53`](https://github.com/justeattakeaway/pie/commit/cf43f5376a3851bd2f76383d6df73ac7ed1c8bbf)]:
  - @justeattakeaway/pie-webc@1.2.1
  - @justeattakeaway/pie-css@1.9.4
  - @justeat/pie-design-tokens@7.16.1
  - @justeattakeaway/pie-icons-webc@1.32.2

## 1.91.0

### Minor Changes

- [Added] - Popover scaffolding ([#3386](https://github.com/justeattakeaway/pie/pull/3386)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`2ea3994`](https://github.com/justeattakeaway/pie/commit/2ea39948c3f0f8c99da165f24d576ec3e6e67fe9)]:
  - @justeattakeaway/pie-webc@1.2.0

## 1.90.11

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@1.1.8

## 1.90.10

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@1.1.7

## 1.90.9

### Patch Changes

- Updated dependencies [[`a87d3ed`](https://github.com/justeattakeaway/pie/commit/a87d3ed3127dd7a79389b1edd9fdffc9076f46c2)]:
  - @justeattakeaway/pie-icons-webc@1.32.1
  - @justeattakeaway/pie-webc@1.1.6

## 1.90.8

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@1.1.5

## 1.90.7

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@1.1.4

## 1.90.6

### Patch Changes

- Updated dependencies [[`400f709`](https://github.com/justeattakeaway/pie/commit/400f7098cadc6632c0584ede5bfd0d27e025a854)]:
  - @justeattakeaway/pie-icons-webc@1.32.0
  - @justeattakeaway/pie-webc@1.1.3

## 1.90.5

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@1.1.2

## 1.90.4

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@1.1.1

## 1.90.3

### Patch Changes

- Updated dependencies [[`7dff68c`](https://github.com/justeattakeaway/pie/commit/7dff68ca731b7ad07387aa2da23ac51a8d030fb7)]:
  - @justeattakeaway/pie-webc@1.1.0
  - @justeattakeaway/pie-icons-webc@1.31.1

## 1.90.2

### Patch Changes

- Updated dependencies [[`18d05e6`](https://github.com/justeattakeaway/pie/commit/18d05e6f87f8cde6ef8522266b5d1f98c38961f2)]:
  - @justeattakeaway/pie-icons-webc@1.31.0
  - @justeattakeaway/pie-webc@1.0.8

## 1.90.1

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@1.0.7

## 1.90.0

### Minor Changes

- [Added] - `aria` prop with a `label` option for the `aria-label` of the select element ([#3324](https://github.com/justeattakeaway/pie/pull/3324)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@1.0.6

## 1.89.29

### Patch Changes

- Updated dependencies [[`06635ab`](https://github.com/justeattakeaway/pie/commit/06635ab7aa120aeefdece183bcab2ca7580c4310)]:
  - @justeat/pie-design-tokens@7.16.0
  - @justeattakeaway/pie-webc@1.0.5
  - @justeattakeaway/pie-css@1.9.3

## 1.89.28

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@1.0.4

## 1.89.27

### Patch Changes

- Updated dependencies [[`3668da6`](https://github.com/justeattakeaway/pie/commit/3668da65fc9644587a110f0e3234aeb5a3a3cb6d)]:
  - @justeattakeaway/pie-css@1.9.2
  - @justeattakeaway/pie-webc@1.0.3

## 1.89.26

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@1.0.2

## 1.89.25

### Patch Changes

- Updated dependencies [[`2d33784`](https://github.com/justeattakeaway/pie/commit/2d33784c0fcd25b3cb1f6b6e381201e848376213)]:
  - @justeattakeaway/pie-icons-webc@1.30.0
  - @justeattakeaway/pie-webc@1.0.1

## 1.89.24

### Patch Changes

- Updated dependencies [[`9ce3d25`](https://github.com/justeattakeaway/pie/commit/9ce3d2572994a0bca92f9f6a8d1ab7671b55dc8e)]:
  - @justeattakeaway/pie-webc@1.0.0

## 1.89.23

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@0.12.8

## 1.89.22

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@0.12.7

## 1.89.21

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@0.12.6

## 1.89.20

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@0.12.5

## 1.89.19

### Patch Changes

- [Changed] - Removed the viewport collision detection from `pie-tooltip`. The panel now always renders at the `position` given, without flipping side, shifting alignment or otherwise repositioning to avoid the viewport or a clipping scroll container. ([#3254](https://github.com/justeattakeaway/pie/pull/3254)) by [@jamieomaguire](https://github.com/jamieomaguire)

- Updated dependencies []:
  - @justeattakeaway/pie-webc@0.12.4

## 1.89.18

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@0.12.3

## 1.89.17

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@0.12.2
  - @justeattakeaway/pie-icons-webc@1.29.5

## 1.89.16

### Patch Changes

- [Added] - New `focusPanel()` method for dialog mode, which moves focus to the panel's content so screen readers announce the content, followed by the dialog's name and role, once each, on every screen reader. The content is `tabindex="-1"` in dialog mode, never reached by Tab, and the panel's own controls stay next in the tab sequence. The method waits for the panel's opening update to commit, then retries the focus move until it lands, and resolves to `true` once focus is in place, or `false` if the panel is closed or in tooltip mode. No waiting is needed on the consumer's side: call it straight after setting `isOpen`. ([#3225](https://github.com/justeattakeaway/pie/pull/3225)) by [@jamieomaguire](https://github.com/jamieomaguire)

  [Changed] - In dialog mode the panel no longer carries `aria-describedby`. With `focusPanel()` moving focus to the content, the content is announced as the focused element, so a description would either do nothing, as VoiceOver does not announce a dialog's description when focus enters it ([WebKit bug 282773](https://bugs.webkit.org/show_bug.cgi?id=282773)), or say the content a second time, as NVDA and JAWS announce the description in addition to the focused content.

  [Fixed] - Each tooltip now generates a unique heading id per instance. HTML requires an id to be unique within a tree and WAI-ARIA treats a duplicate as an author error where the user agent uses the first matching element, so the panel's `aria-labelledby` no longer relies on that fallback when several tooltips are on one page.

  [Removed] - The `pie-tooltip-body` `data-test-id` from the body wrapper around the heading and content. The wrapper itself stays, but its test id was referenced by nothing in the component's own test suite; the `pie-tooltip-content` test id covers the panel's text and is the focus target in dialog mode.

  [Fixed] - Escape now dismisses the panel even when no `triggers` are configured. Previously Escape was only watched while at least one trigger was set, so a panel driven without `triggers`, such as an onboarding tour step, needed its own key handling.

  [Fixed] - The onboarding tour story now opens and focuses the next step before closing the previous one, so focus never lands in a panel that is already `aria-hidden`. Previously the screen reader dropped focus mid-transition and announced later steps as a bare dialog with no description.

- [Changed] - A dismissible panel now presents as a non-modal dialog, not a tooltip. A close button invites the user inside the panel, and content a user enters is announced through focus, and a `role="tooltip"` panel must not contain focusable elements. Dismissible panels therefore need `heading` or `aria.label` for their accessible name, and the trigger should set `haspopup="dialog"` and track `expanded`. Tooltip mode is now strictly for hover- and focus-followed, non-dismissible panels. ([#3225](https://github.com/justeattakeaway/pie/pull/3225)) by [@jamieomaguire](https://github.com/jamieomaguire)

  [Fixed] - The panel's action-row layout class is now applied only when the `action` slot has content, rather than whenever the panel presents as a dialog. Dismissible panels without an action button no longer reserve the action row's height.

  [Changed] - The tooltip-mode trigger guidance now recommends giving the `pie-tooltip` element itself an `id` and pointing a plain HTML trigger's `aria-describedby` at it, rather than adding an `id` to the element in the `content` slot. A PIE component trigger still cannot carry an IDREF across its shadow boundary, so it passes the panel's text through the new `aria.description` property instead of `aria.label`.

  [Added] - New "Screen readers" stories under Components/Tooltip showing every trigger wiring, tooltip and dialog mode, with and without headings, close buttons, and a system-opened dialog with actions, as live, runnable examples alongside the README guidance.

- Updated dependencies []:
  - @justeattakeaway/pie-webc@0.12.1

## 1.89.15

### Patch Changes

- Updated dependencies [[`7a546e4`](https://github.com/justeattakeaway/pie/commit/7a546e44942083ca9174a208278c24df0ae71bd2)]:
  - @justeat/pie-design-tokens@7.15.1
  - @justeattakeaway/pie-css@1.9.1

## 1.89.14

### Patch Changes

- [Added] - Viewport collision detection for `pie-tooltip`. The panel now repositions itself — flipping to the opposite side and/or shifting its alignment — when its preferred `position` would collide with the viewport or a clipping scroll container. This behaviour is always on and cannot be disabled. ([#3211](https://github.com/justeattakeaway/pie/pull/3211)) by [@jamieomaguire](https://github.com/jamieomaguire)

- Updated dependencies [[`383412f`](https://github.com/justeattakeaway/pie/commit/383412f0a6a20bd2862899cbcf67d108727d9414)]:
  - @justeattakeaway/pie-webc@0.12.0

## 1.89.13

### Patch Changes

- [Updated] - `dompurify` [3.4.8 > 3.4.15](https://github.com/cure53/DOMPurify/compare/3.4.8...3.4.15) ([#3204](https://github.com/justeattakeaway/pie/pull/3204)) by [@siggerzz](https://github.com/siggerzz)

- Updated dependencies [[`7b8d860`](https://github.com/justeattakeaway/pie/commit/7b8d86031062564e46029fc4c57a3f38898656c9), [`d7925e0`](https://github.com/justeattakeaway/pie/commit/d7925e0c07d18ecfe6c58c48235c174e4dc71868)]:
  - @justeat/pie-design-tokens@7.15.0
  - @justeattakeaway/pie-css@1.9.0
  - @justeattakeaway/pie-webc@0.11.21
  - @justeattakeaway/pie-icons-webc@1.29.4

## 1.89.12

### Patch Changes

- Updated dependencies [[`9438d1b`](https://github.com/justeattakeaway/pie/commit/9438d1b0e395439c6a451b4fd0ef1fe313676bcd)]:
  - @justeattakeaway/pie-css@1.8.1

## 1.89.11

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@0.11.20

## 1.89.10

### Patch Changes

- Updated dependencies [[`efb9e72`](https://github.com/justeattakeaway/pie/commit/efb9e722981bbe2304b5a1a448fb6dace56e9f42)]:
  - @justeattakeaway/pie-css@1.8.0
  - @justeattakeaway/pie-icons-webc@1.29.3
  - @justeattakeaway/pie-webc@0.11.19

## 1.89.9

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@0.11.18

## 1.89.8

### Patch Changes

- Updated dependencies [[`e21b220`](https://github.com/justeattakeaway/pie/commit/e21b2205b06a2d524686414dd35f6025333539ad)]:
  - @justeattakeaway/pie-css@1.7.0
  - @justeattakeaway/pie-webc@0.11.17
  - @justeattakeaway/pie-icons-webc@1.29.2

## 1.89.7

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@0.11.16

## 1.89.6

### Patch Changes

- Updated dependencies [[`3d7d0f2`](https://github.com/justeattakeaway/pie/commit/3d7d0f2610d9cf95b628ce1e6045157e63857cf0)]:
  - @justeattakeaway/pie-css@1.6.0
  - @justeattakeaway/pie-webc@0.11.15
  - @justeattakeaway/pie-icons-webc@1.29.1

## 1.89.5

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@0.11.14

## 1.89.4

### Patch Changes

- [Changed] - set the tag variant for alpha status to neutral ([#3141](https://github.com/justeattakeaway/pie/pull/3141)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - Documentation and code example of wrapping pie-radio components in custom markup inside the radio-group ([#3144](https://github.com/justeattakeaway/pie/pull/3144)) by [@jamieomaguire](https://github.com/jamieomaguire)

- Updated dependencies [[`69ed425`](https://github.com/justeattakeaway/pie/commit/69ed4254b81db47e7dec69e6312b46af93e2325a)]:
  - @justeattakeaway/pie-icons-webc@1.29.0
  - @justeattakeaway/pie-webc@0.11.13

## 1.89.3

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-icons-webc@1.28.1
  - @justeattakeaway/pie-webc@0.11.12

## 1.89.2

### Patch Changes

- [Added] - Long text, compact list story covering first line alignment of leading, trailing and meta content ([#3115](https://github.com/justeattakeaway/pie/pull/3115)) by [@jamieomaguire](https://github.com/jamieomaguire)

  [Added] - Long meta text, compact list story covering a compact item whose meta text wraps

- [Removed] - remove empty data-table stories ([#3128](https://github.com/justeattakeaway/pie/pull/3128)) by [@maledr5](https://github.com/maledr5)

- [Added] - `thumbnail` option for the trailing content control in the list stories ([#3115](https://github.com/justeattakeaway/pie/pull/3115)) by [@jamieomaguire](https://github.com/jamieomaguire)

  [Fixed] - Radio and checkbox selection list stories now disable the containing group rather than each list item, so the group propagates its disabled state to the rows, their controls and any slotted tag
  [Changed] - Individually disabled switch and button rows now dim their slotted tag and thumbnail, matching the recommended usage
  [Changed] - Disabled tag behaviour test story also covers slotted thumbnails

- Updated dependencies []:
  - @justeattakeaway/pie-webc@0.11.11

## 1.89.1

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@0.11.10

## 1.89.0

### Minor Changes

- [Added] - character limit example in teatarea's WithLabel story ([#3106](https://github.com/justeattakeaway/pie/pull/3106)) by [@KatarinaNeskovic](https://github.com/KatarinaNeskovic)

### Patch Changes

- Updated dependencies [[`2112542`](https://github.com/justeattakeaway/pie/commit/211254298feb069d4b59c34c04b7e9535e3c421f), [`0767fcb`](https://github.com/justeattakeaway/pie/commit/0767fcbcbc618aac34c91a6f731f47a7035d2845)]:
  - @justeattakeaway/pie-icons-webc@1.28.0
  - @justeattakeaway/pie-css@1.5.0
  - @justeattakeaway/pie-webc@0.11.9

## 1.88.3

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@0.11.8

## 1.88.2

### Patch Changes

- Updated dependencies [[`0f44ca1`](https://github.com/justeattakeaway/pie/commit/0f44ca14bb50ad75186e74747d92af8bab8e12fe)]:
  - @justeattakeaway/pie-css@1.4.0
  - @justeattakeaway/pie-webc@0.11.7
  - @justeattakeaway/pie-icons-webc@1.27.3

## 1.88.1

### Patch Changes

- [Added] - hasDivider as a reactive control to pie-list stories and set to true by default ([#3099](https://github.com/justeattakeaway/pie/pull/3099)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 1.88.0

### Minor Changes

- [Added] - New hasDivider prop for optionally setting dividers on pie-list-item components. ([#3096](https://github.com/justeattakeaway/pie/pull/3096)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- [Changed] - Exclude non-story exports from the pie-list storybook file ([#3093](https://github.com/justeattakeaway/pie/pull/3093)) by [@jamieomaguire](https://github.com/jamieomaguire)

- Updated dependencies [[`f221e17`](https://github.com/justeattakeaway/pie/commit/f221e17771aa368d25a435226a169a4a4316877e)]:
  - @justeattakeaway/pie-css@1.3.3
  - @justeattakeaway/pie-webc@0.11.6

## 1.87.4

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@0.11.5
  - @justeattakeaway/pie-icons-webc@1.27.2

## 1.87.3

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@0.11.4

## 1.87.2

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@0.11.3

## 1.87.1

### Patch Changes

- Updated dependencies [[`ce29f7a`](https://github.com/justeattakeaway/pie/commit/ce29f7ae238fb5f6b47c4d5ccd86e199138fc728)]:
  - @justeat/pie-design-tokens@7.14.3
  - @justeattakeaway/pie-css@1.3.2
  - @justeattakeaway/pie-webc@0.11.2

## 1.87.0

### Minor Changes

- [Added] - Stories using pie-checkbox in pie-list-item ([#3053](https://github.com/justeattakeaway/pie/pull/3053)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@0.11.1

## 1.86.4

### Patch Changes

- Updated dependencies [[`8b46c8a`](https://github.com/justeattakeaway/pie/commit/8b46c8ab6e9ede6b43fd94b009886542e20ca248)]:
  - @justeattakeaway/pie-webc@0.11.0

## 1.86.3

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@0.10.37

## 1.86.2

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-icons-webc@1.27.1
  - @justeattakeaway/pie-webc@0.10.36

## 1.86.1

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@0.10.35

## 1.86.0

### Minor Changes

- [Added] - aria prop ([#3026](https://github.com/justeattakeaway/pie/pull/3026)) by [@KatarinaNeskovic](https://github.com/KatarinaNeskovic)

### Patch Changes

- Updated dependencies [[`a616d05`](https://github.com/justeattakeaway/pie/commit/a616d05e1af03de1e0f32595ae0bd399cbe7de1f), [`abe8453`](https://github.com/justeattakeaway/pie/commit/abe8453d6973f69e96e6ed6914dad38be31364cd)]:
  - @justeat/pie-design-tokens@7.14.2
  - @justeattakeaway/pie-icons-webc@1.27.0
  - @justeattakeaway/pie-webc@0.10.34
  - @justeattakeaway/pie-css@1.3.1

## 1.85.3

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@0.10.33

## 1.85.2

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@0.10.32

## 1.85.1

### Patch Changes

- Updated dependencies [[`263d435`](https://github.com/justeattakeaway/pie/commit/263d43519df6caa234ac8e6648d228bead1f29c6)]:
  - @justeattakeaway/pie-icons-webc@1.26.0
  - @justeattakeaway/pie-webc@0.10.31

## 1.85.0

### Minor Changes

- [Changed] - update pie-tokens version ([#3008](https://github.com/justeattakeaway/pie/pull/3008)) by [@maledr5](https://github.com/maledr5)

### Patch Changes

- Updated dependencies [[`56c23f1`](https://github.com/justeattakeaway/pie/commit/56c23f194ccb55e4cc064f7426022341dfacef39)]:
  - @justeattakeaway/pie-css@1.3.0
  - @justeattakeaway/pie-webc@0.10.30
  - @justeattakeaway/pie-icons-webc@1.25.4

## 1.84.1

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@0.10.29

## 1.84.0

### Minor Changes

- [Added] - New pie list examples for the plain text list/list item ([#2989](https://github.com/justeattakeaway/pie/pull/2989)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@0.10.28

## 1.83.0

### Minor Changes

- [Added] reusable container class for having fixed widths ([#2972](https://github.com/justeattakeaway/pie/pull/2972)) by [@fernandofranca](https://github.com/fernandofranca)

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@0.10.27

## 1.82.5

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@0.10.26

## 1.82.4

### Patch Changes

- [Fixed] - update docs ([#2985](https://github.com/justeattakeaway/pie/pull/2985)) by [@raoufswe](https://github.com/raoufswe)

- Updated dependencies []:
  - @justeattakeaway/pie-icons-webc@1.25.3
  - @justeattakeaway/pie-webc@0.10.25

## 1.82.3

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@0.10.24
  - @justeattakeaway/pie-icons-webc@1.25.2

## 1.82.2

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@0.10.23

## 1.82.1

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@0.10.22

## 1.82.0

### Minor Changes

- [Fixed] - assistive text to announce correctly in screen readers ([#2954](https://github.com/justeattakeaway/pie/pull/2954)) by [@raoufswe](https://github.com/raoufswe)

- [Changed] - Updated form components and Storybook stories to pass assistive copy via `pie-assistive-text` `message` prop instead of slot content, aligning usage with the new `pie-assistive-text` API. ([#2954](https://github.com/justeattakeaway/pie/pull/2954)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- Updated dependencies [[`da31857`](https://github.com/justeattakeaway/pie/commit/da318577ba5f2fd6f9d31b1c8312d0b37c772ba0)]:
  - @justeattakeaway/pie-css@1.2.0
  - @justeattakeaway/pie-webc@0.10.21
  - @justeattakeaway/pie-icons-webc@1.25.1

## 1.81.2

### Patch Changes

- Updated dependencies [[`a73efa4`](https://github.com/justeattakeaway/pie/commit/a73efa4ec337007d3e6fda0817441aef63e16e37)]:
  - @justeattakeaway/pie-css@1.1.3
  - @justeattakeaway/pie-webc@0.10.20

## 1.81.1

### Patch Changes

- Updated dependencies [[`2dea535`](https://github.com/justeattakeaway/pie/commit/2dea535e7d9877684d01872684ad54238fb00914)]:
  - @justeattakeaway/pie-icons-webc@1.25.0
  - @justeattakeaway/pie-webc@0.10.19

## 1.81.0

### Minor Changes

- [Added] - added size small as a props with styling according to figma ([#2814](https://github.com/justeattakeaway/pie/pull/2814)) by [@nindyahapsari](https://github.com/nindyahapsari)

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@0.10.18

## 1.80.0

### Minor Changes

- [Added] - External html label association via element internals to `pie-switch` ([#2919](https://github.com/justeattakeaway/pie/pull/2919)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@0.10.17

## 1.79.4

### Patch Changes

- [Updated] - Internal dependencies ([#2913](https://github.com/justeattakeaway/pie/pull/2913)) by [@siggerzz](https://github.com/siggerzz)

- Updated dependencies [[`de178ad`](https://github.com/justeattakeaway/pie/commit/de178ad7140252380280fd2c01ab2e16eb15175b), [`c68895c`](https://github.com/justeattakeaway/pie/commit/c68895c3e191be73aa54c81a31e4fa38f88c2ba1)]:
  - @justeattakeaway/pie-icons-webc@1.24.3
  - @justeattakeaway/pie-css@1.1.2
  - @justeattakeaway/pie-webc@0.10.16

## 1.79.3

### Patch Changes

- Updated dependencies [[`383b940`](https://github.com/justeattakeaway/pie/commit/383b9408d880e6fcd3576a80a9fd2c42cd75bb9d)]:
  - @justeattakeaway/pie-icons-webc@1.24.2
  - @justeattakeaway/pie-webc@0.10.15

## 1.79.2

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@0.10.14

## 1.79.1

### Patch Changes

- [Updated] - Dependencies ([#2874](https://github.com/justeattakeaway/pie/pull/2874)) by [@siggerzz](https://github.com/siggerzz)

- Updated dependencies [[`fc9adc8`](https://github.com/justeattakeaway/pie/commit/fc9adc8e1fe3b00e2f03c0f24d802ca34d8a8ea9)]:
  - @justeattakeaway/pie-icons-webc@1.24.1
  - @justeattakeaway/pie-webc@0.10.13

## 1.79.0

### Minor Changes

- [Added] - Demo story to pie-card showing how to create card grids where cards on each row match the height of the tallest card in that row ([#2882](https://github.com/justeattakeaway/pie/pull/2882)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@0.10.12

## 1.78.0

### Minor Changes

- [Added] - maxlength prop to the pie-textarea component ([#2840](https://github.com/justeattakeaway/pie/pull/2840)) by [@KatarinaNeskovic](https://github.com/KatarinaNeskovic)

- [Deleted] - Example Form story for pie-textarea ([#2870](https://github.com/justeattakeaway/pie/pull/2870)) by [@KatarinaNeskovic](https://github.com/KatarinaNeskovic)

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@0.10.11

## 1.77.1

### Patch Changes

- Updated dependencies [[`c272cb5`](https://github.com/justeattakeaway/pie/commit/c272cb59073e8864ed538228d35b7ade776732d2)]:
  - @justeattakeaway/pie-icons-webc@1.24.0
  - @justeattakeaway/pie-webc@0.10.10

## 1.77.0

### Minor Changes

- [Added] - Notification story with no actions ([#2853](https://github.com/justeattakeaway/pie/pull/2853)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`65bccca`](https://github.com/justeattakeaway/pie/commit/65bccca98915636b68b630d8e5e57ecc45ba6f15)]:
  - @justeattakeaway/pie-webc@0.10.9

## 1.76.0

### Minor Changes

- [Added] - LabelFit and LabelPosition properties for Checkbox label styling ([#2848](https://github.com/justeattakeaway/pie/pull/2848)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@0.10.8

## 1.75.6

### Patch Changes

- [Changed] - readded skipped tests now chromatic removed ([#2846](https://github.com/justeattakeaway/pie/pull/2846)) by [@ashleynolan](https://github.com/ashleynolan)

- [Added] - Support for `leadingAction` and `supportingAction` slots, allowing consumers to pass custom `pie-button` elements for full control over action rendering (e.g. icons, loading states, disabled states) ([#2824](https://github.com/justeattakeaway/pie/pull/2824)) by [@jamieomaguire](https://github.com/jamieomaguire)

- Updated dependencies [[`3f64f23`](https://github.com/justeattakeaway/pie/commit/3f64f23a59c0e3055bc56c9c9cd72f25b8129d18)]:
  - @justeattakeaway/pie-icons-webc@1.23.0
  - @justeattakeaway/pie-webc@0.10.7

## 1.75.5

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@0.10.6

## 1.75.4

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@0.10.5

## 1.75.3

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@0.10.4

## 1.75.2

### Patch Changes

- [Fixed] - small readme and docs update to pie-tag ([#2744](https://github.com/justeattakeaway/pie/pull/2744)) by [@ashleynolan](https://github.com/ashleynolan)

- [Changed] - Moved typography utility class docs to the introduction section and tidied up the page. Also link to it from the css setup page. ([#2818](https://github.com/justeattakeaway/pie/pull/2818)) by [@jamieomaguire](https://github.com/jamieomaguire)

- Updated dependencies [[`42a5c27`](https://github.com/justeattakeaway/pie/commit/42a5c2725e86e3af2c46df142b26e062945a957a), [`71f09eb`](https://github.com/justeattakeaway/pie/commit/71f09ebaa83ad17c2a23e93b131965f473a916c0)]:
  - @justeattakeaway/pie-css@1.1.1
  - @justeattakeaway/pie-icons-webc@1.22.0
  - @justeattakeaway/pie-webc@0.10.3

## 1.75.1

### Patch Changes

- Updated dependencies [[`bd921bf`](https://github.com/justeattakeaway/pie/commit/bd921bf4d45e820c83b2085ced2541245c891bec)]:
  - @justeattakeaway/pie-icons-webc@1.21.5
  - @justeattakeaway/pie-webc@0.10.2

## 1.75.0

### Minor Changes

- [Changed] - upgrading to storybook v10 ([#2767](https://github.com/justeattakeaway/pie/pull/2767)) by [@ashleynolan](https://github.com/ashleynolan)

### Patch Changes

- [Fixed] - Ensure assistive text renders in checkbox stories ([#2769](https://github.com/justeattakeaway/pie/pull/2769)) by [@jamieomaguire](https://github.com/jamieomaguire)

- Updated dependencies []:
  - @justeattakeaway/pie-icons-webc@1.21.4
  - @justeattakeaway/pie-webc@0.10.1

## 1.74.0

### Minor Changes

- [Changed] - updating minor pkg deps ([#2754](https://github.com/justeattakeaway/pie/pull/2754)) by [@ashleynolan](https://github.com/ashleynolan)

### Patch Changes

- Updated dependencies [[`961be67`](https://github.com/justeattakeaway/pie/commit/961be6728cb1e9b5bd4023437b84e6cdeada71b2)]:
  - @justeattakeaway/pie-webc@0.10.0
  - @justeattakeaway/pie-css@1.1.0
  - @justeattakeaway/pie-icons-webc@1.21.3

## 1.73.3

### Patch Changes

- Updated dependencies [[`31249c6`](https://github.com/justeattakeaway/pie/commit/31249c613e473c60d534551c7d6f2d768ad0d892)]:
  - @justeattakeaway/pie-css@1.0.0
  - @justeattakeaway/pie-icons-webc@1.21.2
  - @justeattakeaway/pie-webc@0.9.10

## 1.73.2

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@0.9.9

## 1.73.1

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@0.9.8

## 1.73.0

### Minor Changes

- [Added] - CSS only button stories ([#2729](https://github.com/justeattakeaway/pie/pull/2729)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`76e0750`](https://github.com/justeattakeaway/pie/commit/76e0750169bb9894b95548e9acee09a8ab339f5c)]:
  - @justeattakeaway/pie-css@0.32.0
  - @justeattakeaway/pie-webc@0.9.7
  - @justeattakeaway/pie-icons-webc@1.21.1

## 1.72.5

### Patch Changes

- Updated dependencies [[`8547a78`](https://github.com/justeattakeaway/pie/commit/8547a789ffddbc950b98d24c1a683feee3a407d8), [`5caa125`](https://github.com/justeattakeaway/pie/commit/5caa12502af479ecb618eb7f64458bcda4c43e74)]:
  - @justeattakeaway/pie-icons-webc@1.21.0
  - @justeattakeaway/pie-css@0.31.2
  - @justeattakeaway/pie-webc@0.9.6

## 1.72.4

### Patch Changes

- Updated dependencies [[`4e448d4`](https://github.com/justeattakeaway/pie/commit/4e448d48a8c4bdb04f28c136105cb7aa7bc6a0e0)]:
  - @justeattakeaway/pie-css@0.31.1
  - @justeattakeaway/pie-webc@0.9.5
  - @justeattakeaway/pie-icons-webc@1.20.8

## 1.72.3

### Patch Changes

- Updated dependencies [[`25ffbc9`](https://github.com/justeattakeaway/pie/commit/25ffbc9c435d18ae1ee3ae746e2a2dde12aa1371)]:
  - @justeattakeaway/pie-css@0.31.0
  - @justeattakeaway/pie-icons-webc@1.20.7
  - @justeattakeaway/pie-webc@0.9.4

## 1.72.2

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@0.9.3

## 1.72.1

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc@0.9.2

## 1.72.0

### Minor Changes

- [Added] - Added a Storybook introduction page linking to the agentic AI resources. ([#2707](https://github.com/justeattakeaway/pie/pull/2707)) by [@fernandofranca](https://github.com/fernandofranca)

### Patch Changes

- Updated dependencies [[`715efb5`](https://github.com/justeattakeaway/pie/commit/715efb5f685015184a68d95bd702254c8cd4b2b5)]:
  - @justeattakeaway/pie-css@0.30.0
  - @justeattakeaway/pie-icons-webc@1.20.6
  - @justeattakeaway/pie-webc@0.9.1

## 1.71.0

### Minor Changes

- [Updated] - import some story docs from their packages ([#2706](https://github.com/justeattakeaway/pie/pull/2706)) by [@raoufswe](https://github.com/raoufswe)

- [Added] - pie-css to include new caption italic utility class ([#2708](https://github.com/justeattakeaway/pie/pull/2708)) by [@raoufswe](https://github.com/raoufswe)

  [Updated] - pie-css to store utility class docs

### Patch Changes

- Updated dependencies [[`86e5a4d`](https://github.com/justeattakeaway/pie/commit/86e5a4d44ad202d1884d329c9b2b9ceb65ba8488), [`08fb264`](https://github.com/justeattakeaway/pie/commit/08fb2646a3d4f370ff368707e2bab75b0c0fb177)]:
  - @justeattakeaway/pie-webc@0.9.0
  - @justeattakeaway/pie-css@0.29.0
  - @justeattakeaway/pie-icons-webc@1.20.5

## 1.70.1

### Patch Changes

- Updated dependencies [[`b6b49de`](https://github.com/justeattakeaway/pie/commit/b6b49de3535874a15788380bb4673edc1af9e776)]:
  - @justeattakeaway/pie-webc@0.8.6
  - @justeattakeaway/pie-css@0.28.1
  - @justeattakeaway/pie-icons-webc@1.20.4

## 1.70.0

### Minor Changes

- [Added] - Stories and documentation for a css-only radio input class provided by pie-css ([#2700](https://github.com/justeattakeaway/pie/pull/2700)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Changed] - use pie-webc for story imports ([#2703](https://github.com/justeattakeaway/pie/pull/2703)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- [Fixed] - Prevent ColorMode decorator from triggering a ton of re-renders which locks up the page/causes flickering of code snippets ([#2701](https://github.com/justeattakeaway/pie/pull/2701)) by [@jamieomaguire](https://github.com/jamieomaguire)

- Updated dependencies [[`4e4e76a`](https://github.com/justeattakeaway/pie/commit/4e4e76a9b667bc62739c089712c9c007287dbb87)]:
  - @justeattakeaway/pie-css@0.28.0
  - @justeattakeaway/pie-webc@0.8.5
  - @justeattakeaway/pie-icons-webc@1.20.3

## 1.69.0

### Minor Changes

- [Updated] - update design tokens to v7.11.1 ([#2696](https://github.com/justeattakeaway/pie/pull/2696)) by [@nindyahapsari](https://github.com/nindyahapsari)

### Patch Changes

- Updated dependencies [[`09b544f`](https://github.com/justeattakeaway/pie/commit/09b544fff345f95d84e11d96b45620411ee99793), [`8e693f3`](https://github.com/justeattakeaway/pie/commit/8e693f3010125d5367584e4e5e8934f8ecf2f42d)]:
  - @justeattakeaway/pie-modal@1.25.0
  - @justeattakeaway/pie-css@0.27.0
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
  - @justeattakeaway/pie-icons-webc@1.20.2

## 1.68.1

### Patch Changes

- Updated dependencies [[`c6fcedc`](https://github.com/justeattakeaway/pie/commit/c6fcedc76232ea5898b25bbebfdc95c4ee544798)]:
  - @justeattakeaway/pie-css@0.26.2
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
  - @justeattakeaway/pie-icons-webc@1.20.1

## 1.68.0

### Minor Changes

- [Added] - support a fill prop ([#2685](https://github.com/justeattakeaway/pie/pull/2685)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- Updated dependencies [[`7bf9b2d`](https://github.com/justeattakeaway/pie/commit/7bf9b2dccde2f57e3e67ee3ee948905dae6deba4)]:
  - @justeattakeaway/pie-icons-webc@1.20.0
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

## 1.67.0

### Minor Changes

- [Added] - ghost-dark and ghost-inverse-light stories for Button variants ([#2680](https://github.com/justeattakeaway/pie/pull/2680)) by [@fernandofranca](https://github.com/fernandofranca)

### Patch Changes

- Updated dependencies [[`84bfb40`](https://github.com/justeattakeaway/pie/commit/84bfb4063d5012c234fe5801716c401a5a737ad9), [`84bfb40`](https://github.com/justeattakeaway/pie/commit/84bfb4063d5012c234fe5801716c401a5a737ad9), [`84bfb40`](https://github.com/justeattakeaway/pie/commit/84bfb4063d5012c234fe5801716c401a5a737ad9), [`84bfb40`](https://github.com/justeattakeaway/pie/commit/84bfb4063d5012c234fe5801716c401a5a737ad9)]:
  - @justeattakeaway/pie-button@1.12.0
  - @justeattakeaway/pie-modal@1.24.2
  - @justeattakeaway/pie-cookie-banner@1.7.5
  - @justeattakeaway/pie-toast@0.12.20
  - @justeattakeaway/pie-toast-provider@0.7.21

## 1.66.0

### Minor Changes

- [Added] - Stories for Spinner and IconButton ([#2681](https://github.com/justeattakeaway/pie/pull/2681)) by [@fernandofranca](https://github.com/fernandofranca)

- [Added] - basic html markup for data table component ([#2555](https://github.com/justeattakeaway/pie/pull/2555)) by [@thejfreitas](https://github.com/thejfreitas)

- [Updated] "light (container-default)" background to follow the current mode ([#2681](https://github.com/justeattakeaway/pie/pull/2681)) by [@fernandofranca](https://github.com/fernandofranca)

- [Added] - additionalRows new property and enabling cells to render components isntead of only primitives ([#2555](https://github.com/justeattakeaway/pie/pull/2555)) by [@thejfreitas](https://github.com/thejfreitas)

- [Added] - Dark mode support to stories and remove hard coded background colours, using imported design tokens instead. ([#2679](https://github.com/justeattakeaway/pie/pull/2679)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - pie-data-table basic styling and properties structure ([#2555](https://github.com/justeattakeaway/pie/pull/2555)) by [@thejfreitas](https://github.com/thejfreitas)

### Patch Changes

- [Updated] - testing story background color for icon-button ghost-inverse ([#2681](https://github.com/justeattakeaway/pie/pull/2681)) by [@fernandofranca](https://github.com/fernandofranca)

- [Updated] - Testing Storybook props-display background color on dark mode ([#2681](https://github.com/justeattakeaway/pie/pull/2681)) by [@fernandofranca](https://github.com/fernandofranca)

- [Updated] - testing story background color for icon-button inverse ([#2681](https://github.com/justeattakeaway/pie/pull/2681)) by [@fernandofranca](https://github.com/fernandofranca)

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

## 1.65.2

### Patch Changes

- Updated dependencies [[`b9bd6c8`](https://github.com/justeattakeaway/pie/commit/b9bd6c8bacdcb8e8e8fac69872bdf2a51ba8f5a6), [`ca28e6d`](https://github.com/justeattakeaway/pie/commit/ca28e6d353d242a472cb07ac3a7c2ad247a59758), [`ca28e6d`](https://github.com/justeattakeaway/pie/commit/ca28e6d353d242a472cb07ac3a7c2ad247a59758)]:
  - @justeattakeaway/pie-icons-webc@1.19.0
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

## 1.65.1

### Patch Changes

- Updated dependencies [[`4ef6f98`](https://github.com/justeattakeaway/pie/commit/4ef6f982ec6366f7100ca6da5dee569c307e0a64)]:
  - @justeattakeaway/pie-modal@1.23.0
  - @justeattakeaway/pie-cookie-banner@1.7.2

## 1.65.0

### Minor Changes

- [Added] - Icon button primary-alternative-dark variant ([#2674](https://github.com/justeattakeaway/pie/pull/2674)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - chromatic setup ([#2669](https://github.com/justeattakeaway/pie/pull/2669)) by [@ashleynolan](https://github.com/ashleynolan)

- [Added] - primary-alternative-dark button variant ([#2674](https://github.com/justeattakeaway/pie/pull/2674)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`4a7eed5`](https://github.com/justeattakeaway/pie/commit/4a7eed591afa3f435125c02c1a487dddb8c5e233), [`4a7eed5`](https://github.com/justeattakeaway/pie/commit/4a7eed591afa3f435125c02c1a487dddb8c5e233)]:
  - @justeattakeaway/pie-icon-button@2.5.0
  - @justeattakeaway/pie-button@1.11.0
  - @justeattakeaway/pie-cookie-banner@1.7.1
  - @justeattakeaway/pie-modal@1.22.5
  - @justeattakeaway/pie-notification@0.21.3
  - @justeattakeaway/pie-toast@0.12.17
  - @justeattakeaway/pie-toast-provider@0.7.18

## 1.64.0

### Minor Changes

- [Added] - Tag story that has Icon + Text ([#2666](https://github.com/justeattakeaway/pie/pull/2666)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - New Cookie Banner property `openLinksInSameTab` which, when true, opens external links in the same tab and when false opens them in a new tab. ([#2649](https://github.com/justeattakeaway/pie/pull/2649)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`0821b55`](https://github.com/justeattakeaway/pie/commit/0821b5545fae10da93bb541a49e04c365b7a6534), [`dcb7d41`](https://github.com/justeattakeaway/pie/commit/dcb7d418f4a862da45869df69bc2fb5aa2019377), [`cface11`](https://github.com/justeattakeaway/pie/commit/cface11e9fbb32719354c210f90f2df3a2bf8cea)]:
  - @justeattakeaway/pie-cookie-banner@1.7.0
  - @justeattakeaway/pie-tag@0.22.4
  - @justeattakeaway/pie-modal@1.22.4

## 1.63.0

### Minor Changes

- [Added] - support primary-alternative ([#2658](https://github.com/justeattakeaway/pie/pull/2658)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- [Updated] - pie-design-tokens to v7.10.2 ([#2660](https://github.com/justeattakeaway/pie/pull/2660)) by [@raoufswe](https://github.com/raoufswe)

- Updated dependencies [[`30d7e8d`](https://github.com/justeattakeaway/pie/commit/30d7e8da1feb3ab9514b1089cf1bd53f44718d3d), [`e24f74b`](https://github.com/justeattakeaway/pie/commit/e24f74b99a27070a0e27a9440814d4b660631b11)]:
  - @justeattakeaway/pie-icon-button@2.4.0
  - @justeattakeaway/pie-modal@1.22.3
  - @justeattakeaway/pie-css@0.26.1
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
  - @justeattakeaway/pie-icons-webc@1.18.2

## 1.62.0

### Minor Changes

- [Added] - typography utility docs ([#2628](https://github.com/justeattakeaway/pie/pull/2628)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`563a638`](https://github.com/justeattakeaway/pie/commit/563a6389880f88e5fe654b73b8eaac558bdecde5)]:
  - @justeattakeaway/pie-css@0.26.0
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
  - @justeattakeaway/pie-icons-webc@1.18.1

## 1.61.6

### Patch Changes

- Updated dependencies [[`1b3835c`](https://github.com/justeattakeaway/pie/commit/1b3835c25c019165b0e536897fa3ff4886aa5ebf), [`161b519`](https://github.com/justeattakeaway/pie/commit/161b5193db8105bb042f633235b7a3f00c28e743), [`b95891b`](https://github.com/justeattakeaway/pie/commit/b95891b441a5136caab5a40788e0ca9e1f8ca950), [`5531286`](https://github.com/justeattakeaway/pie/commit/5531286389bc6919ddcc7e5f15913ab313f52084)]:
  - @justeattakeaway/pie-icons-webc@1.18.0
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

## 1.61.5

### Patch Changes

- Updated dependencies [[`c27dbfc`](https://github.com/justeattakeaway/pie/commit/c27dbfc0ea3da5ab781a5d4913b5d2b05ca1ad52)]:
  - @justeattakeaway/pie-modal@1.22.0
  - @justeattakeaway/pie-cookie-banner@1.6.37

## 1.61.4

### Patch Changes

- Updated dependencies [[`3e5b455`](https://github.com/justeattakeaway/pie/commit/3e5b4552503f0faaef82064a93ce807981d3cc8a)]:
  - @justeattakeaway/pie-checkbox@1.0.0
  - @justeattakeaway/pie-checkbox-group@1.0.0
  - @justeattakeaway/pie-radio@1.0.0
  - @justeattakeaway/pie-radio-group@1.0.0

## 1.61.3

### Patch Changes

- Updated dependencies [[`b143c14`](https://github.com/justeattakeaway/pie/commit/b143c14647e0083b959237ee10e385f1be16752d)]:
  - @justeattakeaway/pie-modal@1.21.0
  - @justeattakeaway/pie-cookie-banner@1.6.36

## 1.61.2

### Patch Changes

- [Fixed] - ensure italic fonts are rendered correctly on Safari ([#2624](https://github.com/justeattakeaway/pie/pull/2624)) by [@raoufswe](https://github.com/raoufswe)

- Updated dependencies [[`abd061f`](https://github.com/justeattakeaway/pie/commit/abd061f315904e84c28c740502a91bd06e7a1fc7)]:
  - @justeattakeaway/pie-modal@1.20.1
  - @justeattakeaway/pie-cookie-banner@1.6.35

## 1.61.1

### Patch Changes

- Updated dependencies [[`d628c56`](https://github.com/justeattakeaway/pie/commit/d628c568ad04494ed4a2b9168e4f861c7bd15bf3), [`ed5386f`](https://github.com/justeattakeaway/pie/commit/ed5386f207943d866ad1a2de1e50b53adbf5d982), [`4201a63`](https://github.com/justeattakeaway/pie/commit/4201a63832cdf79e8d2795e0061ff95fe5e2ce61)]:
  - @justeattakeaway/pie-modal@1.20.0
  - @justeattakeaway/pie-lottie-player@0.3.0
  - @justeattakeaway/pie-cookie-banner@1.6.34

## 1.61.0

### Minor Changes

- [Updated] - upgrade pie-design-tokens to include line height changes ([#2609](https://github.com/justeattakeaway/pie/pull/2609)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- Updated dependencies [[`4442ade`](https://github.com/justeattakeaway/pie/commit/4442ade25432b4752a412274109fe92c8f6781a0), [`4442ade`](https://github.com/justeattakeaway/pie/commit/4442ade25432b4752a412274109fe92c8f6781a0)]:
  - @justeattakeaway/pie-modal@1.19.0
  - @justeattakeaway/pie-css@0.25.0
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
  - @justeattakeaway/pie-icons-webc@1.17.1

## 1.60.0

### Minor Changes

- [Added] - basic html markup for data table component ([#2519](https://github.com/justeattakeaway/pie/pull/2519)) by [@thejfreitas](https://github.com/thejfreitas)

- [Added] - pie-data-table basic styling and properties structure ([#2519](https://github.com/justeattakeaway/pie/pull/2519)) by [@thejfreitas](https://github.com/thejfreitas)

### Patch Changes

- [Updated] - esnure styles are using alias font tokens ([#2612](https://github.com/justeattakeaway/pie/pull/2612)) by [@raoufswe](https://github.com/raoufswe)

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

## 1.59.1

### Patch Changes

- Updated dependencies [[`e849f4a`](https://github.com/justeattakeaway/pie/commit/e849f4ac77ec44f3ee94bcbad2ce5fcd40fd6e23)]:
  - @justeattakeaway/pie-icons-webc@1.17.0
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

## 1.59.0

### Minor Changes

- [Added] - New translucent + brand-08 variants. ([#2598](https://github.com/justeattakeaway/pie/pull/2598)) by [@jamieomaguire](https://github.com/jamieomaguire)

  [Changed] - Updates to tag styles.
  [Changed] - Icons now supported at small size.
  [Changed] - `disabled` property renamed to `isDimmed`.
  [Removed] - `interactive` type removed.
  [Removed] - `iconPlacement` property removed to only allow leading icons.

### Patch Changes

- Updated dependencies [[`af8c335`](https://github.com/justeattakeaway/pie/commit/af8c3354909c67da88c8a2101c812da3906bc8eb)]:
  - @justeattakeaway/pie-tag@0.22.0

## 1.58.0

### Minor Changes

- [Updated] - pie-design-tokens to v7.9.0 ([#2600](https://github.com/justeattakeaway/pie/pull/2600)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- Updated dependencies [[`36c972d`](https://github.com/justeattakeaway/pie/commit/36c972d9996848bb9529f20cda4367c23a916f9d)]:
  - @justeattakeaway/pie-modal@1.18.0
  - @justeattakeaway/pie-css@0.24.0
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
  - @justeattakeaway/pie-icons-webc@1.16.2

## 1.57.0

### Minor Changes

- [Added] - support transulcent vairaint and trailing icon ([#2599](https://github.com/justeattakeaway/pie/pull/2599)) by [@raoufswe](https://github.com/raoufswe)

- [Added] - support a new translucent variant ([#2596](https://github.com/justeattakeaway/pie/pull/2596)) by [@raoufswe](https://github.com/raoufswe)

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

## 1.56.0

### Minor Changes

- [Updated] - notificaition icons to have a background container ([#2592](https://github.com/justeattakeaway/pie/pull/2592)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- [Updated] - pie-design-tokens to v7.8.2 ([#2593](https://github.com/justeattakeaway/pie/pull/2593)) by [@raoufswe](https://github.com/raoufswe)

- Updated dependencies [[`4b43d04`](https://github.com/justeattakeaway/pie/commit/4b43d04ea8f7a3a2f332e26083d57edfa877884e), [`9250d39`](https://github.com/justeattakeaway/pie/commit/9250d390b1b5c4e6a7a3d68f928b369930b66af3)]:
  - @justeattakeaway/pie-notification@0.19.0
  - @justeattakeaway/pie-modal@1.17.4
  - @justeattakeaway/pie-css@0.23.2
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
  - @justeattakeaway/pie-icons-webc@1.16.1

## 1.55.3

### Patch Changes

- Updated dependencies [[`3c1da54`](https://github.com/justeattakeaway/pie/commit/3c1da545d48e106f5b5307707a12fd4512c56293)]:
  - @justeattakeaway/pie-button@1.9.0
  - @justeattakeaway/pie-link@1.3.0
  - @justeattakeaway/pie-cookie-banner@1.6.27
  - @justeattakeaway/pie-modal@1.17.3
  - @justeattakeaway/pie-toast@0.12.7
  - @justeattakeaway/pie-breadcrumb@0.7.5
  - @justeattakeaway/pie-toast-provider@0.7.8

## 1.55.2

### Patch Changes

- Updated dependencies [[`6bda90d`](https://github.com/justeattakeaway/pie/commit/6bda90d2ca60d1b6d74fd93b46a9dc1cfda2bda9)]:
  - @justeattakeaway/pie-icons-webc@1.16.0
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

## 1.55.1

### Patch Changes

- [Updated] - pie-design-tokens to v7.8.1 ([#2579](https://github.com/justeattakeaway/pie/pull/2579)) by [@raoufswe](https://github.com/raoufswe)

- Updated dependencies [[`da89aa6`](https://github.com/justeattakeaway/pie/commit/da89aa6010281bc7f37560cabfcd2c7fb70c86df)]:
  - @justeattakeaway/pie-modal@1.17.1
  - @justeattakeaway/pie-css@0.23.1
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
  - @justeattakeaway/pie-icons-webc@1.15.2

## 1.55.0

### Minor Changes

- [Updated] - pie-design-tokens to v7.8.0 ([#2575](https://github.com/justeattakeaway/pie/pull/2575)) by [@raoufswe](https://github.com/raoufswe)

- [Added] - Pie Tag stories to demo css-parts ([#2568](https://github.com/justeattakeaway/pie/pull/2568)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`e41ea88`](https://github.com/justeattakeaway/pie/commit/e41ea88f6f40e2b166d044ddb54180f10fee5835), [`9942b94`](https://github.com/justeattakeaway/pie/commit/9942b949c367b74cc7e3287cfbd74cbde33699a3)]:
  - @justeattakeaway/pie-modal@1.17.0
  - @justeattakeaway/pie-css@0.23.0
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
  - @justeattakeaway/pie-icons-webc@1.15.1

## 1.54.1

### Patch Changes

- Updated dependencies [[`b9c7a96`](https://github.com/justeattakeaway/pie/commit/b9c7a9672a6c3b02383956227bc9b0b95d877ed0)]:
  - @justeattakeaway/pie-notification@0.18.0

## 1.54.0

### Minor Changes

- [Added] - Multi-chip options stories for checkboxes and buttons. ([#2549](https://github.com/justeattakeaway/pie/pull/2549)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`a148bb8`](https://github.com/justeattakeaway/pie/commit/a148bb8dd327b395f786e762463038234340db80)]:
  - @justeattakeaway/pie-chip@0.14.0

## 1.53.0

### Minor Changes

- [Changed] - Upgrade pie-design-tokens to v7.6.1 ([#2556](https://github.com/justeattakeaway/pie/pull/2556)) by [@raoufswe](https://github.com/raoufswe)

  [Changed] - Refactor several core component styles to use the new brand refresh content opacity tokens

### Patch Changes

- Updated dependencies [[`6d7157b`](https://github.com/justeattakeaway/pie/commit/6d7157b6a2fb54f8136427c76220e5beaeee8575), [`e68681a`](https://github.com/justeattakeaway/pie/commit/e68681ac1b3242e88240a65446164522d048c26e), [`d060486`](https://github.com/justeattakeaway/pie/commit/d060486296ffcb85a69717785c1605f0062b4d66)]:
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
  - @justeattakeaway/pie-css@0.22.0
  - @justeattakeaway/pie-icons-webc@1.15.0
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

## 1.52.0

### Minor Changes

- [Added] - Modal loading state story ([#2551](https://github.com/justeattakeaway/pie/pull/2551)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`a8467a5`](https://github.com/justeattakeaway/pie/commit/a8467a5befeb0a9466841a1251b84bc4a72cb624), [`ef40d03`](https://github.com/justeattakeaway/pie/commit/ef40d0346be057001ebaadee43cf04e4fa4e8e49)]:
  - @justeattakeaway/pie-modal@1.15.0
  - @justeattakeaway/pie-select@0.7.1
  - @justeattakeaway/pie-cookie-banner@1.6.22

## 1.51.0

### Minor Changes

- [Added] - pie-select value property ([#2543](https://github.com/justeattakeaway/pie/pull/2543)) by [@fernandofranca](https://github.com/fernandofranca)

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

## 1.50.0

### Minor Changes

- [Changed] - upgrade pie-design-tokens to v7.4.0 ([#2545](https://github.com/justeattakeaway/pie/pull/2545)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- Updated dependencies [[`2621598`](https://github.com/justeattakeaway/pie/commit/26215982a55f51165e0ce31ea7802b18de9f59cc)]:
  - @justeattakeaway/pie-modal@1.14.0
  - @justeattakeaway/pie-css@0.21.0
  - @justeattakeaway/pie-tag@0.19.0
  - @justeattakeaway/pie-cookie-banner@1.6.20

## 1.49.0

### Minor Changes

- [Added] - New story to demo the modal headerContent slot. ([#2537](https://github.com/justeattakeaway/pie/pull/2537)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`bb88a93`](https://github.com/justeattakeaway/pie/commit/bb88a93544a7b3c3e5a076c60cbdff8c0408d562)]:
  - @justeattakeaway/pie-modal@1.13.0
  - @justeattakeaway/pie-cookie-banner@1.6.19

## 1.48.0

### Minor Changes

- [Added] - static image variant for the avatar component ([#2535](https://github.com/justeattakeaway/pie/pull/2535)) by [@KatarinaNeskovic](https://github.com/KatarinaNeskovic)

### Patch Changes

- Updated dependencies [[`dde29c9`](https://github.com/justeattakeaway/pie/commit/dde29c90e438fb8173cca21746463ed7b1147f07)]:
  - @justeattakeaway/pie-avatar@0.4.0

## 1.47.1

### Patch Changes

- Updated dependencies [[`6b9948d`](https://github.com/justeattakeaway/pie/commit/6b9948d287948d98c11ee81e5d7013bed141a77f)]:
  - @justeattakeaway/pie-notification@0.16.1
  - @justeattakeaway/pie-toast@0.12.1
  - @justeattakeaway/pie-toast-provider@0.7.2

## 1.47.0

### Minor Changes

- [Changed] - use latest version of pie-design-tokens@7.3.0 ([#2534](https://github.com/justeattakeaway/pie/pull/2534)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- [Added] - Multi-switch form example story ([#2530](https://github.com/justeattakeaway/pie/pull/2530)) by [@jamieomaguire](https://github.com/jamieomaguire)

- Updated dependencies [[`e52d56a`](https://github.com/justeattakeaway/pie/commit/e52d56a68d1075ad1a92e0a4603258e1eaedaf96), [`a58797b`](https://github.com/justeattakeaway/pie/commit/a58797b07e69cdafdee86ea10eac1285f942d600), [`e52d56a`](https://github.com/justeattakeaway/pie/commit/e52d56a68d1075ad1a92e0a4603258e1eaedaf96)]:
  - @justeattakeaway/pie-switch@2.2.0
  - @justeattakeaway/pie-modal@1.12.0
  - @justeattakeaway/pie-tag@0.18.0
  - @justeattakeaway/pie-notification@0.16.0
  - @justeattakeaway/pie-toast@0.12.0
  - @justeattakeaway/pie-css@0.20.0
  - @justeattakeaway/pie-cookie-banner@1.6.18
  - @justeattakeaway/pie-toast-provider@0.7.1

## 1.46.1

### Patch Changes

- Updated dependencies [[`c5ae5a7`](https://github.com/justeattakeaway/pie/commit/c5ae5a7c1bf52f7687c12325d5aa9111f2019743)]:
  - @justeattakeaway/pie-avatar@0.3.0

## 1.46.0

### Minor Changes

- [Added] - Avatar Initials Static type for the pie-avatar component ([#2465](https://github.com/justeattakeaway/pie/pull/2465)) by [@KatarinaNeskovic](https://github.com/KatarinaNeskovic)

### Patch Changes

- Updated dependencies [[`e6ee309`](https://github.com/justeattakeaway/pie/commit/e6ee30973b0cedb68a246483ba7e85339bf11efd)]:
  - @justeattakeaway/pie-avatar@0.2.0

## 1.45.0

### Minor Changes

- [Added] pie-tabs basic html markup ([#2515](https://github.com/justeattakeaway/pie/pull/2515)) by [@thejfreitas](https://github.com/thejfreitas)

### Patch Changes

- Updated dependencies [[`0ad2724`](https://github.com/justeattakeaway/pie/commit/0ad2724a1db425012b69639c91290c4ed78ca33f)]:
  - @justeattakeaway/pie-tabs@0.1.0

## 1.44.1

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
  - @justeattakeaway/pie-icons-webc@1.14.2

## 1.44.0

### Minor Changes

- [Added] - Updated pie-notification stories to support xsmall size for actions button ([#2512](https://github.com/justeattakeaway/pie/pull/2512)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- Updated dependencies [[`f872212`](https://github.com/justeattakeaway/pie/commit/f872212649ce325f11f5e2d37b218b14025070c9), [`64fd449`](https://github.com/justeattakeaway/pie/commit/64fd449050e7e166b853443129b3d940f20900b0), [`ad6a768`](https://github.com/justeattakeaway/pie/commit/ad6a768adc0cdd3a2a2f525933f8c3362a50cb79)]:
  - @justeattakeaway/pie-switch@2.0.7
  - @justeattakeaway/pie-radio@0.11.5
  - @justeattakeaway/pie-notification@0.15.0
  - @justeattakeaway/pie-modal@1.10.1
  - @justeattakeaway/pie-cookie-banner@1.6.16

## 1.43.0

### Minor Changes

- [Updated] - pie-design-tokens to `v7.2.0` to include a new set of elevation tokens ([#2499](https://github.com/justeattakeaway/pie/pull/2499)) by [@raoufswe](https://github.com/raoufswe)

- [Updated] - update components to use the new brand refresh elevation tokens ([#2504](https://github.com/justeattakeaway/pie/pull/2504)) by [@raoufswe](https://github.com/raoufswe)

- [Added] - basic html markup for data table component ([#2494](https://github.com/justeattakeaway/pie/pull/2494)) by [@thejfreitas](https://github.com/thejfreitas)

### Patch Changes

- Updated dependencies [[`55c94d6`](https://github.com/justeattakeaway/pie/commit/55c94d610fa1b027d4b435640eeeb38fff0c5a1a), [`310b376`](https://github.com/justeattakeaway/pie/commit/310b3763c15a85e6a3a55e4c0cf41cb3db5bbe58), [`7031ae2`](https://github.com/justeattakeaway/pie/commit/7031ae2d37f9234108686a02cbb343ef4aab65c3), [`e78ae24`](https://github.com/justeattakeaway/pie/commit/e78ae24c8795104b06cc10766896b15fa042385d)]:
  - @justeattakeaway/pie-icons-webc@1.14.1
  - @justeattakeaway/pie-modal@1.10.0
  - @justeattakeaway/pie-css@0.19.0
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

## 1.42.3

### Patch Changes

- [Added] story for testing custom classes ([#2492](https://github.com/justeattakeaway/pie/pull/2492)) by [@fernandofranca](https://github.com/fernandofranca)

- Updated dependencies [[`f1b151b`](https://github.com/justeattakeaway/pie/commit/f1b151b69db048aa6c0668351d5d0f4ad2cde40c), [`9396c3c`](https://github.com/justeattakeaway/pie/commit/9396c3c07fa3d08f3432524c2de5c182fe9a9604), [`f1b151b`](https://github.com/justeattakeaway/pie/commit/f1b151b69db048aa6c0668351d5d0f4ad2cde40c)]:
  - @justeattakeaway/pie-icons-webc@1.14.0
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

## 1.42.2

### Patch Changes

- [Fixed] - Issue with `dev` and `dev:testing` were running on the same port, preventing ability to run both instances at the same time ([#2491](https://github.com/justeattakeaway/pie/pull/2491)) by [@siggerzz](https://github.com/siggerzz)

## 1.42.1

### Patch Changes

- Updated dependencies [[`9cb36da`](https://github.com/justeattakeaway/pie/commit/9cb36da59c6f13f860cb1546c4a2671dcf84110b)]:
  - @justeattakeaway/pie-checkbox@0.16.9

## 1.42.0

### Minor Changes

- [Updated] - `pie-design-token` to v7.1.0 ([#2484](https://github.com/justeattakeaway/pie/pull/2484)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- Updated dependencies [[`a9278c3`](https://github.com/justeattakeaway/pie/commit/a9278c3ec67ad66130e6f52cdf881baf0716fbb7)]:
  - @justeattakeaway/pie-modal@1.9.0
  - @justeattakeaway/pie-css@0.18.0
  - @justeattakeaway/pie-cookie-banner@1.6.13

## 1.41.1

### Patch Changes

- [Added] - Input value pitfalls section to readme ([#2478](https://github.com/justeattakeaway/pie/pull/2478)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - Font-size example to the design tokens cookbook ([#2482](https://github.com/justeattakeaway/pie/pull/2482)) by [@jamieomaguire](https://github.com/jamieomaguire)

- Updated dependencies [[`8276827`](https://github.com/justeattakeaway/pie/commit/8276827b3614c16d4030413fc0c762e3717863a7)]:
  - @justeattakeaway/pie-text-input@0.28.9
  - @justeattakeaway/pie-textarea@0.16.9

## 1.41.0

### Minor Changes

- [Updated] - upgraded the version of `@justeat/pie-design-tokens` to v7.0.2 ([#2459](https://github.com/justeattakeaway/pie/pull/2459)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- [Changed] - Edited test documentation to include yarn/npm commands ([#2475](https://github.com/justeattakeaway/pie/pull/2475)) by [@jamieomaguire](https://github.com/jamieomaguire)

- Updated dependencies [[`d5a4622`](https://github.com/justeattakeaway/pie/commit/d5a4622dce4f0502a5c45aabe23fd1ce19b9beb0), [`7925bb4`](https://github.com/justeattakeaway/pie/commit/7925bb4b80ae88a6f662fbcab7644f5c9c00bcaf), [`9c50321`](https://github.com/justeattakeaway/pie/commit/9c50321ccacf29fed58a3b143a6f1fc6545b8cca)]:
  - @justeattakeaway/pie-toast-provider@0.6.2
  - @justeattakeaway/pie-css@0.17.2
  - @justeattakeaway/pie-modal@1.8.0
  - @justeattakeaway/pie-cookie-banner@1.6.12

## 1.40.3

### Patch Changes

- [Added] - vanilla integration guide ([#2466](https://github.com/justeattakeaway/pie/pull/2466)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - PIE CSS overview page ([#2467](https://github.com/justeattakeaway/pie/pull/2467)) by [@jamieomaguire](https://github.com/jamieomaguire)

- Updated dependencies [[`1cb6f81`](https://github.com/justeattakeaway/pie/commit/1cb6f81de20b73c45de75d5f5b5a53dbb8350407)]:
  - @justeattakeaway/pie-css@0.17.1

## 1.40.2

### Patch Changes

- [Added] - Warning about contributor permissions ([#2454](https://github.com/justeattakeaway/pie/pull/2454)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - new test stories for `PieRadioGroup` component ([#2460](https://github.com/justeattakeaway/pie/pull/2460)) by [@fernandofranca](https://github.com/fernandofranca)

- [Added] - Mention channel to raise PRs in ([#2463](https://github.com/justeattakeaway/pie/pull/2463)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - TypeScript usage guide ([#2457](https://github.com/justeattakeaway/pie/pull/2457)) by [@jamieomaguire](https://github.com/jamieomaguire)

- Updated dependencies [[`2f947b3`](https://github.com/justeattakeaway/pie/commit/2f947b355f45d0165e358d6f9f904300e4eae5fd)]:
  - @justeattakeaway/pie-radio-group@0.9.11

## 1.40.1

### Patch Changes

- Updated dependencies [[`e118da0`](https://github.com/justeattakeaway/pie/commit/e118da0ff66420635f3b5e3cad1cff5884f47632)]:
  - @justeattakeaway/pie-icons-webc@1.13.0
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

## 1.40.0

### Minor Changes

- [Added] - support custom rendering positions for the toast provider ([#2435](https://github.com/justeattakeaway/pie/pull/2435)) by [@raoufswe](https://github.com/raoufswe)

- creating the pie-avatar web component ([#2449](https://github.com/justeattakeaway/pie/pull/2449)) by [@KatarinaNeskovic](https://github.com/KatarinaNeskovic)

### Patch Changes

- [Added] - Percy setup guide ([#2450](https://github.com/justeattakeaway/pie/pull/2450)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - add missing props documentation ([#2446](https://github.com/justeattakeaway/pie/pull/2446)) by [@raoufswe](https://github.com/raoufswe)

- Updated dependencies [[`a790653`](https://github.com/justeattakeaway/pie/commit/a790653fabfa9301ea4d0cb89899ee50ae10ffab), [`a790653`](https://github.com/justeattakeaway/pie/commit/a790653fabfa9301ea4d0cb89899ee50ae10ffab), [`5fd79d4`](https://github.com/justeattakeaway/pie/commit/5fd79d4396b3170d99b20710c97580cee8744cbe), [`024074c`](https://github.com/justeattakeaway/pie/commit/024074cbb428968ffee71c39f7f94cb8828f5156), [`2327fff`](https://github.com/justeattakeaway/pie/commit/2327fffa4e335e7807308a0ca5e11e76f3cf0394), [`a790653`](https://github.com/justeattakeaway/pie/commit/a790653fabfa9301ea4d0cb89899ee50ae10ffab)]:
  - @justeattakeaway/pie-toast@0.10.0
  - @justeattakeaway/pie-toast-provider@0.6.0
  - @justeattakeaway/pie-button@1.6.6
  - @justeattakeaway/pie-avatar@0.1.0
  - @justeattakeaway/pie-css@0.17.0
  - @justeattakeaway/pie-radio-group@0.9.9
  - @justeattakeaway/pie-cookie-banner@1.6.10
  - @justeattakeaway/pie-modal@1.7.9

## 1.39.3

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

## 1.39.2

### Patch Changes

- [Added] - Visual testing documentation ([#2420](https://github.com/justeattakeaway/pie/pull/2420)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - Contribution guide ([#2431](https://github.com/justeattakeaway/pie/pull/2431)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - A11y testing docs ([#2427](https://github.com/justeattakeaway/pie/pull/2427)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - aperture integration testing guide ([#2429](https://github.com/justeattakeaway/pie/pull/2429)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - browser tests documentation ([#2415](https://github.com/justeattakeaway/pie/pull/2415)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Changed] - add disabled radio button to radio group story ([#2426](https://github.com/justeattakeaway/pie/pull/2426)) by [@fernandofranca](https://github.com/fernandofranca)

- [Added] - Design tokens cookbook page ([#2423](https://github.com/justeattakeaway/pie/pull/2423)) by [@jamieomaguire](https://github.com/jamieomaguire)

- Updated dependencies [[`44bdcbf`](https://github.com/justeattakeaway/pie/commit/44bdcbf0d4b70b82ad6df0f82417f18eae7e45e7), [`1b60673`](https://github.com/justeattakeaway/pie/commit/1b606730bc23c35251d8878c891ad2eb63e75d7b), [`44bdcbf`](https://github.com/justeattakeaway/pie/commit/44bdcbf0d4b70b82ad6df0f82417f18eae7e45e7)]:
  - @justeattakeaway/pie-radio-group@0.9.7
  - @justeattakeaway/pie-switch@2.0.2
  - @justeattakeaway/pie-cookie-banner@1.6.8

## 1.39.1

### Patch Changes

- [Added] - Unit testing docs and testing overview page ([#2407](https://github.com/justeattakeaway/pie/pull/2407)) by [@jamieomaguire](https://github.com/jamieomaguire)

- Updated dependencies [[`2449d26`](https://github.com/justeattakeaway/pie/commit/2449d26e61628c9cff5f86c53c8a65d989623638), [`608bd67`](https://github.com/justeattakeaway/pie/commit/608bd672f9b85d3f3dc4ff5b332a2bd0ba341e4d), [`2449d26`](https://github.com/justeattakeaway/pie/commit/2449d26e61628c9cff5f86c53c8a65d989623638), [`2e029b9`](https://github.com/justeattakeaway/pie/commit/2e029b914df0989bea6e0bbceb08c0271024f85d), [`0bdcf37`](https://github.com/justeattakeaway/pie/commit/0bdcf37d2f1327bf309ffc002c48a8bbe8295769)]:
  - @justeattakeaway/pie-link@1.2.5
  - @justeattakeaway/pie-divider@1.4.4
  - @justeattakeaway/pie-breadcrumb@0.6.1
  - @justeattakeaway/pie-icons-webc@1.12.0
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

## 1.39.0

### Minor Changes

- [Added] - breadcrumb code section ([#2393](https://github.com/justeattakeaway/pie/pull/2393)) by [@raoufswe](https://github.com/raoufswe)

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

## 1.38.2

### Patch Changes

- [Added] - Additional libraries section and moved icons into it ([#2396](https://github.com/justeattakeaway/pie/pull/2396)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - Nuxt 3 guide ([#2397](https://github.com/justeattakeaway/pie/pull/2397)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - docs pages for toast, toast-provider, text-input, textarea and thumbnail ([#2395](https://github.com/justeattakeaway/pie/pull/2395)) by [@jamieomaguire](https://github.com/jamieomaguire)

- Updated dependencies [[`80d36c5`](https://github.com/justeattakeaway/pie/commit/80d36c5877ba3dc5eceda05e7b2c6d72729cdc4f), [`352c6df`](https://github.com/justeattakeaway/pie/commit/352c6df0bfdc98c00aca084791b100950c8ce27a), [`80d36c5`](https://github.com/justeattakeaway/pie/commit/80d36c5877ba3dc5eceda05e7b2c6d72729cdc4f), [`ab8d2e0`](https://github.com/justeattakeaway/pie/commit/ab8d2e08305131ec6f8dfe9c4a1228dd91703254)]:
  - @justeattakeaway/pie-toast-provider@0.5.4
  - @justeattakeaway/pie-text-input@0.28.4
  - @justeattakeaway/pie-thumbnail@0.8.2
  - @justeattakeaway/pie-textarea@0.16.4
  - @justeattakeaway/pie-toast@0.9.4
  - @justeattakeaway/pie-icons-webc@1.11.1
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

## 1.38.1

### Patch Changes

- Updated dependencies [[`89b96e1`](https://github.com/justeattakeaway/pie/commit/89b96e150ff851450581a1a4a86e2c307b3afbe4)]:
  - @justeattakeaway/pie-icons-webc@1.11.0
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

## 1.38.0

### Minor Changes

- [Added] - support `hideCurrentPage`, `rel`, `target` props ([#2382](https://github.com/justeattakeaway/pie/pull/2382)) by [@raoufswe](https://github.com/raoufswe)

  [Added] - assign `aria-current` to the last breadcrumb item

### Patch Changes

- Updated dependencies [[`0b8785e`](https://github.com/justeattakeaway/pie/commit/0b8785ea18785198ae02ebd33b47c92e803763d1)]:
  - @justeattakeaway/pie-breadcrumb@0.5.0

## 1.37.2

### Patch Changes

- Updated dependencies [[`bd6505d`](https://github.com/justeattakeaway/pie/commit/bd6505d0542de8f5aa19d8f1b3da6b1e63761aae)]:
  - @justeattakeaway/pie-link@1.2.3
  - @justeattakeaway/pie-modal@1.7.3
  - @justeattakeaway/pie-notification@0.14.2
  - @justeattakeaway/pie-lottie-player@0.2.2
  - @justeattakeaway/pie-radio@0.11.2
  - @justeattakeaway/pie-cookie-banner@1.6.3

## 1.37.1

### Patch Changes

- [Changed] - Added information on native events to events page in storybook ([#2378](https://github.com/justeattakeaway/pie/pull/2378)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - Overview page for icon-button, chip, divider, form-label and cookie-banner ([#2383](https://github.com/justeattakeaway/pie/pull/2383)) by [@jamieomaguire](https://github.com/jamieomaguire)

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
  - @justeattakeaway/pie-icons-webc@1.10.1

## 1.37.0

### Minor Changes

- [Changed] - Refactored the items prop to be a pie-breadcrumb-item sub component ([#2368](https://github.com/justeattakeaway/pie/pull/2368)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- [Added] - Overview component overview pages to storybok app and updated component readme files ([#2372](https://github.com/justeattakeaway/pie/pull/2372)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - Component versions page ([#2379](https://github.com/justeattakeaway/pie/pull/2379)) by [@jamieomaguire](https://github.com/jamieomaguire)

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

## 1.36.1

### Patch Changes

- [Changed] - Added more information to component readme files and imported into Storybook overview page ([#2369](https://github.com/justeattakeaway/pie/pull/2369)) by [@jamieomaguire](https://github.com/jamieomaguire)

- Updated dependencies [[`07b8fca`](https://github.com/justeattakeaway/pie/commit/07b8fca26662f794e8e5f6137b1ee7c7f755f6b0), [`07b8fca`](https://github.com/justeattakeaway/pie/commit/07b8fca26662f794e8e5f6137b1ee7c7f755f6b0), [`6fcf0b2`](https://github.com/justeattakeaway/pie/commit/6fcf0b21cedfd48c21f5f743bc7537dcec63d82c), [`07b8fca`](https://github.com/justeattakeaway/pie/commit/07b8fca26662f794e8e5f6137b1ee7c7f755f6b0), [`07b8fca`](https://github.com/justeattakeaway/pie/commit/07b8fca26662f794e8e5f6137b1ee7c7f755f6b0)]:
  - @justeattakeaway/pie-icons-webc@1.10.0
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

## 1.36.0

### Minor Changes

- [Changed] - updating theming to be more inline with pie brand ([#2366](https://github.com/justeattakeaway/pie/pull/2366)) by [@ashleynolan](https://github.com/ashleynolan)

### Patch Changes

- [Changed] - Components in Storybook moved to a 'Components' section ([#2351](https://github.com/justeattakeaway/pie/pull/2351)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - Introduction section and getting started page ([#2352](https://github.com/justeattakeaway/pie/pull/2352)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - An events page to storybook ([#2360](https://github.com/justeattakeaway/pie/pull/2360)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - Browser support page to storybook docs ([#2359](https://github.com/justeattakeaway/pie/pull/2359)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Changed] - standardise wording to CSS Variables ([#2361](https://github.com/justeattakeaway/pie/pull/2361)) by [@fernandofranca](https://github.com/fernandofranca)

- [Added] - Next.js 14 integration guide ([#2362](https://github.com/justeattakeaway/pie/pull/2362)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - CSS Variables page ([#2361](https://github.com/justeattakeaway/pie/pull/2361)) by [@fernandofranca](https://github.com/fernandofranca)

- [Added] - Typography setup page to Storybook ([#2354](https://github.com/justeattakeaway/pie/pull/2354)) by [@jamieomaguire](https://github.com/jamieomaguire)

- Updated dependencies [[`fb37abe`](https://github.com/justeattakeaway/pie/commit/fb37abe8a4d3f9fda467476bef0be2c427a1b600)]:
  - @justeattakeaway/pie-icons-webc@1.9.0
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

## 1.35.2

### Patch Changes

- Updated dependencies [[`39422e1`](https://github.com/justeattakeaway/pie/commit/39422e1f7f537c48a20e20a727b46c975c6ecba1)]:
  - @justeattakeaway/pie-icons-webc@1.8.0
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

## 1.35.1

### Patch Changes

- [Fixed] - Security patch to add scope to pie-storybook pkg ([#2345](https://github.com/justeattakeaway/pie/pull/2345)) by [@ashleynolan](https://github.com/ashleynolan)

## 1.35.0

### Minor Changes

- [Added] - `variant` and `isCompact` property ([#2314](https://github.com/justeattakeaway/pie/pull/2314)) by [@thejfreitas](https://github.com/thejfreitas)

### Patch Changes

- Updated dependencies [[`59ca7b6`](https://github.com/justeattakeaway/pie/commit/59ca7b6fd732e1857bba3476a69c07e6472712b5), [`ffb2ca3`](https://github.com/justeattakeaway/pie/commit/ffb2ca3a7381cb7971a3ad391623af1ae23e278a)]:
  - @justeattakeaway/pie-breadcrumb@0.3.0
  - @justeattakeaway/pie-switch@1.3.5
  - @justeattakeaway/pie-cookie-banner@1.5.6

## 1.34.0

### Minor Changes

- [Added] - `--toast-provider-z-index` CSS custom property that allows users to override the stacking order of the toast provider. ([#2317](https://github.com/justeattakeaway/pie/pull/2317)) by [@thejfreitas](https://github.com/thejfreitas)

### Patch Changes

- Updated dependencies [[`c5ade73`](https://github.com/justeattakeaway/pie/commit/c5ade73c71e8daabeb529ecceb39dae455e507d2), [`3cb641e`](https://github.com/justeattakeaway/pie/commit/3cb641ee52af1076d6ce64767802a23509cdaf62)]:
  - @justeattakeaway/pie-select@0.5.0
  - @justeattakeaway/pie-toast-provider@0.4.0

## 1.33.0

### Minor Changes

- [Added] - Icon tag names to the icon gallery story ([#2328](https://github.com/justeattakeaway/pie/pull/2328)) by [@jamieomaguire](https://github.com/jamieomaguire)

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

## 1.32.0

### Minor Changes

- [Added] - `items` prop for rendering navigation items ([#2308](https://github.com/justeattakeaway/pie/pull/2308)) by [@thejfreitas](https://github.com/thejfreitas)

### Patch Changes

- [Added] - breadcrumb test selectors ([#2325](https://github.com/justeattakeaway/pie/pull/2325)) by [@raoufswe](https://github.com/raoufswe)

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

## 1.31.0

### Minor Changes

- [Added] - new pie-modal story featuring the usage of the new footer slot ([#2315](https://github.com/justeattakeaway/pie/pull/2315)) by [@fernandofranca](https://github.com/fernandofranca)

### Patch Changes

- Updated dependencies [[`a70523e`](https://github.com/justeattakeaway/pie/commit/a70523eecf62adde827093bb53d4104f84513d29)]:
  - @justeattakeaway/pie-modal@1.6.0
  - @justeattakeaway/pie-cookie-banner@1.5.3

## 1.30.2

### Patch Changes

- Updated dependencies [[`acb3832`](https://github.com/justeattakeaway/pie/commit/acb383245c139b58926cb79917eac435917d72cf), [`d797c8b`](https://github.com/justeattakeaway/pie/commit/d797c8b628484cfd9649e7811b8e8ee878a82349), [`3bd4b43`](https://github.com/justeattakeaway/pie/commit/3bd4b436c118eea4202e863798711af07fa64bb4)]:
  - @justeattakeaway/pie-textarea@0.15.2
  - @justeattakeaway/pie-icons-webc@1.7.0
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

## 1.30.1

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
  - @justeattakeaway/pie-icons-webc@1.6.2

## 1.30.0

### Minor Changes

- [Added] - new pie-link story that includes an icon slot ([#2298](https://github.com/justeattakeaway/pie/pull/2298)) by [@jamieomaguire](https://github.com/jamieomaguire)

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
  - @justeattakeaway/pie-icons-webc@1.6.1

## 1.29.0

### Minor Changes

- [Added] - wire up option and option-group ([#2287](https://github.com/justeattakeaway/pie/pull/2287)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- [Added] - pie-breadcrumb component basic markup ([#2257](https://github.com/justeattakeaway/pie/pull/2257)) by [@thejfreitas](https://github.com/thejfreitas)

- Updated dependencies [[`7cc33e0`](https://github.com/justeattakeaway/pie/commit/7cc33e0a1b50eb8225bd80b52160996f5db573ed), [`6b4307b`](https://github.com/justeattakeaway/pie/commit/6b4307b392d400ecdc07f6b7445bda543650f26f)]:
  - @justeattakeaway/pie-select@0.3.0
  - @justeattakeaway/pie-breadcrumb@0.0.1

## 1.28.0

### Minor Changes

- [Added] - pie-option pie-option-group shell components ([#2278](https://github.com/justeattakeaway/pie/pull/2278)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- Updated dependencies [[`2efac2e`](https://github.com/justeattakeaway/pie/commit/2efac2e8a7822998ffded9eba35cfb162812e483)]:
  - @justeattakeaway/pie-select@0.2.0

## 1.27.1

### Patch Changes

- Updated dependencies [[`76053d7`](https://github.com/justeattakeaway/pie/commit/76053d76eee9cd0cfa026f5d128c55d7a57999a0)]:
  - @justeattakeaway/pie-cookie-banner@1.4.1

## 1.27.0

### Minor Changes

- [Added] - shell component and its main props ([#2262](https://github.com/justeattakeaway/pie/pull/2262)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- Updated dependencies [[`4ec1e6b`](https://github.com/justeattakeaway/pie/commit/4ec1e6b06f3f68ce23a31d17b5ac313894dbe64b), [`4ec1e6b`](https://github.com/justeattakeaway/pie/commit/4ec1e6b06f3f68ce23a31d17b5ac313894dbe64b), [`b7ea0a0`](https://github.com/justeattakeaway/pie/commit/b7ea0a040ebc98b46bb71a229b321029a315b666)]:
  - @justeattakeaway/pie-css@0.16.0
  - @justeattakeaway/pie-cookie-banner@1.4.0
  - @justeattakeaway/pie-select@0.1.0

## 1.26.3

### Patch Changes

- Updated dependencies [[`19d12f0`](https://github.com/justeattakeaway/pie/commit/19d12f091474aa1c1d73a4fa6f877f78497dc536)]:
  - @justeattakeaway/pie-checkbox@0.14.3
  - @justeattakeaway/pie-radio@0.9.1

## 1.26.2

### Patch Changes

- Updated dependencies [[`61fd885`](https://github.com/justeattakeaway/pie/commit/61fd8853fc34a8169c6439bd639a110c1c84413f)]:
  - @justeattakeaway/pie-cookie-banner@1.3.0

## 1.26.1

### Patch Changes

- Updated dependencies [[`0652c2a`](https://github.com/justeattakeaway/pie/commit/0652c2aea35015e047141d9249b869a76640cc1b)]:
  - @justeattakeaway/pie-cookie-banner@1.2.14

## 1.26.0

### Minor Changes

- [Added] - regular story for Tag icon only mode ([#2253](https://github.com/justeattakeaway/pie/pull/2253)) by [@fernandofranca](https://github.com/fernandofranca)

  [Added] - test stories for Tag icon only mode

### Patch Changes

- Updated dependencies [[`2774a61`](https://github.com/justeattakeaway/pie/commit/2774a61a8809ae356722602dd0295a968dc1f8c0), [`6b6e7b3`](https://github.com/justeattakeaway/pie/commit/6b6e7b3a70036323aefbec874c8f904fc04ed8d4)]:
  - @justeattakeaway/pie-tag@0.15.0
  - @justeattakeaway/pie-cookie-banner@1.2.13

## 1.25.1

### Patch Changes

- Updated dependencies [[`e05f3e3`](https://github.com/justeattakeaway/pie/commit/e05f3e31838856fed581adefd87db42691153ee6)]:
  - @justeattakeaway/pie-icons-webc@1.6.0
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

## 1.25.0

### Minor Changes

- [Added] - primary-alternative variant to buttons ([#2249](https://github.com/justeattakeaway/pie/pull/2249)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- Updated dependencies [[`f87b488`](https://github.com/justeattakeaway/pie/commit/f87b4884467373f2475abefef3d8f6067c35f03e)]:
  - @justeattakeaway/pie-button@1.4.0
  - @justeattakeaway/pie-cookie-banner@1.2.11
  - @justeattakeaway/pie-modal@1.4.2
  - @justeattakeaway/pie-toast@0.7.7
  - @justeattakeaway/pie-toast-provider@0.2.7

## 1.24.1

### Patch Changes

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
  - @justeattakeaway/pie-css@0.15.1

## 1.24.0

### Minor Changes

- [Changed] - pie-design-tokens version bump to 6.10.0 ([#2230](https://github.com/justeattakeaway/pie/pull/2230)) by [@dandel10n](https://github.com/dandel10n)

### Patch Changes

- Updated dependencies [[`270c19d`](https://github.com/justeattakeaway/pie/commit/270c19d9ac091b74d57a9cb95278c7a57814f1f5), [`270c19d`](https://github.com/justeattakeaway/pie/commit/270c19d9ac091b74d57a9cb95278c7a57814f1f5), [`270c19d`](https://github.com/justeattakeaway/pie/commit/270c19d9ac091b74d57a9cb95278c7a57814f1f5), [`2644f9e`](https://github.com/justeattakeaway/pie/commit/2644f9eb82ffd12894a6efee060bc22588d42417)]:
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
  - @justeattakeaway/pie-css@0.15.0
  - @justeattakeaway/pie-cookie-banner@1.2.9
  - @justeattakeaway/pie-notification@0.12.13
  - @justeattakeaway/pie-toast@0.7.5
  - @justeattakeaway/pie-toast-provider@0.2.5

## 1.23.3

### Patch Changes

- Updated dependencies [[`e3f89be`](https://github.com/justeattakeaway/pie/commit/e3f89be94893177ec1ad4e38af8f996729c2caad), [`3c85d23`](https://github.com/justeattakeaway/pie/commit/3c85d2330c6ab9bd346fe0b865323b6c3e2d7d68)]:
  - @justeattakeaway/pie-icons-webc@1.5.0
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

## 1.23.2

### Patch Changes

- Updated dependencies [[`7543ead`](https://github.com/justeattakeaway/pie/commit/7543ead23c09331f0ae14905c970c6101101ad76), [`bd9bc87`](https://github.com/justeattakeaway/pie/commit/bd9bc873a8c9b179c7e761be4a86b13a8ef389aa), [`084bb04`](https://github.com/justeattakeaway/pie/commit/084bb04cb9547d2cce3d7d54f2364a25545703fe)]:
  - @justeattakeaway/pie-text-input@0.25.2
  - @justeattakeaway/pie-checkbox@0.13.9
  - @justeattakeaway/pie-textarea@0.13.3
  - @justeattakeaway/pie-radio@0.8.1
  - @justeattakeaway/pie-select@0.0.1
  - @justeattakeaway/pie-icons-webc@1.4.0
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

## 1.23.1

### Patch Changes

- Updated dependencies [[`00262a7`](https://github.com/justeattakeaway/pie/commit/00262a78b856ea568934b2a739e3f255e9df45b4)]:
  - @justeattakeaway/pie-thumbnail@0.6.1

## 1.23.0

### Minor Changes

- [Added] - component default placeholder ([#2195](https://github.com/justeattakeaway/pie/pull/2195)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- Updated dependencies [[`df8ddf7`](https://github.com/justeattakeaway/pie/commit/df8ddf76dc0c2016f168e30d563cf70af0eedbbd)]:
  - @justeattakeaway/pie-thumbnail@0.6.0

## 1.22.1

### Patch Changes

- Updated dependencies [[`903664e`](https://github.com/justeattakeaway/pie/commit/903664ee5e4db410a6a2db76af899df5df3dfdf5)]:
  - @justeattakeaway/pie-notification@0.12.10

## 1.22.0

### Minor Changes

- [Added] - the aspect ratio prop ([#2184](https://github.com/justeattakeaway/pie/pull/2184)) by [@raoufswe](https://github.com/raoufswe)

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

## 1.21.0

### Minor Changes

- [Added] - the size prop ([#2180](https://github.com/justeattakeaway/pie/pull/2180)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- Updated dependencies [[`601b98c`](https://github.com/justeattakeaway/pie/commit/601b98cfe18f08a1a6a8c630598b1305760f46a3), [`e631ea7`](https://github.com/justeattakeaway/pie/commit/e631ea7aed6ac221130bd014baea888286c499db), [`a643b87`](https://github.com/justeattakeaway/pie/commit/a643b876e66d86effc318d0f0bb98b06508ee003), [`18c17c6`](https://github.com/justeattakeaway/pie/commit/18c17c63f28dac91d0dcb15f21ad1e2ded96dd4b), [`f4b445c`](https://github.com/justeattakeaway/pie/commit/f4b445c749574aabfbc2e8e1dbe762762ebff613)]:
  - @justeattakeaway/pie-radio@0.8.0
  - @justeattakeaway/pie-modal@1.2.0
  - @justeattakeaway/pie-icons-webc@1.3.0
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

## 1.20.0

### Minor Changes

- [Added] - disabled, hasPadding, backgroundColor and placeholder properties to Thumbnail component ([#2168](https://github.com/justeattakeaway/pie/pull/2168)) by [@bntsv](https://github.com/bntsv)

### Patch Changes

- Updated dependencies [[`25bc42c`](https://github.com/justeattakeaway/pie/commit/25bc42cc7db7d07b6b1675723a233fb7a0493e00), [`26661d9`](https://github.com/justeattakeaway/pie/commit/26661d915191b8b0baf7a985ddac5454f354be23), [`1784ddb`](https://github.com/justeattakeaway/pie/commit/1784ddb98bac14340559bbc7c1714e2e39fe37c7)]:
  - @justeattakeaway/pie-thumbnail@0.3.0

## 1.19.2

### Patch Changes

- Updated dependencies [[`9e75452`](https://github.com/justeattakeaway/pie/commit/9e7545241a4a4e008d918b32d4f3df1daa6f99da), [`4303fef`](https://github.com/justeattakeaway/pie/commit/4303fef22a391101d542e7d08b322c20d160b289)]:
  - @justeattakeaway/pie-css@0.14.1
  - @justeattakeaway/pie-radio-group@0.6.0

## 1.19.1

### Patch Changes

- [Fixed] - Ensure page doesn't scroll when the modal is opened ([#2152](https://github.com/justeattakeaway/pie/pull/2152)) by [@raoufswe](https://github.com/raoufswe)

- Updated dependencies [[`9d66d1c`](https://github.com/justeattakeaway/pie/commit/9d66d1cdd23d9f986da3e33c3dd9ad1ac63d4915), [`678283f`](https://github.com/justeattakeaway/pie/commit/678283fbdc0da22c9377e18c55fac2ef4deb66c2), [`210f849`](https://github.com/justeattakeaway/pie/commit/210f849531601f29d4d27f27ce4cbd671d041e86)]:
  - @justeattakeaway/pie-modal@1.1.1
  - @justeattakeaway/pie-radio-group@0.5.0
  - @justeattakeaway/pie-radio@0.7.0
  - @justeattakeaway/pie-cookie-banner@1.2.4

## 1.19.0

### Minor Changes

- [Updated] - pie-design-tokens version bump to 6.8.0 that changes our approach to light/dark colour mode support. Now PIE tokens for each mode have consistent naming. `-dark-`, `-highcontrast-`, `-highcontrast-dark-` prefixes were removed from token naming. ([#2143](https://github.com/justeattakeaway/pie/pull/2143)) by [@dandel10n](https://github.com/dandel10n)

- [Added] - basic functionality of thumbnail component ([#2138](https://github.com/justeattakeaway/pie/pull/2138)) by [@bntsv](https://github.com/bntsv)

### Patch Changes

- Updated dependencies [[`e637001`](https://github.com/justeattakeaway/pie/commit/e637001f2a5adc4ef582941344d76bf1e5fcde77), [`d53513c`](https://github.com/justeattakeaway/pie/commit/d53513c263039ea2cca47e6381716e732c4e6906), [`e637001`](https://github.com/justeattakeaway/pie/commit/e637001f2a5adc4ef582941344d76bf1e5fcde77), [`d53513c`](https://github.com/justeattakeaway/pie/commit/d53513c263039ea2cca47e6381716e732c4e6906), [`7471690`](https://github.com/justeattakeaway/pie/commit/74716905d3ec748fc55ccaa51ac67adf1da44846)]:
  - @justeattakeaway/pie-card@0.22.0
  - @justeattakeaway/pie-text-input@0.25.0
  - @justeattakeaway/pie-modal@1.1.0
  - @justeattakeaway/pie-css@0.14.0
  - @justeattakeaway/pie-divider@1.1.0
  - @justeattakeaway/pie-thumbnail@0.2.0
  - @justeattakeaway/pie-cookie-banner@1.2.3

## 1.18.0

### Minor Changes

- [Changed] - move the toast and toast provider components to beta ([#2144](https://github.com/justeattakeaway/pie/pull/2144)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- Updated dependencies [[`6820b64`](https://github.com/justeattakeaway/pie/commit/6820b64a2cc4b10653829d3b87228fa1b1758c6d), [`c3fa7c9`](https://github.com/justeattakeaway/pie/commit/c3fa7c9e9ffcea22eff18b0b47a159fd4ee23b22)]:
  - @justeattakeaway/pie-toast-provider@0.2.0
  - @justeattakeaway/pie-toast@0.7.0

## 1.17.0

### Minor Changes

- [Added] - priority order for the toast provider ([#2098](https://github.com/justeattakeaway/pie/pull/2098)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- Updated dependencies [[`109dd8e`](https://github.com/justeattakeaway/pie/commit/109dd8ec7af3cf9bbacc0af1c7c18a17e62c8fa1)]:
  - @justeattakeaway/pie-toast-provider@0.1.0
  - @justeattakeaway/pie-toast@0.6.0

## 1.16.5

### Patch Changes

- [Changed] - Updates Readme information about component status ([#2116](https://github.com/justeattakeaway/pie/pull/2116)) by [@maledr5](https://github.com/maledr5)

## 1.16.4

### Patch Changes

- Updated dependencies [[`c926464`](https://github.com/justeattakeaway/pie/commit/c926464254ff33fdd116435151194bc9e2ed581c), [`c926464`](https://github.com/justeattakeaway/pie/commit/c926464254ff33fdd116435151194bc9e2ed581c)]:
  - @justeattakeaway/pie-radio@0.6.0
  - @justeattakeaway/pie-radio-group@0.4.0

## 1.16.3

### Patch Changes

- Updated dependencies [[`55c347b`](https://github.com/justeattakeaway/pie/commit/55c347bdf0682ffdbe8244149a72029157862668)]:
  - @justeattakeaway/pie-thumbnail@0.1.0

## 1.16.2

### Patch Changes

- Updated dependencies [[`78d17bb`](https://github.com/justeattakeaway/pie/commit/78d17bbdb36993c1e158d14aa6f7a6448fe34028), [`c7482cf`](https://github.com/justeattakeaway/pie/commit/c7482cf48f8dc169fba87b095c294b7247f95a72), [`5ca0be3`](https://github.com/justeattakeaway/pie/commit/5ca0be39dfa0d83f3a07f7d36739aca840f6c6a0)]:
  - @justeattakeaway/pie-icons-webc@1.2.0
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

## 1.16.1

### Patch Changes

- Updated dependencies [[`59743d9`](https://github.com/justeattakeaway/pie/commit/59743d9cdfca179d6322c6806402491fc1fe3788), [`59743d9`](https://github.com/justeattakeaway/pie/commit/59743d9cdfca179d6322c6806402491fc1fe3788)]:
  - @justeattakeaway/pie-button@1.1.0
  - @justeattakeaway/pie-cookie-banner@1.2.1
  - @justeattakeaway/pie-modal@1.0.1
  - @justeattakeaway/pie-toast@0.5.1

## 1.16.0

### Minor Changes

- [Updated] - ensure the toast component works on RTL ([#2082](https://github.com/justeattakeaway/pie/pull/2082)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- Updated dependencies [[`fed802c`](https://github.com/justeattakeaway/pie/commit/fed802cfa90afc1bb6e20b91dc80aa655e07ea5c), [`9f666e6`](https://github.com/justeattakeaway/pie/commit/9f666e6660bd23fda54fddbfe00ee134f72959b5)]:
  - @justeattakeaway/pie-toast@0.5.0

## 1.15.2

### Patch Changes

- Updated dependencies [[`f903bc078`](https://github.com/justeattakeaway/pie/commit/f903bc0783149f5f59495075521d184fc08b0004)]:
  - @justeattakeaway/pie-cookie-banner@1.2.0

## 1.15.1

### Patch Changes

- [Changed] - Complete the toast code page ([#2068](https://github.com/justeattakeaway/pie/pull/2068)) by [@thejfreitas](https://github.com/thejfreitas)

- Updated dependencies [[`2dd4d5378`](https://github.com/justeattakeaway/pie/commit/2dd4d53786ce0582f2436e4dd063b6adbb4485f0), [`d9284517b`](https://github.com/justeattakeaway/pie/commit/d9284517bab53ed0dbcb746829bf26d7fee4376e)]:
  - @justeattakeaway/pie-cookie-banner@1.1.0
  - @justeattakeaway/pie-toast@0.4.6

## 1.15.0

### Minor Changes

- [Added] - Refactor to use @justeattakeaway/pie-monorepo-utils to import component statuses ([#2034](https://github.com/justeattakeaway/pie/pull/2034)) by [@siggerzz](https://github.com/siggerzz)

## 1.14.0

### Minor Changes

- [Updated] - remove the `label` prop and use the pie-form-label component instead. ([#2054](https://github.com/justeattakeaway/pie/pull/2054)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- [Added] - the role attribute to the toast component ([#2051](https://github.com/justeattakeaway/pie/pull/2051)) by [@raoufswe](https://github.com/raoufswe)

- Updated dependencies [[`b55f6837c`](https://github.com/justeattakeaway/pie/commit/b55f6837c9c51ac1011fb9a2d4864470c1018fac), [`64544570e`](https://github.com/justeattakeaway/pie/commit/64544570e992a58c1dc37935bd6b04a95fc51037)]:
  - @justeattakeaway/pie-toast@0.4.5
  - @justeattakeaway/pie-textarea@0.13.0

## 1.13.0

### Minor Changes

- [Removed] - deprecate the maxLength prop ([#2050](https://github.com/justeattakeaway/pie/pull/2050)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- Updated dependencies [[`9696d0088`](https://github.com/justeattakeaway/pie/commit/9696d00884a4705c5ea9f264a7ac5e280e7f6f22)]:
  - @justeattakeaway/pie-textarea@0.12.0

## 1.12.0

### Minor Changes

- [Updated] - (Breaking change) rename the following variants: ([#2023](https://github.com/justeattakeaway/pie/pull/2023)) by [@raoufswe](https://github.com/raoufswe)

      - blue to information
      - green to success
      - red to error
      - yellow to brand-05
      - brand to brand-02

- [Added] - Implement trailing icon for interactive variants ([#2025](https://github.com/justeattakeaway/pie/pull/2025)) by [@raoufswe](https://github.com/raoufswe)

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

## 1.11.0

### Minor Changes

- [Added] - assistive text and status to the pie radio group ([#2013](https://github.com/justeattakeaway/pie/pull/2013)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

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

## 1.10.1

### Patch Changes

- Updated dependencies [[`f2672091f`](https://github.com/justeattakeaway/pie/commit/f2672091f08995751a4aceaf2c4aa8f333764fee), [`88d9d42ff`](https://github.com/justeattakeaway/pie/commit/88d9d42ff5652fb8de49c2fdffab0220f32b6f5a)]:
  - @justeattakeaway/pie-tag@0.11.1
  - @justeattakeaway/pie-icons-webc@1.1.0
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

## 1.10.0

### Minor Changes

- [Added] - basic functionality of the radio group component ([#2006](https://github.com/justeattakeaway/pie/pull/2006)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- [Fixed] - pie-button in form slot closes the modal on form submit ([#2008](https://github.com/justeattakeaway/pie/pull/2008)) by [@raoufswe](https://github.com/raoufswe)

- Updated dependencies [[`7fc0ea399`](https://github.com/justeattakeaway/pie/commit/7fc0ea39907e48d9bd44aac249be50426edf2d5f), [`3fdd13af4`](https://github.com/justeattakeaway/pie/commit/3fdd13af4a803d2fe0c7cb3eb7d5d2bb42a5c44d), [`7fc0ea399`](https://github.com/justeattakeaway/pie/commit/7fc0ea39907e48d9bd44aac249be50426edf2d5f)]:
  - @justeattakeaway/pie-radio-group@0.2.0
  - @justeattakeaway/pie-radio@0.4.0
  - @justeattakeaway/pie-modal@0.49.2
  - @justeattakeaway/pie-checkbox-group@0.7.4
  - @justeattakeaway/pie-checkbox@0.13.4
  - @justeattakeaway/pie-cookie-banner@1.0.1

## 1.9.0

### Minor Changes

- - [Fixed] - Prevent emitting events when the chip is disabled ([#1987](https://github.com/justeattakeaway/pie/pull/1987)) by [@raoufswe](https://github.com/raoufswe)

  - [Updated] - When `isDismissible` is set to true, only the close icon can be interactive

### Patch Changes

- Updated dependencies [[`c33b1002a`](https://github.com/justeattakeaway/pie/commit/c33b1002aa031147b173c73c3ff8b24f7015477a)]:
  - @justeattakeaway/pie-chip@0.9.0

## 1.8.0

### Minor Changes

- [Added] - Replaced Locale with Tenant/Language props ([#1823](https://github.com/justeattakeaway/pie/pull/1823)) by [@oliversweb](https://github.com/oliversweb)

### Patch Changes

- [Added] - new variants `brand-03`, `brand-04` and `brand-06` to the tag component ([#1967](https://github.com/justeattakeaway/pie/pull/1967)) by [@raoufswe](https://github.com/raoufswe)

- Updated dependencies [[`0aca04661`](https://github.com/justeattakeaway/pie/commit/0aca04661b4e559632b4562cbd5c87e1b2aa2c19), [`427e613e1`](https://github.com/justeattakeaway/pie/commit/427e613e1c049b9e81996f4f45d22c3ea61ec289), [`7c92877e4`](https://github.com/justeattakeaway/pie/commit/7c92877e48807a70ff2a515cd389d90ca6482af0), [`b4fe49ed5`](https://github.com/justeattakeaway/pie/commit/b4fe49ed53ddbe0f8fdb25e80d344506e1803715)]:
  - @justeattakeaway/pie-tag@0.11.0
  - @justeattakeaway/pie-cookie-banner@1.0.0
  - @justeattakeaway/pie-textarea@0.11.0

## 1.7.0

### Minor Changes

- [Added] - Aria property to icon button ([#1982](https://github.com/justeattakeaway/pie/pull/1982)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`8bfafc270`](https://github.com/justeattakeaway/pie/commit/8bfafc2707f7d01a64c313d23c1a4e490dc16d56), [`f46774b84`](https://github.com/justeattakeaway/pie/commit/f46774b84f05d04a7769d2ce1a0d52d2717c09c0), [`c55581f90`](https://github.com/justeattakeaway/pie/commit/c55581f9033395645ba59947a76bfbe6f17cd904), [`956afc8b9`](https://github.com/justeattakeaway/pie/commit/956afc8b9bfef9f4aff5070c44f6064da04b943d)]:
  - @justeattakeaway/pie-icons-webc@1.0.0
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

## 1.6.2

### Patch Changes

- Updated dependencies [[`e921c5efa`](https://github.com/justeattakeaway/pie/commit/e921c5efadee57ac8f1eec326d317da42bf48db1), [`e921c5efa`](https://github.com/justeattakeaway/pie/commit/e921c5efadee57ac8f1eec326d317da42bf48db1)]:
  - @justeattakeaway/pie-modal@0.49.0
  - @justeattakeaway/pie-cookie-banner@0.26.10

## 1.6.1

### Patch Changes

- Updated dependencies [[`a58702b6f`](https://github.com/justeattakeaway/pie/commit/a58702b6ffb1dbf8d82faf1b6307643859a8283d)]:
  - @justeattakeaway/pie-radio@0.3.0

## 1.6.0

### Minor Changes

- [Added] - `duration` property into pie-toast ([#1862](https://github.com/justeattakeaway/pie/pull/1862)) by [@thejfreitas](https://github.com/thejfreitas)

  [Added] - Auto-dismiss functionality into pie-toast with default duration of 5 seconds

### Patch Changes

- [Fixed] - Imports to align with new linting rule ([#1622](https://github.com/justeattakeaway/pie/pull/1622)) by [@xander-marjoram](https://github.com/xander-marjoram)

  [Removed] - Empty lines at the start of some files

- Updated dependencies [[`efb35af66`](https://github.com/justeattakeaway/pie/commit/efb35af6604ca86d0b39ec01421a376050698edf), [`c5ba7c941`](https://github.com/justeattakeaway/pie/commit/c5ba7c941a01b09f23a2f462529d51ec7ea69802)]:
  - @justeattakeaway/pie-assistive-text@0.7.3
  - @justeattakeaway/pie-button@0.49.3
  - @justeattakeaway/pie-card@0.21.2
  - @justeattakeaway/pie-checkbox@0.13.2
  - @justeattakeaway/pie-checkbox-group@0.7.2
  - @justeattakeaway/pie-chip@0.8.5
  - @justeattakeaway/pie-css@0.13.1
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
  - @justeattakeaway/pie-icons-webc@0.25.3

## 1.5.4

### Patch Changes

- Updated dependencies [[`41b5725be`](https://github.com/justeattakeaway/pie/commit/41b5725be16fde119c533b953c51db28f01c1706)]:
  - @justeattakeaway/pie-modal@0.48.0
  - @justeattakeaway/pie-cookie-banner@0.26.8

## 1.5.3

### Patch Changes

- Updated dependencies [[`8a12ac58a`](https://github.com/justeattakeaway/pie/commit/8a12ac58a83a501e441d859af9e5719259a0e4c2)]:
  - @justeattakeaway/pie-cookie-banner@0.26.7

## 1.5.2

### Patch Changes

- [Fixed] - Ensure the card is not interactive when `disabled` is passed ([#1930](https://github.com/justeattakeaway/pie/pull/1930)) by [@raoufswe](https://github.com/raoufswe)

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
  - @justeattakeaway/pie-icons-webc@0.25.2

## 1.5.1

### Patch Changes

- [Added] - Form functionality, missing prop tests and form story ([#1927](https://github.com/justeattakeaway/pie/pull/1927)) by [@xander-marjoram](https://github.com/xander-marjoram)

- Updated dependencies [[`db1d4c890`](https://github.com/justeattakeaway/pie/commit/db1d4c8901bb4c4b6776dd1c33b9fa149561da5c), [`3f3e1d4ca`](https://github.com/justeattakeaway/pie/commit/3f3e1d4caebe0aa5c654c5d7d4620c72aa5d065d)]:
  - @justeattakeaway/pie-card@0.21.0
  - @justeattakeaway/pie-radio@0.2.0

## 1.5.0

### Minor Changes

- [Changed] - pie-design-tokens version bump to 6.5.0. ([#1861](https://github.com/justeattakeaway/pie/pull/1861)) by [@dandel10n](https://github.com/dandel10n)

### Patch Changes

- [Changed] - Version bumps for renovate/snyk/dependabot ([#1929](https://github.com/justeattakeaway/pie/pull/1929)) by [@xander-marjoram](https://github.com/xander-marjoram)

- Updated dependencies [[`eaaeba93a`](https://github.com/justeattakeaway/pie/commit/eaaeba93a7267de290fea39726b59e472e2db3a7), [`77dea2fc1`](https://github.com/justeattakeaway/pie/commit/77dea2fc10942df226a33dbd3a8ac86a33955f5b), [`77dea2fc1`](https://github.com/justeattakeaway/pie/commit/77dea2fc10942df226a33dbd3a8ac86a33955f5b), [`77dea2fc1`](https://github.com/justeattakeaway/pie/commit/77dea2fc10942df226a33dbd3a8ac86a33955f5b)]:
  - @justeattakeaway/pie-css@0.13.0
  - @justeattakeaway/pie-cookie-banner@0.26.5
  - @justeattakeaway/pie-notification@0.12.0
  - @justeattakeaway/pie-modal@0.47.0

## 1.4.2

### Patch Changes

- [Added] - checked, defaultChecked, disabled, name, required and value props ([#1859](https://github.com/justeattakeaway/pie/pull/1859)) by [@xander-marjoram](https://github.com/xander-marjoram)

- [Added] - dependency of pie-lottie-player to storybook to fix resolution error when running yarn dev ([#1915](https://github.com/justeattakeaway/pie/pull/1915)) by [@jamieomaguire](https://github.com/jamieomaguire)

- Updated dependencies [[`3450fbb55`](https://github.com/justeattakeaway/pie/commit/3450fbb55c6902b23b554f5d023329c12a60af37)]:
  - @justeattakeaway/pie-radio@0.1.0

## 1.4.1

### Patch Changes

- Updated dependencies [[`602ca5366`](https://github.com/justeattakeaway/pie/commit/602ca5366a19197dadbbdba59def27ed091233b4)]:
  - @justeattakeaway/pie-checkbox@0.13.0

## 1.4.0

### Minor Changes

- [Changed] - use storybook's Meta type instead of custom StoryMeta type ([#1878](https://github.com/justeattakeaway/pie/pull/1878)) by [@xander-marjoram](https://github.com/xander-marjoram)

### Patch Changes

- [Changed] - Add caching for `generate:component-statuses` build. ([#1838](https://github.com/justeattakeaway/pie/pull/1838)) by [@xander-marjoram](https://github.com/xander-marjoram)

  [Added] - New `copy:component-statuses` script for `pie-docs` and `pie-storybook` which copies the status file from the root.

## 1.3.5

### Patch Changes

- Updated dependencies [[`05f750dd8`](https://github.com/justeattakeaway/pie/commit/05f750dd81fd817ae34e46e90912bad704b91a9d), [`097cdfaf9`](https://github.com/justeattakeaway/pie/commit/097cdfaf9e64c9c5b75cf17cd773363ef7398447)]:
  - @justeattakeaway/pie-card@0.20.1
  - @justeattakeaway/pie-chip@0.8.3

## 1.3.4

### Patch Changes

- [Changed] - `pie-textarea` `maxLength` prop description and fixed typo ([#1818](https://github.com/justeattakeaway/pie/pull/1818)) by [@leksaBoiko](https://github.com/leksaBoiko)

- Updated dependencies [[`179dc6f49`](https://github.com/justeattakeaway/pie/commit/179dc6f49b3958983e3ff774a75a479554da5997), [`e35c49aff`](https://github.com/justeattakeaway/pie/commit/e35c49aff02a36c1374572291835066c8d59fc63)]:
  - @justeattakeaway/pie-notification@0.11.0
  - @justeattakeaway/pie-radio-group@0.1.0

## 1.3.3

### Patch Changes

- [Added] - story and controls for pie-lottie-player ([#1763](https://github.com/justeattakeaway/pie/pull/1763)) by [@fernandofranca](https://github.com/fernandofranca)

- [Changed] - use classes instead of attributes for styling ([#1825](https://github.com/justeattakeaway/pie/pull/1825)) by [@xander-marjoram](https://github.com/xander-marjoram)

  [Added] - Default values of `false` for `disabled` and `readonly` props. No change in behaviour expected.

- Updated dependencies [[`8478fee23`](https://github.com/justeattakeaway/pie/commit/8478fee2338f0fe1d724fe79662d883763e501e2), [`ce0ea6f0d`](https://github.com/justeattakeaway/pie/commit/ce0ea6f0dd3210b21a08e945d90e0be945485fb4), [`f9e6c541c`](https://github.com/justeattakeaway/pie/commit/f9e6c541c90d55b45a18e1fb43091c0ed4eb5e8b)]:
  - @justeattakeaway/pie-text-input@0.24.0
  - @justeattakeaway/pie-card@0.20.0
  - @justeattakeaway/pie-textarea@0.10.0

## 1.3.2

### Patch Changes

- [Changed] - use classes instead of attributes for styling ([#1797](https://github.com/justeattakeaway/pie/pull/1797)) by [@xander-marjoram](https://github.com/xander-marjoram)

- [Added] - initial `pie-radio` files from component generator ([#1795](https://github.com/justeattakeaway/pie/pull/1795)) by [@leksaBoiko](https://github.com/leksaBoiko)

- Updated dependencies [[`d2629cce7`](https://github.com/justeattakeaway/pie/commit/d2629cce769458e1eca0fcf68bca3215c93d6bd4), [`c46fceb99`](https://github.com/justeattakeaway/pie/commit/c46fceb99429784155fb016c687d9692e350715c), [`4435d0aee`](https://github.com/justeattakeaway/pie/commit/4435d0aee2115b8ec8b916c387711e1288e55540)]:
  - @justeattakeaway/pie-link@0.18.0
  - @justeattakeaway/pie-cookie-banner@0.26.4
  - @justeattakeaway/pie-checkbox-group@0.7.0

## 1.3.1

### Patch Changes

- [Changed] - Rename `isDimmed` prop to `disabled` ([#1765](https://github.com/justeattakeaway/pie/pull/1765)) by [@xander-marjoram](https://github.com/xander-marjoram)

  [Added] - `isInteractive` prop which renders the tag as a button
  [Added] - Interactive styling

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

## 1.3.0

### Minor Changes

- [Added] - `Labelled` story and a storybook control for the `label` property ([#1746](https://github.com/justeattakeaway/pie/pull/1746)) by [@leksaBoiko](https://github.com/leksaBoiko)

- [Added] - support `placeholder` and `readonly` props ([#1747](https://github.com/justeattakeaway/pie/pull/1747)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- [Changed] - use classes instead of attributes for styling ([#1749](https://github.com/justeattakeaway/pie/pull/1749)) by [@xander-marjoram](https://github.com/xander-marjoram)

- Updated dependencies [[`8566e9062`](https://github.com/justeattakeaway/pie/commit/8566e9062b3fbf1d7283ce7663a377acea4be8cc), [`ba44e6df8`](https://github.com/justeattakeaway/pie/commit/ba44e6df8756e3b827b99b528b88487a5cee4cc6), [`1108446ab`](https://github.com/justeattakeaway/pie/commit/1108446ab5bae36f35892d0c190a9648c40c88f4), [`ba44e6df8`](https://github.com/justeattakeaway/pie/commit/ba44e6df8756e3b827b99b528b88487a5cee4cc6)]:
  - @justeattakeaway/pie-divider@0.14.0
  - @justeattakeaway/pie-text-input@0.23.6
  - @justeattakeaway/pie-tag@0.9.10
  - @justeattakeaway/pie-textarea@0.9.0
  - @justeattakeaway/pie-cookie-banner@0.26.2

## 1.2.2

### Patch Changes

- [Added] - anchor story for pie-button ([#1703](https://github.com/justeattakeaway/pie/pull/1703)) by [@xander-marjoram](https://github.com/xander-marjoram)

  [Added] - new props to button stories
  [Changed] - exclude some button props from stories where they aren't relevant

- Updated dependencies [[`7de240b2d`](https://github.com/justeattakeaway/pie/commit/7de240b2d00df37493f4d29d9a7baac10ebc90ee), [`2f8c8be9d`](https://github.com/justeattakeaway/pie/commit/2f8c8be9d8c90a2e2be2e58d7d2bec99cbac9792)]:
  - @justeattakeaway/pie-button@0.49.0
  - @justeattakeaway/pie-icons-webc@0.25.1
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

## 1.2.1

### Patch Changes

- [Added] - Catalan locale ([#1731](https://github.com/justeattakeaway/pie/pull/1731)) by [@xander-marjoram](https://github.com/xander-marjoram)

- Updated dependencies [[`415046470`](https://github.com/justeattakeaway/pie/commit/41504647009fa672b1d7e8309a4188fcd3d24a55)]:
  - @justeattakeaway/pie-cookie-banner@0.26.0

## 1.2.0

### Minor Changes

- [Added] - storybook controls for the `assistiveText` and `status` properties ([#1717](https://github.com/justeattakeaway/pie/pull/1717)) by [@leksaBoiko](https://github.com/leksaBoiko)

### Patch Changes

- Updated dependencies [[`af1eb5eb2`](https://github.com/justeattakeaway/pie/commit/af1eb5eb22552ffcd604589173986cee77bfb5f1), [`54daf4fb4`](https://github.com/justeattakeaway/pie/commit/54daf4fb47659c996ad525139c9ad8db99a125c7), [`54daf4fb4`](https://github.com/justeattakeaway/pie/commit/54daf4fb47659c996ad525139c9ad8db99a125c7), [`339be3140`](https://github.com/justeattakeaway/pie/commit/339be314031e9121c40127820cbb7105d7a76a42), [`00688a2a9`](https://github.com/justeattakeaway/pie/commit/00688a2a92916225c676e3937814b21d12052056)]:
  - @justeattakeaway/pie-textarea@0.8.0
  - @justeattakeaway/pie-chip@0.8.0
  - @justeattakeaway/pie-checkbox-group@0.6.2
  - @justeattakeaway/pie-checkbox@0.12.2

## 1.1.6

### Patch Changes

- [Changed] - use classes instead of attributes for styling ([#1715](https://github.com/justeattakeaway/pie/pull/1715)) by [@xander-marjoram](https://github.com/xander-marjoram)

- Updated dependencies [[`95fbc5e5f`](https://github.com/justeattakeaway/pie/commit/95fbc5e5f71a1eb9af08ef6689eeabf3360c5254)]:
  - @justeattakeaway/pie-switch@0.30.0
  - @justeattakeaway/pie-cookie-banner@0.25.1

## 1.1.5

### Patch Changes

- [Added] - new `defaultValue` prop has been added. ([#1697](https://github.com/justeattakeaway/pie/pull/1697)) by [@leksaBoiko](https://github.com/leksaBoiko)

- Updated dependencies [[`de81be88f`](https://github.com/justeattakeaway/pie/commit/de81be88fb0f6343fc76f83436d765d281ad86f5)]:
  - @justeattakeaway/pie-textarea@0.7.0

## 1.1.4

### Patch Changes

- Updated dependencies [[`0789f0e36`](https://github.com/justeattakeaway/pie/commit/0789f0e36316a0e84dc2b4f2786519811ad8a630), [`4472c2445`](https://github.com/justeattakeaway/pie/commit/4472c2445aaf5b8a2a11f83f94c5268b791227f0)]:
  - @justeattakeaway/pie-cookie-banner@0.25.0
  - @justeattakeaway/pie-divider@0.13.9

## 1.1.3

### Patch Changes

- [Changed] - Use classes instead of attributes for styling ([#1696](https://github.com/justeattakeaway/pie/pull/1696)) by [@xander-marjoram](https://github.com/xander-marjoram)

- [Changed] - tidy up modal render functions ([#1696](https://github.com/justeattakeaway/pie/pull/1696)) by [@xander-marjoram](https://github.com/xander-marjoram)

- Updated dependencies [[`ccb4ced90`](https://github.com/justeattakeaway/pie/commit/ccb4ced90fb719567b9e2f0e5c89535108d662d1), [`ccb4ced90`](https://github.com/justeattakeaway/pie/commit/ccb4ced90fb719567b9e2f0e5c89535108d662d1)]:
  - @justeattakeaway/pie-modal@0.46.0
  - @justeattakeaway/pie-cookie-banner@0.24.1

## 1.1.2

### Patch Changes

- Updated dependencies [[`e2274aaac`](https://github.com/justeattakeaway/pie/commit/e2274aaac986fcc288760a22a09e9b4d3b7822b3)]:
  - @justeattakeaway/pie-assistive-text@0.7.0
  - @justeattakeaway/pie-checkbox@0.12.1
  - @justeattakeaway/pie-checkbox-group@0.6.1
  - @justeattakeaway/pie-text-input@0.23.4

## 1.1.1

### Patch Changes

- [Changed] - Recombine modal's leading and supporting action props ([#1685](https://github.com/justeattakeaway/pie/pull/1685)) by [@xander-marjoram](https://github.com/xander-marjoram)

- [Fixed] - use storybook mapping to render different slot content ([#1668](https://github.com/justeattakeaway/pie/pull/1668)) by [@dandel10n](https://github.com/dandel10n)

- Updated dependencies [[`651222101`](https://github.com/justeattakeaway/pie/commit/651222101b349b3c537d1f09c2d33a49851f9d8b), [`395a6dd72`](https://github.com/justeattakeaway/pie/commit/395a6dd72f2dd892d01feffdb0c391276b8214b4), [`70501ef09`](https://github.com/justeattakeaway/pie/commit/70501ef09555e3d16f1e2b020ae2ea5ce0c1e203), [`1801e656a`](https://github.com/justeattakeaway/pie/commit/1801e656a4c7c4c7859a9260821ae10a05f92f8f), [`04141b19f`](https://github.com/justeattakeaway/pie/commit/04141b19f67a43102c73d2b592a151cda426f03a), [`1904ca3db`](https://github.com/justeattakeaway/pie/commit/1904ca3dbaa6c2e23c8822c262887f418e5be40b), [`b32bf5d25`](https://github.com/justeattakeaway/pie/commit/b32bf5d257bb87da130194a9fe2ddf3ec93bced9), [`1904ca3db`](https://github.com/justeattakeaway/pie/commit/1904ca3dbaa6c2e23c8822c262887f418e5be40b), [`ccfe4583c`](https://github.com/justeattakeaway/pie/commit/ccfe4583c274531d879b9c877f4c5c08dc9418cd)]:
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
  - @justeattakeaway/pie-icons-webc@0.25.0

## 1.1.0

### Minor Changes

- [Added] - Character count and label to pie-textarea ([#1666](https://github.com/justeattakeaway/pie/pull/1666)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- [Added] - variant and isStrong props ([#1619](https://github.com/justeattakeaway/pie/pull/1619)) by [@thejfreitas](https://github.com/thejfreitas)

- Updated dependencies [[`576945ab0`](https://github.com/justeattakeaway/pie/commit/576945ab03497a7ad333a818dc0fa212beb18e58), [`576945ab0`](https://github.com/justeattakeaway/pie/commit/576945ab03497a7ad333a818dc0fa212beb18e58), [`2af0d5093`](https://github.com/justeattakeaway/pie/commit/2af0d5093e456195083bbff32d075b24aee3354e)]:
  - @justeattakeaway/pie-form-label@0.14.0
  - @justeattakeaway/pie-textarea@0.6.0
  - @justeattakeaway/pie-toast@0.3.0

## 1.0.0

### Major Changes

- [Changed] - Moved PIE Storybook to v1 release 🎉 ([#1635](https://github.com/justeattakeaway/pie/pull/1635)) by [@ashleynolan](https://github.com/ashleynolan)

  [Changed] - Upgrade to Storybook v8

### Minor Changes

- [Changed] - Split leadingAction and supportingAction props into several new props ([#1626](https://github.com/justeattakeaway/pie/pull/1626)) by [@xander-marjoram](https://github.com/xander-marjoram)

- [Changed] - Alphabetically sort components in Storybook sidebar ([#1662](https://github.com/justeattakeaway/pie/pull/1662)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - pie-textarea component form functionality. Added a new story to storybook with a form integration example. ([#1621](https://github.com/justeattakeaway/pie/pull/1621)) by [@leksaBoiko](https://github.com/leksaBoiko)

  [Updated] - pie-textarea component README.md file

### Patch Changes

- Updated dependencies [[`bde5fdf8e`](https://github.com/justeattakeaway/pie/commit/bde5fdf8e7988963227fbf03229589199073cdcb), [`55857dadc`](https://github.com/justeattakeaway/pie/commit/55857dadc970f8883e1a90b9d0e62da8a90f4a9e), [`61fadf0f2`](https://github.com/justeattakeaway/pie/commit/61fadf0f2e56efcf583a8268e30c442c92e3b075), [`971a6a314`](https://github.com/justeattakeaway/pie/commit/971a6a314693cb6389291dc68d60bff0af929c5b), [`bde5fdf8e`](https://github.com/justeattakeaway/pie/commit/bde5fdf8e7988963227fbf03229589199073cdcb)]:
  - @justeattakeaway/pie-checkbox@0.11.0
  - @justeattakeaway/pie-toast@0.2.1
  - @justeattakeaway/pie-cookie-banner@0.23.0
  - @justeattakeaway/pie-modal@0.44.0
  - @justeattakeaway/pie-textarea@0.5.0
  - @justeattakeaway/pie-checkbox-group@0.5.0

## 0.82.0

### Minor Changes

- [Added] - Initial core properties and markup ([#1563](https://github.com/justeattakeaway/pie/pull/1563)) by [@thejfreitas](https://github.com/thejfreitas)

### Patch Changes

- Updated dependencies [[`100701cf3`](https://github.com/justeattakeaway/pie/commit/100701cf3ce41cd29e24035d628e226e9e322d66), [`42cc25ee9`](https://github.com/justeattakeaway/pie/commit/42cc25ee922dfd47c8cb36277ba4f4f7e749b828), [`42cc25ee9`](https://github.com/justeattakeaway/pie/commit/42cc25ee922dfd47c8cb36277ba4f4f7e749b828), [`42cc25ee9`](https://github.com/justeattakeaway/pie/commit/42cc25ee922dfd47c8cb36277ba4f4f7e749b828)]:
  - @justeattakeaway/pie-toast@0.2.0
  - @justeattakeaway/pie-assistive-text@0.6.0
  - @justeattakeaway/pie-checkbox-group@0.4.0
  - @justeattakeaway/pie-checkbox@0.10.0
  - @justeattakeaway/pie-text-input@0.23.2

## 0.81.5

### Patch Changes

- Updated dependencies [[`d47b4cc02`](https://github.com/justeattakeaway/pie/commit/d47b4cc02465db340b8be94f5e24a09d363713c8), [`d3d974c76`](https://github.com/justeattakeaway/pie/commit/d3d974c76a5ee1e800c30b59e81002d089b5a26d), [`927b800ed`](https://github.com/justeattakeaway/pie/commit/927b800ed2456c6db299694fbf850dea4aed34bd), [`d47b4cc02`](https://github.com/justeattakeaway/pie/commit/d47b4cc02465db340b8be94f5e24a09d363713c8)]:
  - @justeattakeaway/pie-checkbox@0.9.0
  - @justeattakeaway/pie-button@0.48.0
  - @justeattakeaway/pie-switch@0.29.11
  - @justeattakeaway/pie-checkbox-group@0.3.0
  - @justeattakeaway/pie-cookie-banner@0.22.1
  - @justeattakeaway/pie-modal@0.43.5

## 0.81.4

### Patch Changes

- [Added] - main logic for checkbox-group ([#1581](https://github.com/justeattakeaway/pie/pull/1581)) by [@dandel10n](https://github.com/dandel10n)

- Updated dependencies [[`46bdcbe01`](https://github.com/justeattakeaway/pie/commit/46bdcbe01aeb7309bb7616114310736af70317d8), [`d2b3e77e8`](https://github.com/justeattakeaway/pie/commit/d2b3e77e8c90c6638294100f3f3aa56c5e69d02b), [`acbf96324`](https://github.com/justeattakeaway/pie/commit/acbf9632400026a3c08b7090283479b4c1049ffc), [`46bdcbe01`](https://github.com/justeattakeaway/pie/commit/46bdcbe01aeb7309bb7616114310736af70317d8)]:
  - @justeattakeaway/pie-checkbox-group@0.2.0
  - @justeattakeaway/pie-cookie-banner@0.22.0
  - @justeattakeaway/pie-checkbox@0.8.0

## 0.81.3

### Patch Changes

- [Added] - resize prop for textarea ([#1574](https://github.com/justeattakeaway/pie/pull/1574)) by [@xander-marjoram](https://github.com/xander-marjoram)

  [Added] - auto and manual sizing functionality
  [Added] - styling for different sizes
  [Added] - disabled and focus styles
  [Added] - visual and component tests
  [Changed] - update textarea storybook story

- Updated dependencies [[`8e4ab30d7`](https://github.com/justeattakeaway/pie/commit/8e4ab30d7c35e8a5cc5120dcce1420b533cf62e9)]:
  - @justeattakeaway/pie-textarea@0.4.0

## 0.81.2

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
  - @justeattakeaway/pie-icons-webc@0.24.2

## 0.81.1

### Patch Changes

- Updated dependencies [[`46eee070d`](https://github.com/justeattakeaway/pie/commit/46eee070d9b9861a79715c83eb8a8f63b4802350), [`d2819ce1f`](https://github.com/justeattakeaway/pie/commit/d2819ce1f7f9ac0772aaa7aecec7004b2251ca91)]:
  - @justeattakeaway/pie-checkbox@0.7.0

## 0.81.0

### Minor Changes

- [Added] - `size` property that defaults to `medium` ([#1551](https://github.com/justeattakeaway/pie/pull/1551)) by [@leksaBoiko](https://github.com/leksaBoiko)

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

## 0.80.0

### Minor Changes

- [Added] - Render a textarea inside the pie-textarea with a `disabled` property that defaults to `false` ([#1539](https://github.com/justeattakeaway/pie/pull/1539)) by [@leksaBoiko](https://github.com/leksaBoiko)

### Patch Changes

- [Updated] - pie-design-tokens version bump to 6.3.1 ([#1546](https://github.com/justeattakeaway/pie/pull/1546)) by [@dandel10n](https://github.com/dandel10n)

- Updated dependencies [[`ddd2dca0f`](https://github.com/justeattakeaway/pie/commit/ddd2dca0f44724e7308011c6e63733e172b091bc), [`f582e9263`](https://github.com/justeattakeaway/pie/commit/f582e92638dfb142833602200354fb3add131a45)]:
  - @justeattakeaway/pie-cookie-banner@0.20.4
  - @justeattakeaway/pie-modal@0.43.2
  - @justeattakeaway/pie-css@0.12.1
  - @justeattakeaway/pie-textarea@0.2.0

## 0.79.3

### Patch Changes

- [Added] - `assistiveText` and `status` properties. ([#1516](https://github.com/justeattakeaway/pie/pull/1516)) by [@leksaBoiko](https://github.com/leksaBoiko)

- Updated dependencies [[`996293ecb`](https://github.com/justeattakeaway/pie/commit/996293ecb3e98627e8ad25abd2660af54e8d0af0), [`f3562d62b`](https://github.com/justeattakeaway/pie/commit/f3562d62b7270ab270f8e329e260654c5e9b86a7), [`8d4a611f0`](https://github.com/justeattakeaway/pie/commit/8d4a611f0adcda8496139eeb1213ca85299ff3a5), [`8252356ee`](https://github.com/justeattakeaway/pie/commit/8252356ee250979ef0569df96b11dcf543e000fb), [`e0152be7f`](https://github.com/justeattakeaway/pie/commit/e0152be7fb7dfc0e1c5813160895a88a2bc34d89), [`9dfb31c68`](https://github.com/justeattakeaway/pie/commit/9dfb31c681c526dc4d1fc9f36b9028d9feac1330), [`e0152be7f`](https://github.com/justeattakeaway/pie/commit/e0152be7fb7dfc0e1c5813160895a88a2bc34d89), [`29ec6b66a`](https://github.com/justeattakeaway/pie/commit/29ec6b66a5b6e4dcb4e72c5f16aeddffb118b0a2)]:
  - @justeattakeaway/pie-css@0.12.0
  - @justeattakeaway/pie-text-input@0.23.0
  - @justeattakeaway/pie-checkbox@0.6.0
  - @justeattakeaway/pie-assistive-text@0.5.0

## 0.79.2

### Patch Changes

- [Added] - initial pie-textarea files from component generator ([#1518](https://github.com/justeattakeaway/pie/pull/1518)) by [@xander-marjoram](https://github.com/xander-marjoram)

- Updated dependencies [[`18bc95a0f`](https://github.com/justeattakeaway/pie/commit/18bc95a0f036befc3b5ec6ac58635494b1ae5445), [`d2b2fa52f`](https://github.com/justeattakeaway/pie/commit/d2b2fa52f02e22bf4b4c5aaf787e5287dd7a8bd1), [`6df12416d`](https://github.com/justeattakeaway/pie/commit/6df12416dc3623d607babda8a5d74d738dd8ae42)]:
  - @justeattakeaway/pie-textarea@0.1.0
  - @justeattakeaway/pie-toast@0.1.0
  - @justeattakeaway/pie-modal@0.43.1
  - @justeattakeaway/pie-cookie-banner@0.20.3

## 0.79.1

### Patch Changes

- [Added] - `defaultChecked` property. ([#1504](https://github.com/justeattakeaway/pie/pull/1504)) by [@xander-marjoram](https://github.com/xander-marjoram)

  [Changed] - Clarified usage of `checked` property. This was being used for both the initial and current states.
  [Added] - Form reset behaviour. If the checkbox is associated with a form and the form is reset, `checked` is updated to match the value of `defaultChecked`.

- Updated dependencies [[`cae00e9c7`](https://github.com/justeattakeaway/pie/commit/cae00e9c7418c1afc772f2c0a6962f13f912d196), [`4922de534`](https://github.com/justeattakeaway/pie/commit/4922de534027e6f6373e32efead3042f95d87753), [`63ac0da64`](https://github.com/justeattakeaway/pie/commit/63ac0da64c2919739f1071fde334a710ff2b1b25)]:
  - @justeattakeaway/pie-checkbox@0.5.0
  - @justeattakeaway/pie-modal@0.43.0
  - @justeattakeaway/pie-notification@0.9.1
  - @justeattakeaway/pie-cookie-banner@0.20.2

## 0.79.0

### Minor Changes

- [Changed] - `supportingAction` should only render if `leadingAction` is passed ([#1490](https://github.com/justeattakeaway/pie/pull/1490)) by [@raoufswe](https://github.com/raoufswe)

  [Changed] - The `isDismissible` control on Storybook should only be visible if `isCompact` is set to false

  [Changed] - Simplified the logic of rendering default and named slot icons

  [Changed] - Render a placeholder icon for stories

### Patch Changes

- Updated dependencies [[`9462db3b8`](https://github.com/justeattakeaway/pie/commit/9462db3b8b6a4593d2971b8f15160b11a12d768b), [`17f9409d2`](https://github.com/justeattakeaway/pie/commit/17f9409d2a3bc66570694fb80e4d7501fd6e819e)]:
  - @justeattakeaway/pie-notification@0.9.0
  - @justeattakeaway/pie-icons-webc@0.24.1
  - @justeattakeaway/pie-cookie-banner@0.20.1
  - @justeattakeaway/pie-icon-button@0.28.7
  - @justeattakeaway/pie-modal@0.42.8
  - @justeattakeaway/pie-switch@0.29.8
  - @justeattakeaway/pie-text-input@0.22.2
  - @justeattakeaway/pie-assistive-text@0.4.1
  - @justeattakeaway/pie-chip@0.6.4

## 0.78.0

### Minor Changes

- [Added] - the code section of the notification component ([#1478](https://github.com/justeattakeaway/pie/pull/1478)) by [@raoufswe](https://github.com/raoufswe)

- [Added] - Script to generate json containing the status of each pie web component. To be used by Storybook and Docs site and any other future apps. ([#1479](https://github.com/justeattakeaway/pie/pull/1479)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`fddbbe9cc`](https://github.com/justeattakeaway/pie/commit/fddbbe9ccab4cc458175af7204dcb1d05d49f5ad), [`1903de88d`](https://github.com/justeattakeaway/pie/commit/1903de88d5f9df71483c4f521beb5d999bf4ed1f)]:
  - @justeattakeaway/pie-notification@0.8.0
  - @justeattakeaway/pie-cookie-banner@0.20.0

## 0.77.1

### Patch Changes

- Updated dependencies [[`ccea27bfb`](https://github.com/justeattakeaway/pie/commit/ccea27bfbd5ed3e9112f251b1c7549885982bc06), [`ccea27bfb`](https://github.com/justeattakeaway/pie/commit/ccea27bfbd5ed3e9112f251b1c7549885982bc06), [`ccea27bfb`](https://github.com/justeattakeaway/pie/commit/ccea27bfbd5ed3e9112f251b1c7549885982bc06)]:
  - @justeattakeaway/pie-text-input@0.22.1
  - @justeattakeaway/pie-switch@0.29.7
  - @justeattakeaway/pie-checkbox@0.4.0
  - @justeattakeaway/pie-cookie-banner@0.19.9

## 0.77.0

### Minor Changes

- [Changed] - Split leading and trailing slots into leadingIcon, leadingText and trailingIcon and trailingText due to design requirements and SSR constraints. ([#1483](https://github.com/justeattakeaway/pie/pull/1483)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] Add style to "c-componentStatus" class to fix misaligned icon ([#1484](https://github.com/justeattakeaway/pie/pull/1484)) by [@leksaBoiko](https://github.com/leksaBoiko)

### Patch Changes

- Updated dependencies [[`bd8f779ae`](https://github.com/justeattakeaway/pie/commit/bd8f779aee5b62fe539805efd23c31efc637548c), [`bd8f779ae`](https://github.com/justeattakeaway/pie/commit/bd8f779aee5b62fe539805efd23c31efc637548c), [`ac9e2a837`](https://github.com/justeattakeaway/pie/commit/ac9e2a837675026b62931a1e9531655bc581659d), [`bd8f779ae`](https://github.com/justeattakeaway/pie/commit/bd8f779aee5b62fe539805efd23c31efc637548c)]:
  - @justeattakeaway/pie-assistive-text@0.4.0
  - @justeattakeaway/pie-text-input@0.22.0
  - @justeattakeaway/pie-button@0.47.6
  - @justeattakeaway/pie-switch@0.29.6
  - @justeattakeaway/pie-cookie-banner@0.19.8
  - @justeattakeaway/pie-modal@0.42.7

## 0.76.1

### Patch Changes

- Updated dependencies [[`fab76fafe`](https://github.com/justeattakeaway/pie/commit/fab76fafedf3619449d9817ec3ef8bf3f4b746d9), [`5411e59fe`](https://github.com/justeattakeaway/pie/commit/5411e59fe66521a1bcba191f58acbdb4d48e7b15)]:
  - @justeattakeaway/pie-text-input@0.21.0
  - @justeattakeaway/pie-notification@0.7.0

## 0.76.0

### Minor Changes

- [Changed] - Rename pie-input to pie-text-input ([#1462](https://github.com/justeattakeaway/pie/pull/1462)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`82915502e`](https://github.com/justeattakeaway/pie/commit/82915502e357f0ec8068ec7434eb872a9125ada6)]:
  - @justeattakeaway/pie-text-input@0.20.0

## 0.75.3

### Patch Changes

- [Changed] - component stories to use a single source of truth for props default values ([#1451](https://github.com/justeattakeaway/pie/pull/1451)) by [@fernandofranca](https://github.com/fernandofranca)

- Updated dependencies [[`bfb142f84`](https://github.com/justeattakeaway/pie/commit/bfb142f848a06a8ac6662b300289e34eb22bb6bd), [`abaadfddc`](https://github.com/justeattakeaway/pie/commit/abaadfddc651f9b2516e94449211bbd19a1bf651)]:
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
  - @justeattakeaway/pie-icons-webc@0.24.0
  - @justeattakeaway/pie-form-label@0.13.5

## 0.75.2

### Patch Changes

- [Fixed] - Type declarations for background colours ([#1373](https://github.com/justeattakeaway/pie/pull/1373)) by [@xander-marjoram](https://github.com/xander-marjoram)

- Updated dependencies [[`5d9fea26f`](https://github.com/justeattakeaway/pie/commit/5d9fea26f1e3ff1abf3df241fb9f9a4b4dfc5221)]:
  - @justeattakeaway/pie-checkbox@0.3.0

## 0.75.1

### Patch Changes

- Updated dependencies [[`9b1d8ee1a`](https://github.com/justeattakeaway/pie/commit/9b1d8ee1a47baff6cf4ec57fae3a3da4c52aa795)]:
  - @justeattakeaway/pie-checkbox@0.2.0

## 0.75.0

### Minor Changes

- [Changed] - address design review notes ([#1435](https://github.com/justeattakeaway/pie/pull/1435)) by [@raoufswe](https://github.com/raoufswe)

  - The icons size should be 24 x 24px
  - The top padding of the icon is currently 4px, needs to be reduced to 2px
  - The title should use token 'heading-s/narrow' (16px, 24lh)
  - Update the story title text to `heading` to be consistent
  - The space between the title and supporting text should be 4px
  - The supporting text shouldn't run underneath the close icon.
  - When 'stacked actions = true', the leading action should be above.

### Patch Changes

- [Added] - `position` prop documentation ([#1388](https://github.com/justeattakeaway/pie/pull/1388)) by [@thejfreitas](https://github.com/thejfreitas)

- Updated dependencies [[`a33b7a358`](https://github.com/justeattakeaway/pie/commit/a33b7a35887bc8f0cb9774b959513bf4e1a1cae0), [`65d480cfa`](https://github.com/justeattakeaway/pie/commit/65d480cfada6fbea2eab0bcce244f5e8678214f7)]:
  - @justeattakeaway/pie-notification@0.6.0

## 0.74.2

### Patch Changes

- Updated dependencies [[`0c061b6cf`](https://github.com/justeattakeaway/pie/commit/0c061b6cf3ef8a3c5372ce1cc2aef45bf806e4b8)]:
  - @justeattakeaway/pie-text-input@0.19.0

## 0.74.1

### Patch Changes

- Updated dependencies [[`25715188d`](https://github.com/justeattakeaway/pie/commit/25715188dac8cdcdc1d7d56a09c18fa4ef0254d7)]:
  - @justeattakeaway/pie-checkbox@0.1.0
  - @justeattakeaway/pie-assistive-text@0.3.6
  - @justeattakeaway/pie-button@0.47.4
  - @justeattakeaway/pie-card@0.19.4
  - @justeattakeaway/pie-chip@0.6.2
  - @justeattakeaway/pie-cookie-banner@0.19.6
  - @justeattakeaway/pie-divider@0.13.4
  - @justeattakeaway/pie-form-label@0.13.4
  - @justeattakeaway/pie-icon-button@0.28.5
  - @justeattakeaway/pie-text-input@0.18.2
  - @justeattakeaway/pie-link@0.17.4
  - @justeattakeaway/pie-modal@0.42.5
  - @justeattakeaway/pie-notification@0.5.5
  - @justeattakeaway/pie-spinner@0.6.4
  - @justeattakeaway/pie-switch@0.29.4
  - @justeattakeaway/pie-tag@0.9.5
  - @justeattakeaway/pie-icons-webc@0.23.1

## 0.74.0

### Minor Changes

- [Added] - pie-icons-webc story to display all icons ([#1409](https://github.com/justeattakeaway/pie/pull/1409)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`9eb62f192`](https://github.com/justeattakeaway/pie/commit/9eb62f19282a96a6abaa7400ebf4188febda97b2), [`d325ed167`](https://github.com/justeattakeaway/pie/commit/d325ed167056d6d3e14f8b4535c9d3b2e8c16b90)]:
  - @justeattakeaway/pie-icons-webc@0.23.0
  - @justeattakeaway/pie-assistive-text@0.3.5
  - @justeattakeaway/pie-chip@0.6.1
  - @justeattakeaway/pie-icon-button@0.28.4
  - @justeattakeaway/pie-text-input@0.18.1
  - @justeattakeaway/pie-modal@0.42.4
  - @justeattakeaway/pie-notification@0.5.4
  - @justeattakeaway/pie-switch@0.29.3
  - @justeattakeaway/pie-cookie-banner@0.19.5

## 0.73.1

### Patch Changes

- [Changed] - Use pie-text-input for component status on docs page. Accidentally used pie-button before. ([#1405](https://github.com/justeattakeaway/pie/pull/1405)) by [@jamieomaguire](https://github.com/jamieomaguire)

- Updated dependencies [[`d7798b2b4`](https://github.com/justeattakeaway/pie/commit/d7798b2b406e22618ffc2ae4e372c2fb5c41f187), [`d7798b2b4`](https://github.com/justeattakeaway/pie/commit/d7798b2b406e22618ffc2ae4e372c2fb5c41f187)]:
  - @justeattakeaway/pie-tag@0.9.4
  - @justeattakeaway/pie-chip@0.6.0

## 0.73.0

### Minor Changes

- [Added] - All stories for pie-text-input ([#1399](https://github.com/justeattakeaway/pie/pull/1399)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`c7ba1d856`](https://github.com/justeattakeaway/pie/commit/c7ba1d856cf147fbdedfe37463a712a4c4177002), [`c7ba1d856`](https://github.com/justeattakeaway/pie/commit/c7ba1d856cf147fbdedfe37463a712a4c4177002)]:
  - @justeattakeaway/pie-text-input@0.18.0
  - @justeattakeaway/pie-assistive-text@0.3.4

## 0.72.2

### Patch Changes

- Updated dependencies [[`f575e94a7`](https://github.com/justeattakeaway/pie/commit/f575e94a7bd0afd28a4df51809bd9c21a436dfab)]:
  - @justeattakeaway/pie-text-input@0.17.0

## 0.72.1

### Patch Changes

- [Removed] - Hardcoded named slot icon out of pie-notification component ([#1384](https://github.com/justeattakeaway/pie/pull/1384)) by [@thejfreitas](https://github.com/thejfreitas)

- Updated dependencies [[`9bdd9c947`](https://github.com/justeattakeaway/pie/commit/9bdd9c947110688f509140bfa480dbe8d7770ff9), [`9bdd9c947`](https://github.com/justeattakeaway/pie/commit/9bdd9c947110688f509140bfa480dbe8d7770ff9), [`9bdd9c947`](https://github.com/justeattakeaway/pie/commit/9bdd9c947110688f509140bfa480dbe8d7770ff9), [`9bdd9c947`](https://github.com/justeattakeaway/pie/commit/9bdd9c947110688f509140bfa480dbe8d7770ff9)]:
  - @justeattakeaway/pie-icons-webc@0.22.0
  - @justeattakeaway/pie-icon-button@0.28.3
  - @justeattakeaway/pie-assistive-text@0.3.3
  - @justeattakeaway/pie-button@0.47.3
  - @justeattakeaway/pie-card@0.19.3
  - @justeattakeaway/pie-chip@0.5.3
  - @justeattakeaway/pie-cookie-banner@0.19.4
  - @justeattakeaway/pie-divider@0.13.3
  - @justeattakeaway/pie-form-label@0.13.3
  - @justeattakeaway/pie-text-input@0.16.1
  - @justeattakeaway/pie-link@0.17.3
  - @justeattakeaway/pie-modal@0.42.3
  - @justeattakeaway/pie-notification@0.5.3
  - @justeattakeaway/pie-spinner@0.6.3
  - @justeattakeaway/pie-switch@0.29.2
  - @justeattakeaway/pie-tag@0.9.3

## 0.72.0

### Minor Changes

- [Added] - Help icon with docs site link to component status ([#1365](https://github.com/justeattakeaway/pie/pull/1365)) by [@xander-marjoram](https://github.com/xander-marjoram)

- [Added] - `required` property to pie-text-input component ([#1392](https://github.com/justeattakeaway/pie/pull/1392)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`1086464e8`](https://github.com/justeattakeaway/pie/commit/1086464e86fbce635f4a30783b0c145b7f5854e3), [`6aba71ef8`](https://github.com/justeattakeaway/pie/commit/6aba71ef84765a0cf6285ceeccbabec7851d3a90)]:
  - @justeattakeaway/pie-icons-webc@0.21.0
  - @justeattakeaway/pie-text-input@0.16.0
  - @justeattakeaway/pie-assistive-text@0.3.2
  - @justeattakeaway/pie-button@0.47.2
  - @justeattakeaway/pie-card@0.19.2
  - @justeattakeaway/pie-chip@0.5.2
  - @justeattakeaway/pie-cookie-banner@0.19.3
  - @justeattakeaway/pie-divider@0.13.2
  - @justeattakeaway/pie-form-label@0.13.2
  - @justeattakeaway/pie-icon-button@0.28.2
  - @justeattakeaway/pie-link@0.17.2
  - @justeattakeaway/pie-modal@0.42.2
  - @justeattakeaway/pie-notification@0.5.2
  - @justeattakeaway/pie-spinner@0.6.2
  - @justeattakeaway/pie-switch@0.29.1
  - @justeattakeaway/pie-tag@0.9.2

## 0.71.1

### Patch Changes

- Updated dependencies [[`9bfffe6a5`](https://github.com/justeattakeaway/pie/commit/9bfffe6a5ccb0c03190e6086712941275df60e8b)]:
  - @justeattakeaway/pie-switch@0.29.0
  - @justeattakeaway/pie-cookie-banner@0.19.2

## 0.71.0

### Minor Changes

- [Added] - Display component statuses in story and story doc pages ([#1361](https://github.com/justeattakeaway/pie/pull/1361)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`a7495cba5`](https://github.com/justeattakeaway/pie/commit/a7495cba55203b5dea71e9c51d50cb04fe4bb759)]:
  - @justeattakeaway/pie-assistive-text@0.3.1
  - @justeattakeaway/pie-cookie-banner@0.19.1
  - @justeattakeaway/pie-notification@0.5.1
  - @justeattakeaway/pie-icon-button@0.28.1
  - @justeattakeaway/pie-form-label@0.13.1
  - @justeattakeaway/pie-divider@0.13.1
  - @justeattakeaway/pie-spinner@0.6.1
  - @justeattakeaway/pie-button@0.47.1
  - @justeattakeaway/pie-switch@0.28.1
  - @justeattakeaway/pie-text-input@0.15.1
  - @justeattakeaway/pie-modal@0.42.1
  - @justeattakeaway/pie-card@0.19.1
  - @justeattakeaway/pie-chip@0.5.1
  - @justeattakeaway/pie-link@0.17.1
  - @justeattakeaway/pie-tag@0.9.1

## 0.70.0

### Minor Changes

- [Added] - the following actions to the pie-notification story: isDismissible, leadingAction, supportingAction, hasStackedActions ([#1290](https://github.com/justeattakeaway/pie/pull/1290)) by [@thejfreitas](https://github.com/thejfreitas)

### Patch Changes

- Updated dependencies [[`c9a17ddce`](https://github.com/justeattakeaway/pie/commit/c9a17ddce7bf239be2fff9a453a3cc696d420b07), [`782cd239d`](https://github.com/justeattakeaway/pie/commit/782cd239d205023b9f14bc77ac52277a95f939f8)]:
  - @justeattakeaway/pie-notification@0.5.0
  - @justeattakeaway/pie-chip@0.5.0

## 0.69.0

### Minor Changes

- [Added] - Support for the new `size` prop in `pie-text-input` ([#1354](https://github.com/justeattakeaway/pie/pull/1354)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`74d8c1680`](https://github.com/justeattakeaway/pie/commit/74d8c1680ca632ff21823dbe1d61ef7bf22a36c8), [`31a1b0aaa`](https://github.com/justeattakeaway/pie/commit/31a1b0aaa456a72c79564a33dde30b755cf2cfc3), [`130f1aaa3`](https://github.com/justeattakeaway/pie/commit/130f1aaa32ccd464b213febf75dd147e6b8aecc3)]:
  - @justeattakeaway/pie-chip@0.4.0
  - @justeattakeaway/pie-text-input@0.15.0
  - @justeattakeaway/pie-assistive-text@0.3.0
  - @justeattakeaway/pie-button@0.47.0
  - @justeattakeaway/pie-card@0.19.0
  - @justeattakeaway/pie-cookie-banner@0.19.0
  - @justeattakeaway/pie-divider@0.13.0
  - @justeattakeaway/pie-form-label@0.13.0
  - @justeattakeaway/pie-icon-button@0.28.0
  - @justeattakeaway/pie-link@0.17.0
  - @justeattakeaway/pie-modal@0.42.0
  - @justeattakeaway/pie-notification@0.4.0
  - @justeattakeaway/pie-spinner@0.6.0
  - @justeattakeaway/pie-switch@0.28.0
  - @justeattakeaway/pie-tag@0.9.0
  - @justeattakeaway/pie-icons-webc@0.20.0

## 0.68.0

### Minor Changes

- [Changed] - Use pie-design-tokens v6 ([#1335](https://github.com/justeattakeaway/pie/pull/1335)) by [@xander-marjoram](https://github.com/xander-marjoram)

  [Changed] - Replace uses of `font-interactive-m` with `font-interactive-l`

- [Added] - Sort all component storybook controls alphabetically ([#1337](https://github.com/justeattakeaway/pie/pull/1337)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`e71ede482`](https://github.com/justeattakeaway/pie/commit/e71ede482c2257e95ba2844029bff00fd54e20ac)]:
  - @justeattakeaway/pie-cookie-banner@0.18.0
  - @justeattakeaway/pie-button@0.46.0
  - @justeattakeaway/pie-modal@0.41.0
  - @justeattakeaway/pie-card@0.18.0
  - @justeattakeaway/pie-link@0.16.0

## 0.67.0

### Minor Changes

- [Added] - step, min and max properties to pie-text-input component ([#1332](https://github.com/justeattakeaway/pie/pull/1332)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`93cbb3985`](https://github.com/justeattakeaway/pie/commit/93cbb39853dba44f0c554faa041505d03dcb886d), [`a400bc394`](https://github.com/justeattakeaway/pie/commit/a400bc39491660a1ef04e29eeb15553b80714c44), [`86e7fe4a1`](https://github.com/justeattakeaway/pie/commit/86e7fe4a183db91c3ffa96597acfe826508433b8)]:
  - @justeattakeaway/pie-cookie-banner@0.17.6
  - @justeattakeaway/pie-modal@0.40.0
  - @justeattakeaway/pie-text-input@0.14.0

## 0.66.0

### Minor Changes

- [Added] - Aria support to chip component ([#1309](https://github.com/justeattakeaway/pie/pull/1309)) by [@kevinrodrigues](https://github.com/kevinrodrigues)

### Patch Changes

- Updated dependencies [[`2c85aecb9`](https://github.com/justeattakeaway/pie/commit/2c85aecb9da3989c5a3111a140a87be33d441094), [`a3305634e`](https://github.com/justeattakeaway/pie/commit/a3305634e069e32415bc8fb89e03a85a384560ea), [`2c85aecb9`](https://github.com/justeattakeaway/pie/commit/2c85aecb9da3989c5a3111a140a87be33d441094), [`2c85aecb9`](https://github.com/justeattakeaway/pie/commit/2c85aecb9da3989c5a3111a140a87be33d441094), [`2304a7a94`](https://github.com/justeattakeaway/pie/commit/2304a7a940a565b210bf19902e51961cb205c62f)]:
  - @justeattakeaway/pie-notification@0.3.5
  - @justeattakeaway/pie-spinner@0.5.5
  - @justeattakeaway/pie-button@0.45.6
  - @justeattakeaway/pie-switch@0.27.3
  - @justeattakeaway/pie-modal@0.39.0
  - @justeattakeaway/pie-card@0.17.5
  - @justeattakeaway/pie-assistive-text@0.2.4
  - @justeattakeaway/pie-cookie-banner@0.17.5
  - @justeattakeaway/pie-icon-button@0.27.7
  - @justeattakeaway/pie-form-label@0.12.2
  - @justeattakeaway/pie-divider@0.12.4
  - @justeattakeaway/pie-text-input@0.13.1
  - @justeattakeaway/pie-icons-webc@0.19.1
  - @justeattakeaway/pie-chip@0.3.0
  - @justeattakeaway/pie-link@0.15.4
  - @justeattakeaway/pie-tag@0.8.1
  - @justeattakeaway/pie-css@0.11.0

## 0.65.0

### Minor Changes

- [Added] - Integrate assistive text component into input ([#1288](https://github.com/justeattakeaway/pie/pull/1288)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- Updated dependencies [[`d256fecfd`](https://github.com/justeattakeaway/pie/commit/d256fecfd31b5c4c92404b332a260dfe92cd9e29), [`473f57efc`](https://github.com/justeattakeaway/pie/commit/473f57efcef3b47d8641436015b1a3af7da8b6c4), [`50a6b53c1`](https://github.com/justeattakeaway/pie/commit/50a6b53c1786960cbfadfc8bf69b0cafd81b8251)]:
  - @justeattakeaway/pie-assistive-text@0.2.3
  - @justeattakeaway/pie-icons-webc@0.19.0
  - @justeattakeaway/pie-text-input@0.13.0
  - @justeattakeaway/pie-chip@0.2.1
  - @justeattakeaway/pie-icon-button@0.27.6
  - @justeattakeaway/pie-modal@0.38.8
  - @justeattakeaway/pie-switch@0.27.2
  - @justeattakeaway/pie-cookie-banner@0.17.4

## 0.64.5

### Patch Changes

- Updated dependencies [[`6620d9412`](https://github.com/justeattakeaway/pie/commit/6620d9412391280758a6c100a686e3264040ce72)]:
  - @justeattakeaway/pie-tag@0.8.0

## 0.64.4

### Patch Changes

- [Added] - isOpen, variant, isCompact, heading, headingLevel, hideIcon properties ([#1254](https://github.com/justeattakeaway/pie/pull/1254)) by [@thejfreitas](https://github.com/thejfreitas)

  [Added] - styles, basic interactions and unit tests
  [Changed] - Storybook's playground

- Updated dependencies [[`2b83c01af`](https://github.com/justeattakeaway/pie/commit/2b83c01af902ef86b3716ff01d92554325a28c6a)]:
  - @justeattakeaway/pie-notification@0.3.4

## 0.64.3

### Patch Changes

- Updated dependencies [[`58a23f21e`](https://github.com/justeattakeaway/pie/commit/58a23f21ee5da01d5f47e7d34d83705d144dfde7), [`4f89146dc`](https://github.com/justeattakeaway/pie/commit/4f89146dc83c7eb72cecc0b83be6d718aa395ae1), [`ccb7640d9`](https://github.com/justeattakeaway/pie/commit/ccb7640d9908a4e154780541b8594e1ede1a22fd)]:
  - @justeattakeaway/pie-chip@0.2.0
  - @justeattakeaway/pie-cookie-banner@0.17.3
  - @justeattakeaway/pie-modal@0.38.7
  - @justeattakeaway/pie-icons-webc@0.18.0
  - @justeattakeaway/pie-assistive-text@0.2.2
  - @justeattakeaway/pie-icon-button@0.27.5
  - @justeattakeaway/pie-link@0.15.3
  - @justeattakeaway/pie-switch@0.27.1
  - @justeattakeaway/pie-tag@0.7.1
  - @justeattakeaway/pie-button@0.45.5
  - @justeattakeaway/pie-card@0.17.4
  - @justeattakeaway/pie-divider@0.12.3
  - @justeattakeaway/pie-form-label@0.12.1
  - @justeattakeaway/pie-text-input@0.12.1
  - @justeattakeaway/pie-notification@0.3.3
  - @justeattakeaway/pie-spinner@0.5.4

## 0.64.2

### Patch Changes

- Updated dependencies [[`8ca19c867`](https://github.com/justeattakeaway/pie/commit/8ca19c86777be4530eebd7b3e178608c3e876ed1)]:
  - @justeattakeaway/pie-tag@0.7.0

## 0.64.1

### Patch Changes

- Updated dependencies [[`86791bd11`](https://github.com/justeattakeaway/pie/commit/86791bd11b7b5e53f171b212699831a79ec4e2d2), [`86791bd11`](https://github.com/justeattakeaway/pie/commit/86791bd11b7b5e53f171b212699831a79ec4e2d2)]:
  - @justeattakeaway/pie-switch@0.27.0
  - @justeattakeaway/pie-text-input@0.12.0
  - @justeattakeaway/pie-form-label@0.12.0
  - @justeattakeaway/pie-cookie-banner@0.17.2
  - @justeattakeaway/pie-assistive-text@0.2.1
  - @justeattakeaway/pie-button@0.45.4
  - @justeattakeaway/pie-card@0.17.3
  - @justeattakeaway/pie-chip@0.1.1
  - @justeattakeaway/pie-divider@0.12.2
  - @justeattakeaway/pie-icon-button@0.27.4
  - @justeattakeaway/pie-link@0.15.2
  - @justeattakeaway/pie-modal@0.38.6
  - @justeattakeaway/pie-notification@0.3.2
  - @justeattakeaway/pie-spinner@0.5.3
  - @justeattakeaway/pie-tag@0.6.2
  - @justeattakeaway/pie-icons-webc@0.17.3

## 0.64.0

### Minor Changes

- [Added] - `sanitizeAndRenderHTML` utility for slots in button, link, form-label, tag and assistive-text stories ([#1251](https://github.com/justeattakeaway/pie/pull/1251)) by [@LTurns](https://github.com/LTurns)

- [Added] - basic functionality of the chip component including variants, selected and disabled, loading and dismissible states ([#1248](https://github.com/justeattakeaway/pie/pull/1248)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- [Added] - disabled prop ([#1246](https://github.com/justeattakeaway/pie/pull/1246)) by [@xander-marjoram](https://github.com/xander-marjoram)

- Updated dependencies [[`9a37997dd`](https://github.com/justeattakeaway/pie/commit/9a37997ddbd4855344dba530c413bc0f443d1103), [`1313c73b7`](https://github.com/justeattakeaway/pie/commit/1313c73b7deea16d257b598124ca96b8b07222bf), [`69977c413`](https://github.com/justeattakeaway/pie/commit/69977c413459e3858dc57e572a198c1b59155727), [`e74d057e2`](https://github.com/justeattakeaway/pie/commit/e74d057e26e496b7226b256c08efa4d46344593b), [`86d3655a4`](https://github.com/justeattakeaway/pie/commit/86d3655a44fbb1e66c6bd1f841801daa600e21b0)]:
  - @justeattakeaway/pie-chip@0.1.0
  - @justeattakeaway/pie-assistive-text@0.2.0
  - @justeattakeaway/pie-text-input@0.11.0

## 0.63.0

### Minor Changes

- [Added] - Leading and Trailing content slots to pie-text-input component ([#1255](https://github.com/justeattakeaway/pie/pull/1255)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`e3da38b60`](https://github.com/justeattakeaway/pie/commit/e3da38b60c5074da5422115ad16116a7413227f1), [`721e7550e`](https://github.com/justeattakeaway/pie/commit/721e7550e399332e675f23afb259e725dc7d63be), [`1df0fcf11`](https://github.com/justeattakeaway/pie/commit/1df0fcf1102e9bbb43b3428c964058b2b6059447)]:
  - @justeattakeaway/pie-modal@0.38.5
  - @justeattakeaway/pie-icon-button@0.27.3
  - @justeattakeaway/pie-button@0.45.3
  - @justeattakeaway/pie-link@0.15.1
  - @justeattakeaway/pie-tag@0.6.1
  - @justeattakeaway/pie-text-input@0.10.0
  - @justeattakeaway/pie-cookie-banner@0.17.1

## 0.62.0

### Minor Changes

- [Changed] - Emulate disabled styles via an "isDimmed" prop instead of css vars (lowers the tag opacity) ([#1228](https://github.com/justeattakeaway/pie/pull/1228)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- Updated dependencies [[`8854570fa`](https://github.com/justeattakeaway/pie/commit/8854570fa1e19acc6b2303e922339337e3238a3a), [`865ed00d5`](https://github.com/justeattakeaway/pie/commit/865ed00d555a2ba4dacfb5b70f1d601a92ec9843)]:
  - @justeattakeaway/pie-tag@0.6.0
  - @justeattakeaway/pie-assistive-text@0.1.0

## 0.61.2

### Patch Changes

- Updated dependencies [[`30b5ef87c`](https://github.com/justeattakeaway/pie/commit/30b5ef87c81c5943e65fb3d86579fb26fcb1f7d2), [`839e19e4d`](https://github.com/justeattakeaway/pie/commit/839e19e4d926a6386aae988b6e9231c03296de5a)]:
  - @justeattakeaway/pie-cookie-banner@0.17.0
  - @justeattakeaway/pie-modal@0.38.4

## 0.61.1

### Patch Changes

- Updated dependencies [[`68828edd7`](https://github.com/justeattakeaway/pie/commit/68828edd730a001acf599a0b6717f43e56d58a18), [`04891f5a0`](https://github.com/justeattakeaway/pie/commit/04891f5a0bd9d880b731db3bf15d87600e2b59d2)]:
  - @justeattakeaway/pie-tag@0.5.0

## 0.61.0

### Minor Changes

- [Added] - defaultValue prop to fallback to if the input is reset ([#1218](https://github.com/justeattakeaway/pie/pull/1218)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`5e250539f`](https://github.com/justeattakeaway/pie/commit/5e250539fe9045f0f8293236874d56eb5ecb6e7e), [`38698ed45`](https://github.com/justeattakeaway/pie/commit/38698ed45a82f42803a6eb857bff4a268eb5c48e), [`38698ed45`](https://github.com/justeattakeaway/pie/commit/38698ed45a82f42803a6eb857bff4a268eb5c48e), [`b82f82797`](https://github.com/justeattakeaway/pie/commit/b82f8279745d952c8c73531d812ea6099356b627)]:
  - @justeattakeaway/pie-css@0.10.0
  - @justeattakeaway/pie-text-input@0.9.0

## 0.60.0

### Minor Changes

- [Added] - pattern, minlength and maxlength attributes to pie-text-input component ([#1209](https://github.com/justeattakeaway/pie/pull/1209)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - inputmode, readonly, placeholder, autocomplete and autoFocus properties to pie-text-input component ([#1213](https://github.com/justeattakeaway/pie/pull/1213)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`7aab10f23`](https://github.com/justeattakeaway/pie/commit/7aab10f23f436f95f1c9cc17857edbeaaa200317), [`b5e35eb58`](https://github.com/justeattakeaway/pie/commit/b5e35eb58e8c6517530cc27c870ee69bc3f424b0)]:
  - @justeattakeaway/pie-text-input@0.8.0

## 0.59.3

### Patch Changes

- Updated dependencies [[`2c70ae48d`](https://github.com/justeattakeaway/pie/commit/2c70ae48d97d9bfce3f704a1912c4343dfebe004), [`782c49d84`](https://github.com/justeattakeaway/pie/commit/782c49d847adde2bcc387ad7c040ebb1ad5fc625)]:
  - @justeattakeaway/pie-cookie-banner@0.16.1
  - @justeattakeaway/pie-modal@0.38.3
  - @justeattakeaway/pie-switch@0.26.0

## 0.59.2

### Patch Changes

- Updated dependencies [[`365681462`](https://github.com/justeattakeaway/pie/commit/3656814623c74dbe49a25c894292d4621697ec7c), [`254295b17`](https://github.com/justeattakeaway/pie/commit/254295b1745f2a3c8b05c15a5a6795385b0003be), [`bc6aaae52`](https://github.com/justeattakeaway/pie/commit/bc6aaae5211328192879737134fac5c0bc3c22c2), [`e320cb1e1`](https://github.com/justeattakeaway/pie/commit/e320cb1e12cc10e07863090ea2d22be7017dd365)]:
  - @justeattakeaway/pie-card@0.17.2
  - @justeattakeaway/pie-form-label@0.11.0
  - @justeattakeaway/pie-icon-button@0.27.2
  - @justeattakeaway/pie-spinner@0.5.2
  - @justeattakeaway/pie-css@0.9.1
  - @justeattakeaway/pie-switch@0.25.0
  - @justeattakeaway/pie-text-input@0.7.0
  - @justeattakeaway/pie-link@0.15.0
  - @justeattakeaway/pie-cookie-banner@0.16.0
  - @justeattakeaway/pie-modal@0.38.2
  - @justeattakeaway/pie-button@0.45.2

## 0.59.1

### Patch Changes

- Updated dependencies [[`378bcea7d`](https://github.com/justeattakeaway/pie/commit/378bcea7d009d864d2c7983183cdcb4000eb3e23), [`378bcea7d`](https://github.com/justeattakeaway/pie/commit/378bcea7d009d864d2c7983183cdcb4000eb3e23), [`515438272`](https://github.com/justeattakeaway/pie/commit/5154382729aee39ce38fe98a8b65791ba2f79187)]:
  - @justeattakeaway/pie-button@0.45.1
  - @justeattakeaway/pie-switch@0.24.1
  - @justeattakeaway/pie-cookie-banner@0.15.1
  - @justeattakeaway/pie-notification@0.3.1
  - @justeattakeaway/pie-icon-button@0.27.1
  - @justeattakeaway/pie-form-label@0.10.1
  - @justeattakeaway/pie-divider@0.12.1
  - @justeattakeaway/pie-spinner@0.5.1
  - @justeattakeaway/pie-text-input@0.6.1
  - @justeattakeaway/pie-modal@0.38.1
  - @justeattakeaway/pie-card@0.17.1
  - @justeattakeaway/pie-link@0.14.1
  - @justeattakeaway/pie-tag@0.4.1
  - @justeattakeaway/pie-icons-webc@0.17.2

## 0.59.0

### Minor Changes

- [Added] - name property to `pie-text-input` component ([#1170](https://github.com/justeattakeaway/pie/pull/1170)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`bcc1a60a4`](https://github.com/justeattakeaway/pie/commit/bcc1a60a4d15eeb944ebdbcb387574ae11227372), [`918593afd`](https://github.com/justeattakeaway/pie/commit/918593afd939e8c911542235a5d861680ceba2d0), [`bcc1a60a4`](https://github.com/justeattakeaway/pie/commit/bcc1a60a4d15eeb944ebdbcb387574ae11227372), [`24be8ac1a`](https://github.com/justeattakeaway/pie/commit/24be8ac1a5b5113b94c1971b9a59713fbaf86be5)]:
  - @justeattakeaway/pie-text-input@0.6.0
  - @justeattakeaway/pie-switch@0.24.0
  - @justeattakeaway/pie-cookie-banner@0.15.0
  - @justeattakeaway/pie-notification@0.3.0
  - @justeattakeaway/pie-icon-button@0.27.0
  - @justeattakeaway/pie-form-label@0.10.0
  - @justeattakeaway/pie-divider@0.12.0
  - @justeattakeaway/pie-spinner@0.5.0
  - @justeattakeaway/pie-button@0.45.0
  - @justeattakeaway/pie-modal@0.38.0
  - @justeattakeaway/pie-card@0.17.0
  - @justeattakeaway/pie-link@0.14.0
  - @justeattakeaway/pie-tag@0.4.0
  - @justeattakeaway/pie-icons-webc@0.17.1

## 0.58.0

### Minor Changes

- [Added] - value prop to pie-text-input stories ([#1165](https://github.com/justeattakeaway/pie/pull/1165)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`4bd3f9cd8`](https://github.com/justeattakeaway/pie/commit/4bd3f9cd8511ea7acd5de7196e7de4919a85bf17)]:
  - @justeattakeaway/pie-text-input@0.5.0

## 0.57.0

### Minor Changes

- [Added] - A form integration story for pie input to start testing form data and submission ([#1154](https://github.com/justeattakeaway/pie/pull/1154)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`847c71160`](https://github.com/justeattakeaway/pie/commit/847c71160c38d8618a8dfd59891a4209f52bb015)]:
  - @justeattakeaway/pie-text-input@0.4.0

## 0.56.2

### Patch Changes

- Updated dependencies [[`320ee9d4b`](https://github.com/justeattakeaway/pie/commit/320ee9d4b53df60d2e69256c5a64c7abfbfbae16), [`4c65a8176`](https://github.com/justeattakeaway/pie/commit/4c65a8176273f3883dc2be2d0c8a33aef56f8993), [`4c65a8176`](https://github.com/justeattakeaway/pie/commit/4c65a8176273f3883dc2be2d0c8a33aef56f8993)]:
  - @justeattakeaway/pie-switch@0.23.0
  - @justeattakeaway/pie-cookie-banner@0.14.0
  - @justeattakeaway/pie-notification@0.2.0
  - @justeattakeaway/pie-icon-button@0.26.0
  - @justeattakeaway/pie-form-label@0.9.0
  - @justeattakeaway/pie-divider@0.11.0
  - @justeattakeaway/pie-spinner@0.4.0
  - @justeattakeaway/pie-button@0.44.0
  - @justeattakeaway/pie-text-input@0.3.0
  - @justeattakeaway/pie-modal@0.37.0
  - @justeattakeaway/pie-icons-webc@0.17.0
  - @justeattakeaway/pie-card@0.16.0
  - @justeattakeaway/pie-link@0.13.0
  - @justeattakeaway/pie-tag@0.3.0

## 0.56.1

### Patch Changes

- Updated dependencies [[`687bdd904`](https://github.com/justeattakeaway/pie/commit/687bdd90475fef58a492c980a7f7d9261ee94eb9), [`0bd834d59`](https://github.com/justeattakeaway/pie/commit/0bd834d5952a1c3833793d0b228162dc83cedcea), [`0bd834d59`](https://github.com/justeattakeaway/pie/commit/0bd834d5952a1c3833793d0b228162dc83cedcea)]:
  - @justeattakeaway/pie-button@0.43.0
  - @justeattakeaway/pie-tag@0.2.0
  - @justeattakeaway/pie-card@0.15.2
  - @justeattakeaway/pie-cookie-banner@0.13.4
  - @justeattakeaway/pie-divider@0.10.2
  - @justeattakeaway/pie-form-label@0.8.5
  - @justeattakeaway/pie-icon-button@0.25.2
  - @justeattakeaway/pie-text-input@0.2.1
  - @justeattakeaway/pie-link@0.12.2
  - @justeattakeaway/pie-modal@0.36.2
  - @justeattakeaway/pie-notification@0.1.5
  - @justeattakeaway/pie-spinner@0.3.3
  - @justeattakeaway/pie-switch@0.22.2
  - @justeattakeaway/pie-icons-webc@0.16.2

## 0.56.0

### Minor Changes

- [Added] - Render an input inside of pie-text-input with a type property that defaults to text ([#1138](https://github.com/justeattakeaway/pie/pull/1138)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`68df521fd`](https://github.com/justeattakeaway/pie/commit/68df521fdd765bfdba5428f9973be79bf8fb4b20), [`03cd71ffa`](https://github.com/justeattakeaway/pie/commit/03cd71ffa072f6cfe3f1114e20ec2990a728daba)]:
  - @justeattakeaway/pie-text-input@0.2.0
  - @justeattakeaway/pie-button@0.42.1
  - @justeattakeaway/pie-card@0.15.1
  - @justeattakeaway/pie-cookie-banner@0.13.3
  - @justeattakeaway/pie-divider@0.10.1
  - @justeattakeaway/pie-form-label@0.8.4
  - @justeattakeaway/pie-icon-button@0.25.1
  - @justeattakeaway/pie-link@0.12.1
  - @justeattakeaway/pie-modal@0.36.1
  - @justeattakeaway/pie-notification@0.1.4
  - @justeattakeaway/pie-spinner@0.3.2
  - @justeattakeaway/pie-switch@0.22.1
  - @justeattakeaway/pie-tag@0.1.1
  - @justeattakeaway/pie-icons-webc@0.16.1

## 0.55.0

### Minor Changes

- [Added] - Initial generated storybook boilerplate for pie-text-input ([#1135](https://github.com/justeattakeaway/pie/pull/1135)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`e27452b22`](https://github.com/justeattakeaway/pie/commit/e27452b228e2a09ded5a2bd88a6d3c567a94f03e), [`270b4679f`](https://github.com/justeattakeaway/pie/commit/270b4679f2ec553fad25baf16b775b6740e1150c), [`e27452b22`](https://github.com/justeattakeaway/pie/commit/e27452b228e2a09ded5a2bd88a6d3c567a94f03e), [`e27452b22`](https://github.com/justeattakeaway/pie/commit/e27452b228e2a09ded5a2bd88a6d3c567a94f03e), [`99160e0c3`](https://github.com/justeattakeaway/pie/commit/99160e0c3fa6d4ef566fefdbea7850e469e502b9), [`5541a6b1d`](https://github.com/justeattakeaway/pie/commit/5541a6b1d6f7fb9dff75e16c28087bd853564426)]:
  - @justeattakeaway/pie-icon-button@0.25.0
  - @justeattakeaway/pie-icons-webc@0.16.0
  - @justeattakeaway/pie-button@0.42.0
  - @justeattakeaway/pie-divider@0.10.0
  - @justeattakeaway/pie-switch@0.22.0
  - @justeattakeaway/pie-modal@0.36.0
  - @justeattakeaway/pie-card@0.15.0
  - @justeattakeaway/pie-link@0.12.0
  - @justeattakeaway/pie-cookie-banner@0.13.2

## 0.54.1

### Patch Changes

- [Changed] - Rename `isDisabled` pie-switch prop to `disabled` to align with native attribute ([#1115](https://github.com/justeattakeaway/pie/pull/1115)) by [@xander-marjoram](https://github.com/xander-marjoram)

- Updated dependencies [[`fb13fd337`](https://github.com/justeattakeaway/pie/commit/fb13fd337127f9f9220c3ff273caa34fd2845aee), [`99a9bf153`](https://github.com/justeattakeaway/pie/commit/99a9bf153ad142a0584bb915cec22b16279bc923)]:
  - @justeattakeaway/pie-switch@0.21.0
  - @justeattakeaway/pie-cookie-banner@0.13.1
  - @justeattakeaway/pie-button@0.41.1
  - @justeattakeaway/pie-modal@0.35.6

## 0.54.0

### Minor Changes

- [Added] - New form integration story for pie-switch ([#1103](https://github.com/justeattakeaway/pie/pull/1103)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`cbbce8eef`](https://github.com/justeattakeaway/pie/commit/cbbce8eef2fcc2123bed4538c2ab865f2521660c), [`cbbce8eef`](https://github.com/justeattakeaway/pie/commit/cbbce8eef2fcc2123bed4538c2ab865f2521660c)]:
  - @justeattakeaway/pie-cookie-banner@0.13.0
  - @justeattakeaway/pie-switch@0.20.0

## 0.53.0

### Minor Changes

- [Added] - pie-tag stories ([#1098](https://github.com/justeattakeaway/pie/pull/1098)) by [@dandel10n](https://github.com/dandel10n)

### Patch Changes

- Updated dependencies [[`1b2618519`](https://github.com/justeattakeaway/pie/commit/1b2618519ab8d1ff9ab477ad6e6f05a605b61410)]:
  - @justeattakeaway/pie-tag@0.1.0

## 0.52.5

### Patch Changes

- Updated dependencies [[`f511e18dd`](https://github.com/justeattakeaway/pie/commit/f511e18dd08bc2fee50354bc4c4e4082a60a17f6)]:
  - @justeattakeaway/pie-cookie-banner@0.12.0

## 0.52.4

### Patch Changes

- [Added] - Storybook action for `pie-switch` `change` event. ([#1084](https://github.com/justeattakeaway/pie/pull/1084)) by [@xander-marjoram](https://github.com/xander-marjoram)

  [Changed] - Update `/components/switch/code` documentation page.

- Updated dependencies [[`6af87a9e1`](https://github.com/justeattakeaway/pie/commit/6af87a9e1da042c3a581133b32b81cfe4abcb3ce)]:
  - @justeattakeaway/pie-switch@0.19.0
  - @justeattakeaway/pie-cookie-banner@0.11.13

## 0.52.3

### Patch Changes

- Updated dependencies [[`39158323c`](https://github.com/justeattakeaway/pie/commit/39158323c83ae7fe087b67781df6575b9c570c8c)]:
  - @justeattakeaway/pie-icons-webc@0.15.0
  - @justeattakeaway/pie-icon-button@0.24.3
  - @justeattakeaway/pie-modal@0.35.5
  - @justeattakeaway/pie-switch@0.18.4
  - @justeattakeaway/pie-cookie-banner@0.11.12

## 0.52.2

### Patch Changes

- Updated dependencies [[`eeab3c0d6`](https://github.com/justeattakeaway/pie/commit/eeab3c0d6db1204f8c42620f9bd3167252609f5c), [`e0516f18d`](https://github.com/justeattakeaway/pie/commit/e0516f18d6637c12a3efb5d692d3ca54e86f1a29)]:
  - @justeattakeaway/pie-modal@0.35.4
  - @justeattakeaway/pie-icons-webc@0.14.0
  - @justeattakeaway/pie-cookie-banner@0.11.11
  - @justeattakeaway/pie-icon-button@0.24.2
  - @justeattakeaway/pie-switch@0.18.3

## 0.52.1

### Patch Changes

- [Changed] - updated the modal story padding to match design example ([#1058](https://github.com/justeattakeaway/pie/pull/1058)) by [@raoufswe](https://github.com/raoufswe)

- Updated dependencies [[`f9382cb6d`](https://github.com/justeattakeaway/pie/commit/f9382cb6d6503ed045d2d44c6624020a3a631d0d)]:
  - @justeattakeaway/pie-icons-webc@0.13.0
  - @justeattakeaway/pie-icon-button@0.24.1
  - @justeattakeaway/pie-modal@0.35.3
  - @justeattakeaway/pie-switch@0.18.2
  - @justeattakeaway/pie-cookie-banner@0.11.10

## 0.52.0

### Minor Changes

- [Changed] - Removed fozzie scss in favour of pie-css mixins ([#1054](https://github.com/justeattakeaway/pie/pull/1054)) by [@ashleynolan](https://github.com/ashleynolan)

### Patch Changes

- Updated dependencies [[`232990b65`](https://github.com/justeattakeaway/pie/commit/232990b650adb96af8a9dea8d66acc31c47bd5d8)]:
  - @justeattakeaway/pie-button@0.41.0
  - @justeattakeaway/pie-cookie-banner@0.11.9
  - @justeattakeaway/pie-modal@0.35.2

## 0.51.1

### Patch Changes

- Updated dependencies [[`15c218bfd`](https://github.com/justeattakeaway/pie/commit/15c218bfd1df4a11de2a9e29d914c1642fb7b7e3)]:
  - @justeattakeaway/pie-button@0.40.2
  - @justeattakeaway/pie-cookie-banner@0.11.8
  - @justeattakeaway/pie-modal@0.35.1

## 0.51.0

### Minor Changes

- [Fixed] - divider stories aren't visible ([#1051](https://github.com/justeattakeaway/pie/pull/1051)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- Updated dependencies [[`0d7ebcd20`](https://github.com/justeattakeaway/pie/commit/0d7ebcd2084ccd716d9d09772a1a78abe069c11e), [`2c9f04e1e`](https://github.com/justeattakeaway/pie/commit/2c9f04e1e36cfa4c41716ef9eb4f54905b46072c), [`ee8720cfd`](https://github.com/justeattakeaway/pie/commit/ee8720cfd477fcee139c8fcdf2cbe177a7efdd24)]:
  - @justeattakeaway/pie-icon-button@0.24.0
  - @justeattakeaway/pie-css@0.9.0
  - @justeattakeaway/pie-modal@0.35.0
  - @justeattakeaway/pie-cookie-banner@0.11.7

## 0.50.0

### Minor Changes

- [Changed] - Move lit dependency from storybook to webc-core ([#1037](https://github.com/justeattakeaway/pie/pull/1037)) by [@xander-marjoram](https://github.com/xander-marjoram)

- [Changed] - the icon size of the xsmall icon-button should be 20px ([#1042](https://github.com/justeattakeaway/pie/pull/1042)) by [@raoufswe](https://github.com/raoufswe)

  [Changed] - rely on the padding prop to apply padding for the card stories

### Patch Changes

- Updated dependencies [[`9a3a1db82`](https://github.com/justeattakeaway/pie/commit/9a3a1db82ffd69e9583721b703cd85ac1d34e1f3), [`905e78762`](https://github.com/justeattakeaway/pie/commit/905e78762512739c7b103f4ac5e876062ae2ab7f)]:
  - @justeattakeaway/pie-icons-webc@0.12.0
  - @justeattakeaway/pie-icon-button@0.23.0
  - @justeattakeaway/pie-modal@0.34.1
  - @justeattakeaway/pie-switch@0.18.1
  - @justeattakeaway/pie-button@0.40.1
  - @justeattakeaway/pie-card@0.14.3
  - @justeattakeaway/pie-cookie-banner@0.11.6
  - @justeattakeaway/pie-divider@0.9.3
  - @justeattakeaway/pie-form-label@0.8.3
  - @justeattakeaway/pie-link@0.11.3
  - @justeattakeaway/pie-notification@0.1.3
  - @justeattakeaway/pie-spinner@0.3.1

## 0.49.0

### Minor Changes

- [Fixed] - icons in pie link stories aren't shown if the story url is directly visited ([#1036](https://github.com/justeattakeaway/pie/pull/1036)) by [@siggerzz](https://github.com/siggerzz)

- [Changed] - spinner sizes should be fully spelt out such as large not l ([#1036](https://github.com/justeattakeaway/pie/pull/1036)) by [@siggerzz](https://github.com/siggerzz)

- [Fixed] - add webc-core as a dep in the switch component ([#1036](https://github.com/justeattakeaway/pie/pull/1036)) by [@siggerzz](https://github.com/siggerzz)

### Patch Changes

- Updated dependencies [[`10cf54269`](https://github.com/justeattakeaway/pie/commit/10cf542691f18bc4a93e84e2045985e14efc6330), [`10cf54269`](https://github.com/justeattakeaway/pie/commit/10cf542691f18bc4a93e84e2045985e14efc6330)]:
  - @justeattakeaway/pie-icon-button@0.22.0
  - @justeattakeaway/pie-spinner@0.3.0
  - @justeattakeaway/pie-button@0.40.0
  - @justeattakeaway/pie-modal@0.34.0
  - @justeattakeaway/pie-switch@0.18.0
  - @justeattakeaway/pie-cookie-banner@0.11.5

## 0.48.0

### Minor Changes

- [Changed] - `hoistingLimits` config to prevent issues with conflicting dependency versions ([#1027](https://github.com/justeattakeaway/pie/pull/1027)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-button@0.39.1
  - @justeattakeaway/pie-card@0.14.2
  - @justeattakeaway/pie-cookie-banner@0.11.4
  - @justeattakeaway/pie-divider@0.9.2
  - @justeattakeaway/pie-form-label@0.8.2
  - @justeattakeaway/pie-icon-button@0.21.3
  - @justeattakeaway/pie-link@0.11.2
  - @justeattakeaway/pie-modal@0.33.1
  - @justeattakeaway/pie-notification@0.1.2
  - @justeattakeaway/pie-spinner@0.2.2

## 0.48.0-next.0

### Minor Changes

- [Changed] - `hoistingLimits` config to prevent issues with conflicting dependency versions ([#1025](https://github.com/justeattakeaway/pie/pull/1025)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-button@0.39.1-next.0
  - @justeattakeaway/pie-card@0.14.2-next.0
  - @justeattakeaway/pie-cookie-banner@0.11.4-next.0
  - @justeattakeaway/pie-divider@0.9.2-next.0
  - @justeattakeaway/pie-form-label@0.8.2-next.0
  - @justeattakeaway/pie-icon-button@0.21.3-next.0
  - @justeattakeaway/pie-link@0.11.2-next.0
  - @justeattakeaway/pie-modal@0.33.1-next.0
  - @justeattakeaway/pie-notification@0.1.2-next.0
  - @justeattakeaway/pie-spinner@0.2.2-next.0

## 0.47.3

### Patch Changes

- Updated dependencies [[`22336ec6f`](https://github.com/justeattakeaway/pie/commit/22336ec6fe042a64a6631a2350d0c95aeac20014), [`ef3b65dea`](https://github.com/justeattakeaway/pie/commit/ef3b65dea7d9f6e39b0dfbc5788144c2e58c086b)]:
  - @justeattakeaway/pie-modal@0.33.0
  - @justeattakeaway/pie-cookie-banner@0.11.3

## 0.47.2

### Patch Changes

- [Changed] - Move body-scroll-lock from modal's peerDependencies to dependencies ([#998](https://github.com/justeattakeaway/pie/pull/998)) by [@xander-marjoram](https://github.com/xander-marjoram)

- Updated dependencies [[`49f7365a9`](https://github.com/justeattakeaway/pie/commit/49f7365a9252eed71d7e2a36f3a48b0452a483f7), [`29fb689d2`](https://github.com/justeattakeaway/pie/commit/29fb689d2ad3c4be035553cdd61c15edb3f603fc)]:
  - @justeattakeaway/pie-button@0.39.0
  - @justeattakeaway/pie-modal@0.32.3
  - @justeattakeaway/pie-cookie-banner@0.11.2

## 0.47.1

### Patch Changes

- Updated dependencies [[`d65cb79aa`](https://github.com/justeattakeaway/pie/commit/d65cb79aaf308309b39d5b25a65962e35a2ed3f5), [`212f4db03`](https://github.com/justeattakeaway/pie/commit/212f4db030c68b7d32c622c54fe3e037dbfae679)]:
  - @justeattakeaway/pie-switch@0.17.2
  - @justeattakeaway/pie-button@0.38.0
  - @justeattakeaway/pie-css@0.8.0
  - @justeattakeaway/pie-cookie-banner@0.11.1
  - @justeattakeaway/pie-modal@0.32.2

## 0.47.0

### Minor Changes

- [Changed] - Use unsafeHTML instead of unsafeStatic for rendering slotted content from controls ([#985](https://github.com/justeattakeaway/pie/pull/985)) by [@xander-marjoram](https://github.com/xander-marjoram)

### Patch Changes

- Updated dependencies [[`98efe93b2`](https://github.com/justeattakeaway/pie/commit/98efe93b2af205024e79cde4689514f09fdcf06e), [`bad610889`](https://github.com/justeattakeaway/pie/commit/bad610889be57c2115b8e3abe8504679df44b275)]:
  - @justeattakeaway/pie-cookie-banner@0.11.0
  - @justeattakeaway/pie-button@0.37.1
  - @justeattakeaway/pie-icon-button@0.21.2
  - @justeattakeaway/pie-modal@0.32.1

## 0.46.0

### Minor Changes

- [Added] - Documentation page for button variants with code snippets ([#982](https://github.com/justeattakeaway/pie/pull/982)) by [@LTurns](https://github.com/LTurns)

### Patch Changes

- [Changed] - Use latest pie-design-tokens ([#979](https://github.com/justeattakeaway/pie/pull/979)) by [@xander-marjoram](https://github.com/xander-marjoram)

- Updated dependencies [[`8bf261090`](https://github.com/justeattakeaway/pie/commit/8bf2610903a3ac05c51e9c1d2444d09f64feeeba), [`65f4525cd`](https://github.com/justeattakeaway/pie/commit/65f4525cd5eec7d301312c636e662e97099b4835), [`fbe8a5822`](https://github.com/justeattakeaway/pie/commit/fbe8a58222f62cfda191014f83169d8e44007034)]:
  - @justeattakeaway/pie-button@0.37.0
  - @justeattakeaway/pie-cookie-banner@0.10.2
  - @justeattakeaway/pie-modal@0.32.0

## 0.45.1

### Patch Changes

- Updated dependencies [[`182cf287e`](https://github.com/justeattakeaway/pie/commit/182cf287e8c4b2a2579676171cc7ab5fda3ad2cf)]:
  - @justeattakeaway/pie-cookie-banner@0.10.1

## 0.45.0

### Minor Changes

- [Changed] - Update component imports in stories ([#949](https://github.com/justeattakeaway/pie/pull/949)) by [@xander-marjoram](https://github.com/xander-marjoram)

### Patch Changes

- Updated dependencies [[`c75405299`](https://github.com/justeattakeaway/pie/commit/c75405299b867d5a0214584b5172e4598a56ba4d), [`9f62a9309`](https://github.com/justeattakeaway/pie/commit/9f62a9309ec862e2876158debcfd6b26353fc735), [`c75405299`](https://github.com/justeattakeaway/pie/commit/c75405299b867d5a0214584b5172e4598a56ba4d), [`c75405299`](https://github.com/justeattakeaway/pie/commit/c75405299b867d5a0214584b5172e4598a56ba4d), [`c317e2bda`](https://github.com/justeattakeaway/pie/commit/c317e2bda1cf823fd32e18496b9c15cfce9a323b)]:
  - @justeattakeaway/pie-cookie-banner@0.10.0
  - @justeattakeaway/pie-modal@0.31.0
  - @justeattakeaway/pie-notification@0.1.1
  - @justeattakeaway/pie-icon-button@0.21.1
  - @justeattakeaway/pie-form-label@0.8.1
  - @justeattakeaway/pie-divider@0.9.1
  - @justeattakeaway/pie-spinner@0.2.1
  - @justeattakeaway/pie-button@0.36.1
  - @justeattakeaway/pie-switch@0.17.1
  - @justeattakeaway/pie-card@0.14.1
  - @justeattakeaway/pie-link@0.11.1

## 0.44.0

### Minor Changes

- [Added] - Spinner component ([#948](https://github.com/justeattakeaway/pie/pull/948)) by [@raoufswe](https://github.com/raoufswe)

- [Added] - `isLoading` prop to `pie-icon-button` ([#953](https://github.com/justeattakeaway/pie/pull/953)) by [@raoufswe](https://github.com/raoufswe)

  [Added] - `visually-hidden` mixin to `pie-css` and use it in components when needed
  [Added] - `button-interactive-states` mixin to use in `pie-icon-button` and `pie-button`

### Patch Changes

- Updated dependencies [[`b7bcd63d1`](https://github.com/justeattakeaway/pie/commit/b7bcd63d1d035f89a8b4db8ea5977b9420d6f9d5), [`8353fbbe7`](https://github.com/justeattakeaway/pie/commit/8353fbbe74eb4b7a322bdb9c7640b0eab6fb6cc1), [`72b21e8ad`](https://github.com/justeattakeaway/pie/commit/72b21e8ad03439655653edab01acbb1a78a94ecf), [`402bccab0`](https://github.com/justeattakeaway/pie/commit/402bccab087c4810264f9080b471f298127f16af)]:
  - @justeattakeaway/pie-spinner@0.2.0
  - @justeattakeaway/pie-button@0.36.0
  - @justeattakeaway/pie-icon-button@0.21.0
  - @justeattakeaway/pie-switch@0.17.0
  - @justeattakeaway/pie-css@0.7.0

## 0.43.0

### Minor Changes

- [Added] - `inverse` and `ghost-inverse` variants ([#941](https://github.com/justeattakeaway/pie/pull/941)) by [@raoufswe](https://github.com/raoufswe)

  [Fixed] - Icon sizes aren't correct

  [Fixed] - The `outline` variant border is missing

  [Fixed] - The inner ring of focus styles is missing

  [Fixed] - The background of `outline`, `ghost` and `ghost-secondary` variants should be transparent

  [Fixed] - The background of `outline`, `ghost` and `ghost-secondary` variants should be transparent

  [Fixed] - TH disabled state should use the `not-allowed` cursor

- [Changed] - Update monorepo and storybook to use renamed component(s) ([#944](https://github.com/justeattakeaway/pie/pull/944)) by [@xander-marjoram](https://github.com/xander-marjoram)

### Patch Changes

- Updated dependencies [[`b32cc36ff`](https://github.com/justeattakeaway/pie/commit/b32cc36ff7e52f54f4831e6c18ac7ff7b70fa753), [`db29b8cc5`](https://github.com/justeattakeaway/pie/commit/db29b8cc5c7eda6a4d66823d3c65dec61b6a550e), [`66995e468`](https://github.com/justeattakeaway/pie/commit/66995e4687ba826d8236b96e476caecc69e3b0bc)]:
  - @justeattakeaway/pie-icon-button@0.20.0
  - @justeattakeaway/pie-notification@0.1.0
  - @justeattakeaway/pie-form-label@0.8.0
  - @justeattakeaway/pie-spinner@0.1.0
  - @justeattakeaway/pie-card@0.14.0

## 0.42.0

### Minor Changes

- [Fixed] - `default` and `inverse` variants to use `elevation-card` and `elevation-dark-card` tokens ([#907](https://github.com/justeattakeaway/pie/pull/907)) by [@kevinrodrigues](https://github.com/kevinrodrigues)

  [Changed] - Refactored `interactionType` to `tag` as the component can only be interactive

  [Fixed] - Disabled state to apply the disabled colour token and reduce opacity on images

  [Fixed] - Disabled state should use the disabled cursor

  [Fixed] - Variants should apply their color token by default

### Patch Changes

- Updated dependencies [[`57608572e`](https://github.com/justeattakeaway/pie/commit/57608572ec6273b29d0d4e44fb7e5edec5d5d19d), [`18ec64fb6`](https://github.com/justeattakeaway/pie/commit/18ec64fb6b97498c45ecc96516de94fb5544efdd)]:
  - @justeattakeaway/pie-card-container@0.13.0
  - @justeattakeaway/pie-switch@0.16.0

## 0.41.7

### Patch Changes

- [Changed] - `hasPrimaryActionsOnly` prop description to be less tied to the copy ([#929](https://github.com/justeattakeaway/pie/pull/929)) by [@xander-marjoram](https://github.com/xander-marjoram)

  [Removed] - explicit dependencies on the storybook actions and docs addons because these come through the essentials package

- Updated dependencies [[`a6cdd74d0`](https://github.com/justeattakeaway/pie/commit/a6cdd74d0626f2dd8f232a9f6871eb107b39c44b), [`76a6ce68f`](https://github.com/justeattakeaway/pie/commit/76a6ce68f782c42cf86db0ca08a194d9987bf70b)]:
  - @justeattakeaway/pie-cookie-banner@0.9.0
  - @justeattakeaway/pie-card-container@0.12.0
  - @justeattakeaway/pie-toggle-switch@0.15.0
  - @justeattakeaway/pie-icon-button@0.19.0
  - @justeattakeaway/pie-form-label@0.7.0
  - @justeattakeaway/pie-divider@0.9.0
  - @justeattakeaway/pie-button@0.35.0
  - @justeattakeaway/pie-modal@0.30.0
  - @justeattakeaway/pie-link@0.11.0

## 0.41.6

### Patch Changes

- [Added] - `hasPrimaryActionsOnly` prop to cookie-banner ([#927](https://github.com/justeattakeaway/pie/pull/927)) by [@xander-marjoram](https://github.com/xander-marjoram)

- Updated dependencies [[`04457fd15`](https://github.com/justeattakeaway/pie/commit/04457fd15c2d5084b19d4658b3e1492d3e66db4a), [`267124747`](https://github.com/justeattakeaway/pie/commit/2671247474cb0e7b8f9c1380bc66a50244b747ad), [`b5861caa2`](https://github.com/justeattakeaway/pie/commit/b5861caa2c4d8bd7426236561eda8ac17545aa90), [`ea1f69863`](https://github.com/justeattakeaway/pie/commit/ea1f698636ae421c62ff95a74728462dc93648ba)]:
  - @justeattakeaway/pie-cookie-banner@0.8.0
  - @justeattakeaway/pie-modal@0.29.0
  - @justeattakeaway/pie-form-label@0.6.0

## 0.41.5

### Patch Changes

- Updated dependencies [[`5fcffa270`](https://github.com/justeattakeaway/pie/commit/5fcffa27063c1d38564415ccfa7820b2c06d5224)]:
  - @justeattakeaway/pie-button@0.34.0

## 0.41.4

### Patch Changes

- Updated dependencies [[`f669248e1`](https://github.com/justeattakeaway/pie/commit/f669248e13761ebd68184af7f09fa42d2e84fcda)]:
  - @justeattakeaway/pie-icons-webc@0.11.1

## 0.41.3

### Patch Changes

- Updated dependencies [[`4cab049d1`](https://github.com/justeattakeaway/pie/commit/4cab049d1e78196bcd4411efba8d82d86f7a4f06), [`4cab049d1`](https://github.com/justeattakeaway/pie/commit/4cab049d1e78196bcd4411efba8d82d86f7a4f06)]:
  - @justeattakeaway/pie-icons-webc@0.11.0
  - @justeattakeaway/pie-card-container@0.11.0
  - @justeattakeaway/pie-cookie-banner@0.7.0
  - @justeattakeaway/pie-toggle-switch@0.14.0
  - @justeattakeaway/pie-icon-button@0.18.0
  - @justeattakeaway/pie-form-label@0.5.0
  - @justeattakeaway/pie-divider@0.8.0
  - @justeattakeaway/pie-button@0.33.0
  - @justeattakeaway/pie-modal@0.28.0
  - @justeattakeaway/pie-link@0.10.0

## 0.41.2

### Patch Changes

- [Updated] - The `dompurify` dependency from `3.0.5` to `3.0.6` ([#901](https://github.com/justeattakeaway/pie/pull/901)) by [@siggerzz](https://github.com/siggerzz)

## 0.41.1

### Patch Changes

- Updated dependencies [[`200e9f581`](https://github.com/justeattakeaway/pie/commit/200e9f58136ea42564ea591b6216e8013311b408)]:
  - @justeattakeaway/pie-modal@0.27.0

## 0.41.0

### Minor Changes

- [Fixed] - Hide `underline` and `iconPlacement` props when `isStandalone` is set to false in storybook ([#885](https://github.com/justeattakeaway/pie/pull/885)) by [@raoufswe](https://github.com/raoufswe)

  [Fixed] - The touch target area is much larger than the text when `isStandalone` is set to true

### Patch Changes

- Updated dependencies [[`d3fe6fcce`](https://github.com/justeattakeaway/pie/commit/d3fe6fcce2373275eb82a43d38013d06c056a756)]:
  - @justeattakeaway/pie-link@0.9.0

## 0.40.0

### Minor Changes

- [Added] - validate the padding prop ([#875](https://github.com/justeattakeaway/pie/pull/875)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- Updated dependencies [[`5aa06b721`](https://github.com/justeattakeaway/pie/commit/5aa06b7216db8e3a476b10e26de4e5121df18cf7)]:
  - @justeattakeaway/pie-card-container@0.10.0

## 0.39.0

### Minor Changes

- [Added] - Form integration test to pie-button ([#877](https://github.com/justeattakeaway/pie/pull/877)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`c9131d14b`](https://github.com/justeattakeaway/pie/commit/c9131d14b1c82f2640ad3de62632af115ea1333c)]:
  - @justeattakeaway/pie-button@0.32.0

## 0.38.0

### Minor Changes

- [Fixed] - License removed from packages ([#869](https://github.com/justeattakeaway/pie/pull/869)) by [@kevinrodrigues](https://github.com/kevinrodrigues)

### Patch Changes

- Updated dependencies [[`1b426e688`](https://github.com/justeattakeaway/pie/commit/1b426e6883b5baada6a29b12ee7e7e68cfe0de14), [`e50b0fe60`](https://github.com/justeattakeaway/pie/commit/e50b0fe60d1be37ac48923316bef8e5c181c7d9e), [`86af06ddf`](https://github.com/justeattakeaway/pie/commit/86af06ddf49f659bfefd7a8eb7ea4197eeaa84b5)]:
  - @justeattakeaway/pie-cookie-banner@0.6.0
  - @justeattakeaway/pie-css@0.6.0
  - @justeattakeaway/pie-card-container@0.9.0
  - @justeattakeaway/pie-toggle-switch@0.13.0
  - @justeattakeaway/pie-icon-button@0.17.0
  - @justeattakeaway/pie-form-label@0.4.0
  - @justeattakeaway/pie-divider@0.7.0
  - @justeattakeaway/pie-button@0.31.0
  - @justeattakeaway/pie-modal@0.26.0
  - @justeattakeaway/pie-icons-webc@0.10.0
  - @justeattakeaway/pie-link@0.8.0

## 0.37.2

### Patch Changes

- Updated dependencies [[`7ab2d912b`](https://github.com/justeattakeaway/pie/commit/7ab2d912b3e3c7f33ff4b5fcce73621beab3d56d), [`7ab2d912b`](https://github.com/justeattakeaway/pie/commit/7ab2d912b3e3c7f33ff4b5fcce73621beab3d56d)]:
  - @justeattakeaway/pie-icons-webc@0.9.0

## 0.37.1

### Patch Changes

- Updated dependencies [[`b86846d0a`](https://github.com/justeattakeaway/pie/commit/b86846d0a1c5f811dfd04a0b6158145b3e6be64e)]:
  - @justeattakeaway/pie-toggle-switch@0.12.0

## 0.37.0

### Minor Changes

- [Added] - Card container padding props ([#829](https://github.com/justeattakeaway/pie/pull/829)) by [@kevinrodrigues](https://github.com/kevinrodrigues)

### Patch Changes

- [Changed] - Align author field for all packages ([#852](https://github.com/justeattakeaway/pie/pull/852)) by [@xander-marjoram](https://github.com/xander-marjoram)

- Updated dependencies [[`01215cc48`](https://github.com/justeattakeaway/pie/commit/01215cc481c268c58cacb31ebebf0523d6143fc9), [`94ad25007`](https://github.com/justeattakeaway/pie/commit/94ad250076deb77061db9fbafe44539c5df17245), [`8c03d23f3`](https://github.com/justeattakeaway/pie/commit/8c03d23f3790744be56ed4a5b87da885108a26ab)]:
  - @justeattakeaway/pie-card-container@0.8.0
  - @justeattakeaway/pie-cookie-banner@0.5.0
  - @justeattakeaway/pie-toggle-switch@0.11.0
  - @justeattakeaway/pie-icon-button@0.16.0
  - @justeattakeaway/pie-form-label@0.3.0
  - @justeattakeaway/pie-divider@0.6.0
  - @justeattakeaway/pie-button@0.30.0
  - @justeattakeaway/pie-modal@0.25.0
  - @justeattakeaway/pie-link@0.7.0
  - @justeattakeaway/pie-css@0.5.1

## 0.36.1

### Patch Changes

- [Changed] - Align body-scroll-lock versions to meet peer requirements ([#841](https://github.com/justeattakeaway/pie/pull/841)) by [@xander-marjoram](https://github.com/xander-marjoram)

## 0.36.0

### Minor Changes

- [Fixed] - The `reverse` value of the `underline` prop can only be used if `isStandalone` is set to `true` ([#834](https://github.com/justeattakeaway/pie/pull/834)) by [@raoufswe](https://github.com/raoufswe)

  [Fixed] - When the `isStandalone` prop is `false`, icon's cannot be shown.

  [Fixed] - When the link is small, the icon doesn't seem to be vertically centered with the text.

  [Fixed] - The spacing between the text and icon should be fixed / hugging the length of the text.

  [Fixed] - focus styles for the link component

- [Changed] - `dependency` references in package.json to use version number instead of `workspace:*` syntax. This should fix resolution errors in repos that consume packages outside of the PIE monorepo ([#824](https://github.com/justeattakeaway/pie/pull/824)) by [@siggerzz](https://github.com/siggerzz)

### Patch Changes

- Updated dependencies [[`5ac954d18`](https://github.com/justeattakeaway/pie/commit/5ac954d1879c39db6f43e8ef558e69f2f6653e26), [`65bad481b`](https://github.com/justeattakeaway/pie/commit/65bad481ba1eaa73fbdf176a19a0b611ad63c96e), [`6fecdd7b9`](https://github.com/justeattakeaway/pie/commit/6fecdd7b9965a6f6e98c29b79a725d2ade7191dd), [`65bad481b`](https://github.com/justeattakeaway/pie/commit/65bad481ba1eaa73fbdf176a19a0b611ad63c96e)]:
  - @justeattakeaway/pie-link@0.6.0
  - @justeattakeaway/pie-css@0.5.0
  - @justeattakeaway/pie-card-container@0.7.0
  - @justeattakeaway/pie-form-label@0.2.0
  - @justeattakeaway/pie-divider@0.5.0
  - @justeattakeaway/pie-icon-button@0.15.0
  - @justeattakeaway/pie-button@0.29.0
  - @justeattakeaway/pie-modal@0.24.0

## 0.35.0

### Minor Changes

- [Added] - Allow HTML in slot on Storybook for modal and card ([#825](https://github.com/justeattakeaway/pie/pull/825)) by [@raoufswe](https://github.com/raoufswe)

  [Added] - `DOMPurify` to ensure the passed content is sanitized

### Patch Changes

- Updated dependencies [[`4419750f1`](https://github.com/justeattakeaway/pie/commit/4419750f182f3dd6fb49c5e54532bec3a21d8126)]:
  - @justeattakeaway/pie-modal@0.23.0
  - @justeattakeaway/pie-cookie-banner@0.4.1

## 0.34.1

### Patch Changes

- Updated dependencies [[`d3976e861`](https://github.com/justeattakeaway/pie/commit/d3976e861547e22c66221798f355c42ed91145e6)]:
  - @justeattakeaway/pie-icons-webc@0.8.1
  - @justeattakeaway/pie-icon-button@0.14.1
  - @justeattakeaway/pie-modal@0.22.0
  - @justeattakeaway/pie-toggle-switch@0.10.0

## 0.34.0

### Minor Changes

- [Changed] - Deleted the dir props and i18nargtypes helper as `dir` is no longer a Lit component property. It is simply a regular HTML attribute ([#818](https://github.com/justeattakeaway/pie/pull/818)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - Build the Pie Form Label web component ([#820](https://github.com/justeattakeaway/pie/pull/820)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- Updated dependencies [[`9d689eb08`](https://github.com/justeattakeaway/pie/commit/9d689eb0818c4d686d93b5cdd9d708115a066c1e), [`9d689eb08`](https://github.com/justeattakeaway/pie/commit/9d689eb0818c4d686d93b5cdd9d708115a066c1e), [`9d689eb08`](https://github.com/justeattakeaway/pie/commit/9d689eb0818c4d686d93b5cdd9d708115a066c1e), [`9d689eb08`](https://github.com/justeattakeaway/pie/commit/9d689eb0818c4d686d93b5cdd9d708115a066c1e), [`2c5e79ee3`](https://github.com/justeattakeaway/pie/commit/2c5e79ee36c6c5f958d7c05d797a6528704fcecc)]:
  - @justeattakeaway/pie-modal@0.22.0
  - @justeattakeaway/pie-toggle-switch@0.10.0
  - @justeattakeaway/pie-icons-webc@0.8.0
  - @justeattakeaway/pie-form-label@0.1.0
  - @justeattakeaway/pie-link@0.5.0
  - @justeattakeaway/pie-cookie-banner@0.4.1
  - @justeattakeaway/pie-button@0.28.1
  - @justeattakeaway/pie-card-container@0.6.1
  - @justeattakeaway/pie-divider@0.4.1
  - @justeattakeaway/pie-icon-button@0.14.1

## 0.33.0

### Minor Changes

- [Added] - link state styles ([#812](https://github.com/justeattakeaway/pie/pull/812)) by [@raoufswe](https://github.com/raoufswe)

- [Added] aria labels to the pie link ([#813](https://github.com/justeattakeaway/pie/pull/813)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- Updated dependencies [[`33ea01276`](https://github.com/justeattakeaway/pie/commit/33ea012760e17d69918f5ae8f030ad4f6e000dbf), [`d84f1b8e3`](https://github.com/justeattakeaway/pie/commit/d84f1b8e31f24c2f4bc9a7bbe8acc736653b3084), [`b1f789a77`](https://github.com/justeattakeaway/pie/commit/b1f789a7778013463bcf711c832bd451d65adcab)]:
  - @justeattakeaway/pie-card-container@0.6.0
  - @justeattakeaway/pie-link@0.4.0
  - @justeattakeaway/pie-modal@0.21.0
  - @justeattakeaway/pie-cookie-banner@0.4.0

## 0.32.1

### Patch Changes

- Updated dependencies [[`bab76e5c5`](https://github.com/justeattakeaway/pie/commit/bab76e5c50b77dc16a343af0c2b46237d47c1677), [`bab76e5c5`](https://github.com/justeattakeaway/pie/commit/bab76e5c50b77dc16a343af0c2b46237d47c1677), [`fe53d7aa6`](https://github.com/justeattakeaway/pie/commit/fe53d7aa61e8e0489e1fa490cc1d182a0536df3d), [`3e5fd1b82`](https://github.com/justeattakeaway/pie/commit/3e5fd1b8220faa997589b7ce34f896b6199614c8)]:
  - @justeattakeaway/pie-icons-webc@0.7.0
  - @justeattakeaway/pie-toggle-switch@0.9.0
  - @justeattakeaway/pie-modal@0.20.0
  - @justeattakeaway/pie-css@0.4.0
  - @justeattakeaway/pie-card-container@0.5.0
  - @justeattakeaway/pie-icon-button@0.14.1
  - @justeattakeaway/pie-cookie-banner@0.4.0
  - @justeattakeaway/pie-button@0.28.1

## 0.32.0

### Minor Changes

- [Added] Button and Link behaviour to the card container ([#791](https://github.com/justeattakeaway/pie/pull/791)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- Updated dependencies [[`ba8e8fccc`](https://github.com/justeattakeaway/pie/commit/ba8e8fccc5ad4d5f943df753badccbc08559c25f), [`411abc41a`](https://github.com/justeattakeaway/pie/commit/411abc41a19135a80ea3d8f86614a74efa8a964f)]:
  - @justeattakeaway/pie-icons-webc@0.6.0
  - @justeattakeaway/pie-card-container@0.4.0
  - @justeattakeaway/pie-icon-button@0.14.1
  - @justeattakeaway/pie-modal@0.19.1
  - @justeattakeaway/pie-toggle-switch@0.8.0

## 0.31.2

### Patch Changes

- Updated dependencies [[`d5c93f9bb`](https://github.com/justeattakeaway/pie/commit/d5c93f9bb2d451ef555a804de10f225b0ff5f4a4)]:
  - @justeattakeaway/pie-cookie-banner@0.4.0

## 0.31.1

### Patch Changes

- Updated dependencies [[`6a026ab2f`](https://github.com/justeattakeaway/pie/commit/6a026ab2fd01cf21d70c95e7db6988ae3d341b78)]:
  - @justeattakeaway/pie-toggle-switch@0.8.0
  - @justeattakeaway/pie-cookie-banner@0.3.1

## 0.31.0

### Minor Changes

- [Added] - support outline, inverse and outline-inverse variants ([#789](https://github.com/justeattakeaway/pie/pull/789)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- Updated dependencies [[`3105e3d84`](https://github.com/justeattakeaway/pie/commit/3105e3d844e8bea90a59da73f16926d8ceb93963)]:
  - @justeattakeaway/pie-card-container@0.3.0

## 0.30.0

### Minor Changes

- [Changed] - Updated creation of stories to be more succinct ([#788](https://github.com/justeattakeaway/pie/pull/788)) by [@ashleynolan](https://github.com/ashleynolan)

### Patch Changes

- [Changed] - add missing peer dependencies ([#784](https://github.com/justeattakeaway/pie/pull/784)) by [@siggerzz](https://github.com/siggerzz)

  [Changed] - update packages, including `@babel/core` and `@justeat/pie-design-tokens`

- Updated dependencies [[`1f48fa5fe`](https://github.com/justeattakeaway/pie/commit/1f48fa5fe2108ad244ca3399a4a406fc3dc77854), [`59e0c97d6`](https://github.com/justeattakeaway/pie/commit/59e0c97d63b61649794c6c86d9daf1241d249351)]:
  - @justeattakeaway/pie-card-container@0.2.1
  - @justeattakeaway/pie-cookie-banner@0.3.1
  - @justeattakeaway/pie-toggle-switch@0.7.0
  - @justeattakeaway/pie-icon-button@0.14.1
  - @justeattakeaway/pie-button@0.28.1
  - @justeattakeaway/pie-modal@0.19.1
  - @justeattakeaway/pie-icons-webc@0.5.1
  - @justeattakeaway/pie-css@0.3.1

## 0.29.0

### Minor Changes

- [Added] - Base markup, styles and interactive states for the card in it's Link implementation ([#780](https://github.com/justeattakeaway/pie/pull/780)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] add modal content and toggles ([#772](https://github.com/justeattakeaway/pie/pull/772)) by [@raoufswe](https://github.com/raoufswe)

- [Added] - added some more custom bgs and device viewports ([#778](https://github.com/justeattakeaway/pie/pull/778)) by [@ashleynolan](https://github.com/ashleynolan)

### Patch Changes

- Updated dependencies [[`bac21db4a`](https://github.com/justeattakeaway/pie/commit/bac21db4a31581d24f5ad2e396f757f1424907f1), [`f49f9166f`](https://github.com/justeattakeaway/pie/commit/f49f9166f384570a0fde4acb29f09eae5b966d75), [`ac9213ef8`](https://github.com/justeattakeaway/pie/commit/ac9213ef88353ed377662131c924c5082b9e6740)]:
  - @justeattakeaway/pie-card-container@0.2.0
  - @justeattakeaway/pie-button@0.28.0
  - @justeattakeaway/pie-cookie-banner@0.3.0
  - @justeattakeaway/pie-toggle-switch@0.6.0
  - @justeattakeaway/pie-modal@0.19.0

## 0.28.0

### Minor Changes

- [Changed] - update storybook to v7.4.0 ([#779](https://github.com/justeattakeaway/pie/pull/779)) by [@xander-marjoram](https://github.com/xander-marjoram)

  [Added] - missing peer dependencies

## 0.27.0

### Minor Changes

- [Changed] - allow one icon to be set ([#764](https://github.com/justeattakeaway/pie/pull/764)) by [@raoufswe](https://github.com/raoufswe)

  [Fixed] - icon should sit next to the text when isFullWidth is true

  [Fixed] - icon should not be visible when isLoading is true

- [Added] - pie-card-container stories ([#766](https://github.com/justeattakeaway/pie/pull/766)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`e3c9de2fd`](https://github.com/justeattakeaway/pie/commit/e3c9de2fd747d7c7e07209b0e9fc72ead9d896ef), [`d1dcef180`](https://github.com/justeattakeaway/pie/commit/d1dcef180429adaa9879483bd1c584534bef0134), [`2204e0a38`](https://github.com/justeattakeaway/pie/commit/2204e0a38b1117b52fda7a74dd0996660aaf0fd7), [`feb0c405b`](https://github.com/justeattakeaway/pie/commit/feb0c405ba078bc79312612d209971cefe2ae221), [`e3c9de2fd`](https://github.com/justeattakeaway/pie/commit/e3c9de2fd747d7c7e07209b0e9fc72ead9d896ef)]:
  - @justeattakeaway/pie-modal@0.19.0
  - @justeattakeaway/pie-button@0.27.0
  - @justeattakeaway/pie-cookie-banner@0.2.0
  - @justeattakeaway/pie-card-container@0.1.0
  - @justeattakeaway/pie-icons-webc@0.5.0

## 0.26.0

### Minor Changes

- [Added] - allow the link component to behave like a button ([#748](https://github.com/justeattakeaway/pie/pull/748)) by [@raoufswe](https://github.com/raoufswe)

  [Changed] - fixed visual tests for the link and divider components

- [Changed] - Update RTL mixin to infer dir by default and document ([#745](https://github.com/justeattakeaway/pie/pull/745)) by [@raoufswe](https://github.com/raoufswe)

- [Added] - an icon slot to pie link ([#727](https://github.com/justeattakeaway/pie/pull/727)) by [@raoufswe](https://github.com/raoufswe)

- [Added] - New pie-cookie-banner component (just generated files) ([#746](https://github.com/justeattakeaway/pie/pull/746)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - outline-inverse variant for pie-button ([#752](https://github.com/justeattakeaway/pie/pull/752)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- Updated dependencies [[`f0e3bd8db`](https://github.com/justeattakeaway/pie/commit/f0e3bd8dbea395564d62772559114cf4ce38cd25), [`edd20637c`](https://github.com/justeattakeaway/pie/commit/edd20637c92c770bc9163f61b69bafd40016df77), [`ebd324485`](https://github.com/justeattakeaway/pie/commit/ebd3244852a76339d49f50d413197dbc683aef83), [`edd20637c`](https://github.com/justeattakeaway/pie/commit/edd20637c92c770bc9163f61b69bafd40016df77), [`f35da5768`](https://github.com/justeattakeaway/pie/commit/f35da57685303ca7045884f30d4d48b2e28856b9), [`05b353466`](https://github.com/justeattakeaway/pie/commit/05b35346604b3a099e0c6952cc5feb26e572efbe), [`30398960d`](https://github.com/justeattakeaway/pie/commit/30398960d46d84d2d705729433fe9483a2638986), [`2f3f23d91`](https://github.com/justeattakeaway/pie/commit/2f3f23d91f38c44e7fab208da7899655eaa626d4), [`8ce8ed77c`](https://github.com/justeattakeaway/pie/commit/8ce8ed77c4bc8da260a8042c7c02a1b5b08152fc)]:
  - @justeattakeaway/pie-divider@0.4.0
  - @justeattakeaway/pie-link@0.3.0
  - @justeattakeaway/pie-cookie-banner@0.1.0
  - @justeattakeaway/pie-css@0.3.0
  - @justeattakeaway/pie-button@0.26.0
  - @justeattakeaway/pie-toggle-switch@0.5.0
  - @justeattakeaway/pie-icon-button@0.14.0
  - @justeattakeaway/pie-modal@0.18.0
  - @justeattakeaway/pie-icons-webc@0.5.0

## 0.25.1

### Patch Changes

- Updated dependencies [[`a1797baa6`](https://github.com/justeattakeaway/pie/commit/a1797baa65ee63b922421504381d0ad4005d9495)]:
  - @justeattakeaway/pie-toggle-switch@0.4.0
  - @justeattakeaway/pie-icon-button@0.14.0
  - @justeattakeaway/pie-divider@0.3.0
  - @justeattakeaway/pie-button@0.25.0
  - @justeattakeaway/pie-modal@0.18.0
  - @justeattakeaway/pie-link@0.2.0

## 0.25.0

### Minor Changes

- [Added] - Label Prop ([#719](https://github.com/justeattakeaway/pie/pull/719)) by [@raoufswe](https://github.com/raoufswe)

- [Added] pie divider component ([#704](https://github.com/justeattakeaway/pie/pull/704)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- Updated dependencies [[`536ee7b1e`](https://github.com/justeattakeaway/pie/commit/536ee7b1e1bc778573f57f502a6b0c9718a9944c), [`b8278b24d`](https://github.com/justeattakeaway/pie/commit/b8278b24ddc5de0004b3f850e62590c8a43229b7), [`55ac48b6d`](https://github.com/justeattakeaway/pie/commit/55ac48b6d36f1cb63a7ccadf4c2a0453a0183d9d), [`ec616007c`](https://github.com/justeattakeaway/pie/commit/ec616007cbb0f34ae8e1a9d91fa2622d1790451f), [`0712defc5`](https://github.com/justeattakeaway/pie/commit/0712defc5ecda8510d64883210d786eca527974d), [`55ac48b6d`](https://github.com/justeattakeaway/pie/commit/55ac48b6d36f1cb63a7ccadf4c2a0453a0183d9d), [`731adcc40`](https://github.com/justeattakeaway/pie/commit/731adcc40216e148d57bfb97e9a8226684509842)]:
  - @justeattakeaway/pie-icon-button@0.13.2
  - @justeattakeaway/pie-toggle-switch@0.3.0
  - @justeattakeaway/pie-divider@0.2.0
  - @justeattakeaway/pie-button@0.24.1
  - @justeattakeaway/pie-link@0.1.0
  - @justeattakeaway/pie-modal@0.17.0

## 0.24.0

### Minor Changes

- [Added] - RTL option to the pie web component generator ([#690](https://github.com/justeattakeaway/pie/pull/690)) by [@raoufswe](https://github.com/raoufswe)

- [Added] - Create a skeleton divider web component using our component generator ([#693](https://github.com/justeattakeaway/pie/pull/693)) by [@raoufswe](https://github.com/raoufswe)

- [Added] - pie-css added to storybook ([#684](https://github.com/justeattakeaway/pie/pull/684)) by [@ashleynolan](https://github.com/ashleynolan)

- [Added] - destructive and destructive-ghost button variants ([#686](https://github.com/justeattakeaway/pie/pull/686)) by [@xander-marjoram](https://github.com/xander-marjoram)

  [Fixed] - hover and active colours for ghost-inverse variant
  [Added] - mixin for reassigning button spinner HSL custom properties

- [Added] - init pie link ([#707](https://github.com/justeattakeaway/pie/pull/707)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- Updated dependencies [[`0ebe33ef7`](https://github.com/justeattakeaway/pie/commit/0ebe33ef74f1ccb77b2b45b5a46f1f90b9930ba7), [`5ff10d5b2`](https://github.com/justeattakeaway/pie/commit/5ff10d5b2b700d9719faac3f1e97667dc494937b), [`afc5a0f3d`](https://github.com/justeattakeaway/pie/commit/afc5a0f3d3daadfb8b44f3581c67005521d8fa6d), [`f4871ae0e`](https://github.com/justeattakeaway/pie/commit/f4871ae0e2791f389edb78691ddedd8fbde9892d), [`30b7d305d`](https://github.com/justeattakeaway/pie/commit/30b7d305dc9be47466e4a94056b86c3926efea4f), [`0111f226b`](https://github.com/justeattakeaway/pie/commit/0111f226bf5b18b78bf4dfa834d1ea66113b04c6), [`e6138261c`](https://github.com/justeattakeaway/pie/commit/e6138261ccf6c2acc06a743c2c04a7e6161b511f)]:
  - @justeattakeaway/pie-icon-button@0.13.1
  - @justeattakeaway/pie-button@0.24.0
  - @justeattakeaway/pie-toggle-switch@0.2.0
  - @justeattakeaway/pie-divider@0.1.0
  - @justeattakeaway/pie-modal@0.17.0
  - @justeattakeaway/pie-css@0.2.0

## 0.23.0

### Minor Changes

- [Added] - axe builder to be shared as a base instance across broswer accessibility tests ([#669](https://github.com/justeattakeaway/pie/pull/669)) by [@raoufswe](https://github.com/raoufswe)

- [Changed] - renamed the toggle switch story filename ([#669](https://github.com/justeattakeaway/pie/pull/669)) by [@raoufswe](https://github.com/raoufswe)

  [Added] - testing starting templates for the generator-pie-component

### Patch Changes

- Updated dependencies [[`b56832c38`](https://github.com/justeattakeaway/pie/commit/b56832c3846c5588439d1a754abb78f58a282d67)]:
  - @justeattakeaway/pie-icon-button@0.13.0
  - @justeattakeaway/pie-button@0.23.0
  - @justeattakeaway/pie-modal@0.16.0

## 0.22.0

### Minor Changes

- [Added] - PIE Modal control descriptions for all component props ([#656](https://github.com/justeattakeaway/pie/pull/656)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - hasStackedActions to pie-modal action buttons ([#650](https://github.com/justeattakeaway/pie/pull/650)) by [@ashleynolan](https://github.com/ashleynolan)

- [Fixed] - Prevent tree-shaking of components in storybook ([#667](https://github.com/justeattakeaway/pie/pull/667)) by [@xander-marjoram](https://github.com/xander-marjoram)

  [Removed] - Built webc icons from source control
  [Added] - Type declaration files for components
  [Added] - Types for pie-icons
  [Added] - TS version of pie-icons-configs/config.js (Will be used after DSW-1025)
  [Added] - Webc icon tests for width, height and base classes
  [Changed] - Update pie-icons-webc build to generate a slightly different template for regular and large icons (using different types, etc.)
  [Changed] - Update pie-icons-webc rollup config to remove commonjs build
  [Changed] - Use `just-kebab-case` and `just-pascal-case` instead of `kebab-case` and `pascal-case` to simplify usage (and they're more recently maintained)

### Patch Changes

- Updated dependencies [[`816e65c03`](https://github.com/justeattakeaway/pie/commit/816e65c03deb5d61935bc8b7003736e047f9c1f2), [`64d9f3fe8`](https://github.com/justeattakeaway/pie/commit/64d9f3fe89e766e74cf2c18ca565ac0b06700034), [`8eb679dd8`](https://github.com/justeattakeaway/pie/commit/8eb679dd8f129696648d073fed604303376c3a07), [`0cd6596f0`](https://github.com/justeattakeaway/pie/commit/0cd6596f03a841fd722e4f13a89ef32807444e3a)]:
  - @justeattakeaway/pie-modal@0.16.0
  - @justeattakeaway/pie-icon-button@0.12.0
  - @justeattakeaway/pie-button@0.22.0
  - @justeattakeaway/pie-icons-webc@0.5.0

## 0.21.0

### Minor Changes

- [Added] - Created package skeleton for pie-toggle-switch component ([#658](https://github.com/justeattakeaway/pie/pull/658)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - isFooterPinned property to modal which offers more scrolling options to consumers ([#648](https://github.com/justeattakeaway/pie/pull/648)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - Modal aria labels to close, back and loading elements ([#652](https://github.com/justeattakeaway/pie/pull/652)) by [@kevinrodrigues](https://github.com/kevinrodrigues)

- [Added] SupportingAction prop to modal ([#643](https://github.com/justeattakeaway/pie/pull/643)) by [@kevinrodrigues](https://github.com/kevinrodrigues)

### Patch Changes

- Updated dependencies [[`b104b9217`](https://github.com/justeattakeaway/pie/commit/b104b92172b00adba5c5cc50c71ae9de66c7091a), [`7ccec308f`](https://github.com/justeattakeaway/pie/commit/7ccec308f515d99abeb79a495f2176992bf91be5), [`716af9b90`](https://github.com/justeattakeaway/pie/commit/716af9b90f9e6a0cdaca7ef75198403d2ac5bbd3), [`2e8797c5b`](https://github.com/justeattakeaway/pie/commit/2e8797c5b045d63247575800b9f87f005cfad30f)]:
  - @justeattakeaway/pie-modal@0.15.0
  - @justeattakeaway/pie-icon-button@0.11.0
  - @justeattakeaway/pie-button@0.21.0

## 0.20.0

### Minor Changes

- [Added] - `position` prop to modal ([#630](https://github.com/justeattakeaway/pie/pull/630)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - prop for `leadingAction` to pie-modal ([#632](https://github.com/justeattakeaway/pie/pull/632)) by [@kevinrodrigues](https://github.com/kevinrodrigues)

- [Changed] - Upgrade Storybook to 7.1.0 ([#644](https://github.com/justeattakeaway/pie/pull/644)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - expanded controls info and pie-button updated to include icon slots ([#634](https://github.com/justeattakeaway/pie/pull/634)) by [@ashleynolan](https://github.com/ashleynolan)

### Patch Changes

- Updated dependencies [[`e6a674b80`](https://github.com/justeattakeaway/pie/commit/e6a674b80955012d164625d132ab20f755a28b70), [`7d0562474`](https://github.com/justeattakeaway/pie/commit/7d05624744191a3066c0243308dd5fc09fc25f42), [`7d0562474`](https://github.com/justeattakeaway/pie/commit/7d05624744191a3066c0243308dd5fc09fc25f42), [`0fbbb882a`](https://github.com/justeattakeaway/pie/commit/0fbbb882a158a5d213b7246919a2b5238105c277), [`5ac23aa93`](https://github.com/justeattakeaway/pie/commit/5ac23aa931e3c9c00141ea50fba18d8445f3e105), [`d6d2529ad`](https://github.com/justeattakeaway/pie/commit/d6d2529ada69cce7eacc49d2411a5268cd403ecc)]:
  - @justeattakeaway/pie-modal@0.14.0
  - @justeattakeaway/pie-icon-button@0.10.0
  - @justeattakeaway/pie-button@0.20.0

## 0.19.0

### Minor Changes

- [Changed] - Use strict typings to ensure storybook build errors when component interfaces change ([#623](https://github.com/justeattakeaway/pie/pull/623)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - loading spinner to modal ([#628](https://github.com/justeattakeaway/pie/pull/628)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - Typed stories ([#626](https://github.com/justeattakeaway/pie/pull/626)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - hasBackButton prop to modal ([#623](https://github.com/justeattakeaway/pie/pull/623)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`13341cea1`](https://github.com/justeattakeaway/pie/commit/13341cea18da02ee63ae43b36cd0a686b6d448e6), [`7ad36c8ca`](https://github.com/justeattakeaway/pie/commit/7ad36c8cac13b95c5c925c30c58eb2c644ec42e8), [`13341cea1`](https://github.com/justeattakeaway/pie/commit/13341cea18da02ee63ae43b36cd0a686b6d448e6), [`13341cea1`](https://github.com/justeattakeaway/pie/commit/13341cea18da02ee63ae43b36cd0a686b6d448e6), [`520d8cdce`](https://github.com/justeattakeaway/pie/commit/520d8cdceb80eac7339ed7d4871eabaa24862151)]:
  - @justeattakeaway/pie-modal@0.13.0
  - @justeattakeaway/pie-button@0.19.0
  - @justeattakeaway/pie-icon-button@0.9.0

## 0.18.1

### Patch Changes

- Updated dependencies [[`1d822d1a2`](https://github.com/justeattakeaway/pie/commit/1d822d1a227bcee23759780315ded301c357a21f)]:
  - @justeattakeaway/pie-modal@0.12.0

## 0.18.0

### Minor Changes

- [Added] - Slot added to pie-icon-button ([#604](https://github.com/justeattakeaway/pie/pull/604)) by [@ashleynolan](https://github.com/ashleynolan)

### Patch Changes

- Updated dependencies [[`03550a16e`](https://github.com/justeattakeaway/pie/commit/03550a16e2caf96c7b2f372b2a327db5245d1091), [`4b09d6f6f`](https://github.com/justeattakeaway/pie/commit/4b09d6f6fca81ff091b92c84fed2e2f219537524), [`f58ac61e3`](https://github.com/justeattakeaway/pie/commit/f58ac61e31d90c926d14d727b28ea6afc0614c07), [`4b09d6f6f`](https://github.com/justeattakeaway/pie/commit/4b09d6f6fca81ff091b92c84fed2e2f219537524), [`4b09d6f6f`](https://github.com/justeattakeaway/pie/commit/4b09d6f6fca81ff091b92c84fed2e2f219537524)]:
  - @justeattakeaway/pie-button@0.19.0
  - @justeattakeaway/pie-icon-button@0.9.0
  - @justeattakeaway/pie-modal@0.11.0

## 0.17.0

### Minor Changes

- [Added] - New `isFullWidthBelowMid` prop for pie-modal ([#600](https://github.com/justeattakeaway/pie/pull/600)) by [@LTurns](https://github.com/LTurns)

- [Changed] - Refactor modal story to reduce duplication ([#599](https://github.com/justeattakeaway/pie/pull/599)) by [@xander-marjoram](https://github.com/xander-marjoram)

### Patch Changes

- Updated dependencies [[`b6a5ee967`](https://github.com/justeattakeaway/pie/commit/b6a5ee9678ffaaca41e759d2b1b133bb3fac8703), [`b6a5ee967`](https://github.com/justeattakeaway/pie/commit/b6a5ee9678ffaaca41e759d2b1b133bb3fac8703), [`ecec72a75`](https://github.com/justeattakeaway/pie/commit/ecec72a75d25f938b8cb7d1156fc3e454a2cb94a), [`7418905dd`](https://github.com/justeattakeaway/pie/commit/7418905dd94e64b0878e9907f03a4c5db4beefce)]:
  - @justeattakeaway/pie-modal@0.10.0

## 0.16.0

### Minor Changes

- [Added] - inverse and ghost-inverse variants to pie-button ([#596](https://github.com/justeattakeaway/pie/pull/596)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`478bc993e`](https://github.com/justeattakeaway/pie/commit/478bc993ea46bb2894968352d1a6404b07b67de5), [`e80d4f39a`](https://github.com/justeattakeaway/pie/commit/e80d4f39ad466b4c247781e9cca699f557ffb27a), [`478bc993e`](https://github.com/justeattakeaway/pie/commit/478bc993ea46bb2894968352d1a6404b07b67de5)]:
  - @justeattakeaway/pie-modal@0.9.0
  - @justeattakeaway/pie-button@0.18.0
  - @justeattakeaway/pie-icon-button@0.8.0

## 0.15.0

### Minor Changes

- [Added] - New size prop for pie-modal ([#572](https://github.com/justeattakeaway/pie/pull/572)) by [@xander-marjoram](https://github.com/xander-marjoram)

  [Added] - Visual regression test for each size
  [Changed] - Modal story to include new size prop

### Patch Changes

- Updated dependencies [[`5f8586b81`](https://github.com/justeattakeaway/pie/commit/5f8586b818eb45ccf48508f01202786f6c47b35e), [`88c8aabd6`](https://github.com/justeattakeaway/pie/commit/88c8aabd6a59946fdea03f249bfe2dc0769e4b8b), [`3865b0026`](https://github.com/justeattakeaway/pie/commit/3865b0026261d4fe6db836f7dc57c85aa13e4c76)]:
  - @justeattakeaway/pie-button@0.17.0
  - @justeattakeaway/pie-icon-button@0.7.0
  - @justeattakeaway/pie-modal@0.8.0

## 0.14.0

### Minor Changes

- [Added] - pie-modal story for scroll-locking and toggle button to open/close modal in stories ([#564](https://github.com/justeattakeaway/pie/pull/564)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`b1215f22c`](https://github.com/justeattakeaway/pie/commit/b1215f22ce1da9e126187cb3cf862abbd6815a56), [`0a4a7133c`](https://github.com/justeattakeaway/pie/commit/0a4a7133c0e19c1b76989f3080be21ab860cc9d5)]:
  - @justeattakeaway/pie-modal@0.7.0
  - @justeattakeaway/pie-button@0.16.1
  - @justeattakeaway/pie-icon-button@0.6.1

## 0.13.1

### Patch Changes

- Updated dependencies [[`f109ca73f`](https://github.com/justeattakeaway/pie/commit/f109ca73f6101e4e591258e164b0f0e7a62580c7)]:
  - @justeattakeaway/pie-icon-button@0.6.1
  - @justeattakeaway/pie-button@0.16.1
  - @justeattakeaway/pie-modal@0.6.1

## 0.13.0

### Minor Changes

- [Added] - `size` prop added to pie-icon-button ([#557](https://github.com/justeattakeaway/pie/pull/557)) by [@ashleynolan](https://github.com/ashleynolan)

### Patch Changes

- Updated dependencies [[`36254afa5`](https://github.com/justeattakeaway/pie/commit/36254afa52585cdef99bd479c189e391cdd9619c), [`3a1a863a4`](https://github.com/justeattakeaway/pie/commit/3a1a863a4397e95899e49dd36cb021e00dd41524), [`c54a8e723`](https://github.com/justeattakeaway/pie/commit/c54a8e723ff6de45d2dda65e435d8af7587dabdf)]:
  - @justeattakeaway/pie-modal@0.6.0
  - @justeattakeaway/pie-icon-button@0.6.0

## 0.12.1

### Patch Changes

- Updated dependencies [[`16c8af6e6`](https://github.com/justeattakeaway/pie/commit/16c8af6e6c1d7206d27034b08da117532a161ac3)]:
  - @justeattakeaway/pie-button@0.16.0
  - @justeattakeaway/pie-icon-button@0.5.0
  - @justeattakeaway/pie-modal@0.5.0

## 0.12.0

### Minor Changes

- [Added] - `heading` **and** `headingLevel` story controls ([#530](https://github.com/justeattakeaway/pie/pull/530)) by [@raoufswe](https://github.com/raoufswe)

- [Changed] - Added modal component to storybook file ([#513](https://github.com/justeattakeaway/pie/pull/513)) by [@fernandofranca](https://github.com/fernandofranca)

### Patch Changes

- Updated dependencies [[`575f559e7`](https://github.com/justeattakeaway/pie/commit/575f559e775cddf2118539c295241bdd5c6d3452), [`1948c7605`](https://github.com/justeattakeaway/pie/commit/1948c7605073d98a39a8e9dc174eb39b2d11431c), [`3bd8b3bf5`](https://github.com/justeattakeaway/pie/commit/3bd8b3bf5cec095db19f7b5a4cbaa6c640737125), [`2019a959a`](https://github.com/justeattakeaway/pie/commit/2019a959a59c8dc8087a0971960bd6649fe4da93), [`3bd8b3bf5`](https://github.com/justeattakeaway/pie/commit/3bd8b3bf5cec095db19f7b5a4cbaa6c640737125), [`575f559e7`](https://github.com/justeattakeaway/pie/commit/575f559e775cddf2118539c295241bdd5c6d3452), [`15ff86928`](https://github.com/justeattakeaway/pie/commit/15ff86928a4a7271fa3c7ecbb0156267b3ee6990), [`15ff86928`](https://github.com/justeattakeaway/pie/commit/15ff86928a4a7271fa3c7ecbb0156267b3ee6990), [`575f559e7`](https://github.com/justeattakeaway/pie/commit/575f559e775cddf2118539c295241bdd5c6d3452), [`15ff86928`](https://github.com/justeattakeaway/pie/commit/15ff86928a4a7271fa3c7ecbb0156267b3ee6990), [`15ff86928`](https://github.com/justeattakeaway/pie/commit/15ff86928a4a7271fa3c7ecbb0156267b3ee6990), [`790b7600f`](https://github.com/justeattakeaway/pie/commit/790b7600f17f352386300de274d5235756cee8da), [`251400a4a`](https://github.com/justeattakeaway/pie/commit/251400a4a797ebb049a7ae392aeb76fa596907e4), [`429ce9b2a`](https://github.com/justeattakeaway/pie/commit/429ce9b2a4a74af971c4c81d0edbf3e127fcf959)]:
  - @justeattakeaway/pie-modal@0.4.0
  - @justeattakeaway/pie-button@0.15.0
  - @justeattakeaway/pie-icon-button@0.4.0

## 0.11.1

### Patch Changes

- Updated dependencies [[`09a7b4b56`](https://github.com/justeattakeaway/pie/commit/09a7b4b5684e54d9f12a9854a99493536f1004e2), [`09a7b4b56`](https://github.com/justeattakeaway/pie/commit/09a7b4b5684e54d9f12a9854a99493536f1004e2)]:
  - @justeattakeaway/pie-icon-button@0.3.0
  - @justeattakeaway/pie-button@0.14.0

## 0.11.0

### Minor Changes

- [Added] - Variant and disabled props to icon button stories ([#491](https://github.com/justeattakeaway/pie/pull/491)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`3a75f8ae7`](https://github.com/justeattakeaway/pie/commit/3a75f8ae72471b262c740814893ef5bb556d135d), [`090354733`](https://github.com/justeattakeaway/pie/commit/090354733f24f0aa52ce287db7f8d13648414150), [`cb6854511`](https://github.com/justeattakeaway/pie/commit/cb68545113e019d2a292d3f1ff2907a383b208fb), [`cb6854511`](https://github.com/justeattakeaway/pie/commit/cb68545113e019d2a292d3f1ff2907a383b208fb), [`0bb3e9a71`](https://github.com/justeattakeaway/pie/commit/0bb3e9a71403fa96cea4c97190f827434abdb13f), [`cb6854511`](https://github.com/justeattakeaway/pie/commit/cb68545113e019d2a292d3f1ff2907a383b208fb), [`f2e6a7a7e`](https://github.com/justeattakeaway/pie/commit/f2e6a7a7e474eef7f7e32f465bdd2c2a3f851ce3), [`090354733`](https://github.com/justeattakeaway/pie/commit/090354733f24f0aa52ce287db7f8d13648414150), [`0bb3e9a71`](https://github.com/justeattakeaway/pie/commit/0bb3e9a71403fa96cea4c97190f827434abdb13f)]:
  - @justeattakeaway/pie-icon-button@0.2.0
  - @justeattakeaway/pie-button@0.13.0
  - @justeattakeaway/pie-modal@0.3.0

## 0.10.0

### Minor Changes

- [Added] - basic pie-icon-button integration ([#486](https://github.com/justeattakeaway/pie/pull/486)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`8f57fc6a3`](https://github.com/justeattakeaway/pie/commit/8f57fc6a35d33a917d7590dcdb5d2a24653e1478)]:
  - @justeattakeaway/pie-icon-button@0.1.0

## 0.9.1

### Patch Changes

- Updated dependencies [[`1f79d9d1a`](https://github.com/justeattakeaway/pie/commit/1f79d9d1a6fe9160b244e82d956290136b87187b)]:
  - @justeattakeaway/pie-modal@0.2.0
  - @justeattakeaway/pie-button@0.12.2

## 0.9.0

### Minor Changes

- [Added] - Axe Add-on to Storybook ([#465](https://github.com/justeattakeaway/pie/pull/465)) by [@JoshuaNg2332](https://github.com/JoshuaNg2332)

- [Added] Initial story for pie-modal component ([#461](https://github.com/justeattakeaway/pie/pull/461)) by [@xander-marjoram](https://github.com/xander-marjoram)

## 0.8.1

### Patch Changes

- Updated dependencies [[`457d60446`](https://github.com/justeattakeaway/pie/commit/457d6044602de2027549e9db14510072a361ee46)]:
  - @justeattakeaway/pie-button@0.12.1

## 0.8.0

### Minor Changes

- [Added] - Figma integration into Storybook ([#427](https://github.com/justeattakeaway/pie/pull/427)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - isFullWidth prop to button ([#434](https://github.com/justeattakeaway/pie/pull/434)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`5a411d919`](https://github.com/justeattakeaway/pie/commit/5a411d9197aeda8c41a8ccb8eb7885491345998a), [`5a411d919`](https://github.com/justeattakeaway/pie/commit/5a411d9197aeda8c41a8ccb8eb7885491345998a), [`5a411d919`](https://github.com/justeattakeaway/pie/commit/5a411d9197aeda8c41a8ccb8eb7885491345998a), [`5a411d919`](https://github.com/justeattakeaway/pie/commit/5a411d9197aeda8c41a8ccb8eb7885491345998a)]:
  - @justeattakeaway/pie-button@0.12.0

## 0.7.0

### Minor Changes

- [Changed] - Use a decorator for toggling writing direction ([#428](https://github.com/justeattakeaway/pie/pull/428)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Changed] - Upgrade to Storybook 7 and add a writing direction toolbar dropdown ([#424](https://github.com/justeattakeaway/pie/pull/424)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`2baba6fb5`](https://github.com/justeattakeaway/pie/commit/2baba6fb5a98ff9792027d67212c963aeefe1236), [`4b081762f`](https://github.com/justeattakeaway/pie/commit/4b081762fbf574235d862f9cd984e80738f99f2f), [`4b081762f`](https://github.com/justeattakeaway/pie/commit/4b081762fbf574235d862f9cd984e80738f99f2f), [`26f5b6b9e`](https://github.com/justeattakeaway/pie/commit/26f5b6b9ef9c257c961030c88f31e2ab2f416240), [`4b081762f`](https://github.com/justeattakeaway/pie/commit/4b081762fbf574235d862f9cd984e80738f99f2f)]:
  - @justeattakeaway/pie-button@0.11.0

## 0.6.3

### Patch Changes

- Updated dependencies [[`af29ccd79`](https://github.com/justeattakeaway/pie/commit/af29ccd79c77ee5fdd3cbb664bfb64ba908363c1)]:
  - @justeattakeaway/pie-button@0.10.2

## 0.6.2

### Patch Changes

- Updated dependencies [[`1080da484`](https://github.com/justeattakeaway/pie/commit/1080da4842d43206eab23f395c78f865df2ff9a7)]:
  - @justeattakeaway/pie-button@0.10.1

## 0.6.1

### Patch Changes

- Updated dependencies [[`b20f36074`](https://github.com/justeattakeaway/pie/commit/b20f36074e52554bdd447e834be0a7a35de94085)]:
  - @justeattakeaway/pie-button@0.10.0

## 0.6.0

### Minor Changes

- [Added] - Slot functionality to pie-button component and associated SB and example app integrations ([#364](https://github.com/justeattakeaway/pie/pull/364)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- [Added] - HTMLElementTagNameMap entry for pie-button element ([#364](https://github.com/justeattakeaway/pie/pull/364)) by [@jamieomaguire](https://github.com/jamieomaguire)

- Updated dependencies [[`98ef0d837`](https://github.com/justeattakeaway/pie/commit/98ef0d837ec38636407908ed38518a8595d92efc), [`98ef0d837`](https://github.com/justeattakeaway/pie/commit/98ef0d837ec38636407908ed38518a8595d92efc)]:
  - @justeattakeaway/pie-button@0.9.0

## 0.5.3

### Patch Changes

- Updated dependencies [[`9f6cf07ae`](https://github.com/justeattakeaway/pie/commit/9f6cf07aee1b728c61bf87fce623151f3bb2644b)]:
  - @justeattakeaway/pie-button@0.8.0

## 0.5.2

### Patch Changes

- Add missing Volta settings to package.json ([#322](https://github.com/justeattakeaway/pie/pull/322)) by [@fernandofranca](https://github.com/fernandofranca)

- Updated dependencies [[`38734c2d3`](https://github.com/justeattakeaway/pie/commit/38734c2d3fb74f6b77d38b0d2eac95bb0d4dfdc1), [`92a47712e`](https://github.com/justeattakeaway/pie/commit/92a47712e90dfcd79e792420e291b7eed6896bf8)]:
  - @justeattakeaway/pie-button@0.7.0

## 0.5.1

### Patch Changes

- [Added] README content for `yarn watch` script ([#233](https://github.com/justeattakeaway/pie/pull/233)) by [@LTurns](https://github.com/LTurns)

- Updated dependencies [[`85a75085`](https://github.com/justeattakeaway/pie/commit/85a75085d1b0a30d962c89e91c23944d0e99b8b1)]:
  - @justeattakeaway/pie-button@0.6.1

## 0.5.0

### Minor Changes

- [Added] - state styling to button (focus/hover/active/disabled) ([#234](https://github.com/justeattakeaway/pie/pull/234)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- Updated dependencies [[`fab1233e`](https://github.com/justeattakeaway/pie/commit/fab1233efd061033a52db4fc43f1cdde4e37e06f)]:
  - @justeattakeaway/pie-button@0.6.0

## 0.4.2

### Patch Changes

- [Fixed] - minor typo in package.json ([#226](https://github.com/justeattakeaway/pie/pull/226)) by [@LTurns](https://github.com/LTurns)

- Updated dependencies [[`76797a73`](https://github.com/justeattakeaway/pie/commit/76797a735617c262ef50ad6f6a486f37c8b9dc2f)]:
  - @justeattakeaway/pie-button@0.5.1

## 0.4.1

### Patch Changes

- Downgrade storybook version to fix build error ([#193](https://github.com/justeattakeaway/pie/pull/193)) by [@xander-marjoram](https://github.com/xander-marjoram)

## 0.4.0

### Minor Changes

- [Changed] - Bring button styles into the component ([#178](https://github.com/justeattakeaway/pie/pull/178)) by [@xander-marjoram](https://github.com/xander-marjoram)

- [Changed] - Update table in pie-button story and use latest storybook version ([#178](https://github.com/justeattakeaway/pie/pull/178)) by [@xander-marjoram](https://github.com/xander-marjoram)

- [Added] - Size property to pie-button component ([#178](https://github.com/justeattakeaway/pie/pull/178)) by [@xander-marjoram](https://github.com/xander-marjoram)

### Patch Changes

- Updated dependencies [[`2a1eaa35`](https://github.com/justeattakeaway/pie/commit/2a1eaa35c6d027d419c99c6cddba72eabab19689), [`2a1eaa35`](https://github.com/justeattakeaway/pie/commit/2a1eaa35c6d027d419c99c6cddba72eabab19689), [`2a1eaa35`](https://github.com/justeattakeaway/pie/commit/2a1eaa35c6d027d419c99c6cddba72eabab19689)]:
  - @justeattakeaway/pie-button@0.5.0

## 0.3.0

### Minor Changes

- [Changed] - Updated component interface for `pie-button` and use hard coded property values in select controls ([#171](https://github.com/justeattakeaway/pie/pull/171)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`a0e4f52d`](https://github.com/justeattakeaway/pie/commit/a0e4f52d52370e45f2952d751499bd61082c6e5d), [`a0e4f52d`](https://github.com/justeattakeaway/pie/commit/a0e4f52d52370e45f2952d751499bd61082c6e5d), [`a0e4f52d`](https://github.com/justeattakeaway/pie/commit/a0e4f52d52370e45f2952d751499bd61082c6e5d), [`a0e4f52d`](https://github.com/justeattakeaway/pie/commit/a0e4f52d52370e45f2952d751499bd61082c6e5d), [`a0e4f52d`](https://github.com/justeattakeaway/pie/commit/a0e4f52d52370e45f2952d751499bd61082c6e5d), [`a0e4f52d`](https://github.com/justeattakeaway/pie/commit/a0e4f52d52370e45f2952d751499bd61082c6e5d)]:
  - @justeattakeaway/pie-button@0.4.0

## 0.2.0

### Minor Changes

- Set up gh-pages deployments and PR previews using github actions ([#167](https://github.com/justeattakeaway/pie/pull/167)) by [@siggerzz](https://github.com/siggerzz)

- Modified the following `package.json` scripts: ([#167](https://github.com/justeattakeaway/pie/pull/167)) by [@siggerzz](https://github.com/siggerzz)

  ```json
      "dev": "storybook dev -p 6006",
      "build": "storybook build --output-dir dist",
      "serve": "serve --no-request-logging dist"
  ```

The format is based on [Keep a Changelog](http://keepachangelog.com/en/1.0.0/)
and this project adheres to [Semantic Versioning](http://semver.org/spec/v2.0.0.html).

## v0.1.0

_January 23, 2023_

### Added

- `pie-storybook` workspace
- Storybook with Web Components setup
- Sample `pie-button` story
