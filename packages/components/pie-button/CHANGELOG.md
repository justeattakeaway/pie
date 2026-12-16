# Changelog

## 1.17.0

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

- Updated dependencies [[`97ecc27`](https://github.com/justeattakeaway/pie/commit/97ecc27a747230d538266dd6434ad784b4c7dc14), [`c852b19`](https://github.com/justeattakeaway/pie/commit/c852b196e3ce21cac1b729ffbc864903661c7030)]:
  - @justeattakeaway/pie-webc-core@22.2.0
  - @justeattakeaway/pie-spinner@1.5.15

## 1.16.4

### Patch Changes

- [Changed] - Published to npm with trusted publishing, so each version on npm shows the commit and workflow run that built it. ([#3373](https://github.com/justeattakeaway/pie/pull/3373)) by [@siggerzz](https://github.com/siggerzz)

- Updated dependencies [[`cf43f53`](https://github.com/justeattakeaway/pie/commit/cf43f5376a3851bd2f76383d6df73ac7ed1c8bbf)]:
  - @justeattakeaway/pie-spinner@1.5.14
  - @justeattakeaway/pie-webc-core@22.1.2

## 1.16.3

### Patch Changes

- [Changed] - Dependency updates: element-internals-polyfill 1.3.11 → 1.3.13 ([#3359](https://github.com/justeattakeaway/pie/pull/3359)) by [@dependabot](https://github.com/apps/dependabot)

## 1.16.2

### Patch Changes

- Updated dependencies [[`a87d3ed`](https://github.com/justeattakeaway/pie/commit/a87d3ed3127dd7a79389b1edd9fdffc9076f46c2)]:
  - @justeattakeaway/pie-webc-core@22.1.1
  - @justeattakeaway/pie-spinner@1.5.13

## 1.16.1

### Patch Changes

- Updated dependencies [[`7dff68c`](https://github.com/justeattakeaway/pie/commit/7dff68ca731b7ad07387aa2da23ac51a8d030fb7)]:
  - @justeattakeaway/pie-webc-core@22.1.0
  - @justeattakeaway/pie-spinner@1.5.12

## 1.16.0

### Minor Changes

- [Changed] - `pie-button` now renders `aria-busy` on the underlying button element while in its loading state, consistent with `pie-chip` and `pie-modal` ([#3334](https://github.com/justeattakeaway/pie/pull/3334)) by [@fernandofranca](https://github.com/fernandofranca)

## 1.15.1

### Patch Changes

- Updated dependencies [[`ed9fd36`](https://github.com/justeattakeaway/pie/commit/ed9fd3620fd4d43c672f8f8202bf3835683fb88e)]:
  - @justeattakeaway/pie-webc-core@22.0.1
  - @justeattakeaway/pie-spinner@1.5.11

## 1.15.0

### Minor Changes

- [Added] - New `description` field on the `aria` property of `pie-button` and `pie-icon-button`, rendered as an `aria-description` attribute on the internal button or anchor element. The text travels as a string, so it reaches assistive technologies even when an `aria-describedby` IDREF cannot cross the component's shadow boundary, the intended route for describing a PIE component trigger from a `pie-tooltip` panel in tooltip mode. ([#3225](https://github.com/justeattakeaway/pie/pull/3225)) by [@jamieomaguire](https://github.com/jamieomaguire)

  [Added] - New `haspopup` and `expanded` fields on the `aria` property of `pie-button`, rendered as `aria-haspopup` and `aria-expanded` attributes on the internal button or anchor element, so the button can announce that it opens a popup such as a dialog, and track whether that popup is open.

## 1.14.18

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.5.10
  - @justeattakeaway/pie-webc-core@22.0.0

## 1.14.17

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.5.9
  - @justeattakeaway/pie-webc-core@21.0.0

## 1.14.16

### Patch Changes

- [Added] - Exposed a `base` CSS part for customising the underlying button or anchor element. ([#3181](https://github.com/justeattakeaway/pie/pull/3181)) by [@raoufswe](https://github.com/raoufswe)

- [Updated] - readme to include missing prop values ([#3177](https://github.com/justeattakeaway/pie/pull/3177)) by [@raoufswe](https://github.com/raoufswe)

## 1.14.15

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.5.8
  - @justeattakeaway/pie-webc-core@20.0.0

## 1.14.14

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.5.7
  - @justeattakeaway/pie-webc-core@19.0.0

## 1.14.13

### Patch Changes

- Updated dependencies [[`dbe46d3`](https://github.com/justeattakeaway/pie/commit/dbe46d396da315065477f4418cf07b9136c6b4d6)]:
  - @justeattakeaway/pie-webc-core@18.1.0
  - @justeattakeaway/pie-spinner@1.5.6

## 1.14.12

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.5.5
  - @justeattakeaway/pie-webc-core@18.0.0

## 1.14.11

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.5.4
  - @justeattakeaway/pie-webc-core@17.0.0

## 1.14.10

### Patch Changes

- Updated dependencies [[`e9ef549`](https://github.com/justeattakeaway/pie/commit/e9ef54989cea1df4f77b9bb2923390318d00fa5e)]:
  - @justeattakeaway/pie-webc-core@16.1.1
  - @justeattakeaway/pie-spinner@1.5.3

## 1.14.9

### Patch Changes

- Updated dependencies [[`d7e5d5d`](https://github.com/justeattakeaway/pie/commit/d7e5d5d211be24a29cff33b077509d5cf4b6289b), [`d7e5d5d`](https://github.com/justeattakeaway/pie/commit/d7e5d5d211be24a29cff33b077509d5cf4b6289b)]:
  - @justeattakeaway/pie-webc-core@16.1.0
  - @justeattakeaway/pie-spinner@1.5.2

## 1.14.8

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.5.1
  - @justeattakeaway/pie-webc-core@16.0.0

## 1.14.7

### Patch Changes

- [Fixed] - Use the `pie-spinner` `isCentered` prop to position the loading spinner, replacing the previous bespoke absolute-positioning CSS ([#2999](https://github.com/justeattakeaway/pie/pull/2999)) by [@raoufswe](https://github.com/raoufswe)

- Updated dependencies [[`3f3e72b`](https://github.com/justeattakeaway/pie/commit/3f3e72bd9264df646f057adeae985c87867330b4)]:
  - @justeattakeaway/pie-spinner@1.5.0

## 1.14.6

### Patch Changes

- [Fixed] - update docs ([#2985](https://github.com/justeattakeaway/pie/pull/2985)) by [@raoufswe](https://github.com/raoufswe)

- Updated dependencies [[`1926dd6`](https://github.com/justeattakeaway/pie/commit/1926dd6a8e486dd8af9a532b8addb67a5c1cdc8b)]:
  - @justeattakeaway/pie-webc-core@15.1.0
  - @justeattakeaway/pie-spinner@1.4.19

## 1.14.5

### Patch Changes

- Updated dependencies [[`a320798`](https://github.com/justeattakeaway/pie/commit/a320798003252582e5c8360e8510a43cf74e3d36)]:
  - @justeattakeaway/pie-webc-core@15.0.1
  - @justeattakeaway/pie-spinner@1.4.18

## 1.14.4

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.4.17
  - @justeattakeaway/pie-webc-core@15.0.0

## 1.14.3

### Patch Changes

- [Fixed] - enable hover only for devices that support it ([#2929](https://github.com/justeattakeaway/pie/pull/2929)) by [@fernandofranca](https://github.com/fernandofranca)

## 1.14.2

### Patch Changes

- [Changed] - script invocation patterns, replacing npx with yarn ([#2891](https://github.com/justeattakeaway/pie/pull/2891)) by [@fernandofranca](https://github.com/fernandofranca)

- Updated dependencies [[`383b940`](https://github.com/justeattakeaway/pie/commit/383b9408d880e6fcd3576a80a9fd2c42cd75bb9d)]:
  - @justeattakeaway/pie-webc-core@14.0.2
  - @justeattakeaway/pie-spinner@1.4.16

## 1.14.1

### Patch Changes

- [Updated] - `@custom-elements-manifest/analyzer` to version that fixes issue with new version of TS - https://github.com/open-wc/custom-elements-manifest/blob/master/packages/analyzer/CHANGELOG.md#release-094 ([#2850](https://github.com/justeattakeaway/pie/pull/2850)) by [@siggerzz](https://github.com/siggerzz)

- Updated dependencies [[`65bccca`](https://github.com/justeattakeaway/pie/commit/65bccca98915636b68b630d8e5e57ecc45ba6f15)]:
  - @justeattakeaway/pie-spinner@1.4.15

## 1.14.0

### Minor Changes

- [Added] - New `aria` prop with `label` field that maps to `aria-label` on the rendered button/anchor element ([#2832](https://github.com/justeattakeaway/pie/pull/2832)) by [@xander-marjoram](https://github.com/xander-marjoram)

### Patch Changes

- [Updated] - custom-elements-manifest.config to use shared config from @justeattakeaway/pie-components-config ([#2826](https://github.com/justeattakeaway/pie/pull/2826)) by [@siggerzz](https://github.com/siggerzz)

- Updated dependencies [[`c5428be`](https://github.com/justeattakeaway/pie/commit/c5428be201dd7b55ded2928f7308a56ca7fa1da9)]:
  - @justeattakeaway/pie-spinner@1.4.14

## 1.13.4

### Patch Changes

- Updated dependencies [[`38e002f`](https://github.com/justeattakeaway/pie/commit/38e002fbf1be6f64c0937c93645adaf112bfeb77)]:
  - @justeattakeaway/pie-webc-core@14.0.1
  - @justeattakeaway/pie-spinner@1.4.13

## 1.13.3

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.4.12
  - @justeattakeaway/pie-webc-core@14.0.0

## 1.13.2

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.4.11
  - @justeattakeaway/pie-webc-core@13.0.0

## 1.13.1

### Patch Changes

- [Fixed] - Applied `width: 100%` to the `pie-button` host element when `isFullWidth` is set, ensuring buttons span full width in flex, grid, and block layouts. ([#2736](https://github.com/justeattakeaway/pie/pull/2736)) by [@raoufswe](https://github.com/raoufswe)

  [Updated] - `pie-cookie-banner`, `pie-modal`, and `pie-notification` to reset button width on desktop.

## 1.13.0

### Minor Changes

- [Changed] - Refactored to pull base styles in from pie-css ([#2729](https://github.com/justeattakeaway/pie/pull/2729)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.4.10
  - @justeattakeaway/pie-webc-core@12.0.0

## 1.12.9

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.4.9
  - @justeattakeaway/pie-webc-core@11.0.2

## 1.12.8

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.4.8
  - @justeattakeaway/pie-webc-core@11.0.1

## 1.12.7

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.4.7
  - @justeattakeaway/pie-webc-core@11.0.0

## 1.12.6

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.4.6
  - @justeattakeaway/pie-webc-core@10.0.0

## 1.12.5

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.4.5
  - @justeattakeaway/pie-webc-core@9.0.0

## 1.12.4

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.4.4
  - @justeattakeaway/pie-webc-core@8.0.1

## 1.12.3

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.4.3
  - @justeattakeaway/pie-webc-core@8.0.0

## 1.12.2

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.4.2
  - @justeattakeaway/pie-webc-core@7.0.0

## 1.12.1

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.4.1
  - @justeattakeaway/pie-webc-core@6.0.2

## 1.12.0

### Minor Changes

- [Added] - ghost-dark and ghost-inverse-light variants ([#2680](https://github.com/justeattakeaway/pie/pull/2680)) by [@fernandofranca](https://github.com/fernandofranca)

## 1.11.1

### Patch Changes

- Updated dependencies [[`dda9b03`](https://github.com/justeattakeaway/pie/commit/dda9b0330125a36eddf1ad48add869aac801470b)]:
  - @justeattakeaway/pie-spinner@1.4.0

## 1.11.0

### Minor Changes

- [Added] - primary-alternative-dark button variant ([#2674](https://github.com/justeattakeaway/pie/pull/2674)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 1.10.2

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.3.7
  - @justeattakeaway/pie-webc-core@6.0.1

## 1.10.1

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.3.6
  - @justeattakeaway/pie-webc-core@6.0.0

## 1.10.0

### Minor Changes

- [Updated] - ensure modal and button heights are aligned with the brand refresh specs ([#2609](https://github.com/justeattakeaway/pie/pull/2609)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.3.5
  - @justeattakeaway/pie-webc-core@5.0.0

## 1.9.4

### Patch Changes

- [Updated] - esnure styles are using alias font tokens ([#2612](https://github.com/justeattakeaway/pie/pull/2612)) by [@raoufswe](https://github.com/raoufswe)

## 1.9.3

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.3.4
  - @justeattakeaway/pie-webc-core@4.0.0

## 1.9.2

### Patch Changes

- [Updated] - remove unused css variable and tidy up styles ([#2596](https://github.com/justeattakeaway/pie/pull/2596)) by [@raoufswe](https://github.com/raoufswe)

## 1.9.1

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.3.3
  - @justeattakeaway/pie-webc-core@3.0.2

## 1.9.0

### Minor Changes

- [Added] - `download` attribute for providing filenames. ([#2578](https://github.com/justeattakeaway/pie/pull/2578)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 1.8.2

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.3.2
  - @justeattakeaway/pie-webc-core@3.0.1

## 1.8.1

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.3.1
  - @justeattakeaway/pie-webc-core@3.0.0

## 1.8.0

### Minor Changes

- [Changed] - Use new DelegatesFocusMixin to delegate focus to the nearest focusable element instead of directly configuring shadowroot options in class ([#2561](https://github.com/justeattakeaway/pie/pull/2561)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Changed] - Upgrade pie-design-tokens to v7.6.1 ([#2556](https://github.com/justeattakeaway/pie/pull/2556)) by [@raoufswe](https://github.com/raoufswe)

  [Changed] - Refactor several core component styles to use the new brand refresh content opacity tokens

### Patch Changes

- Updated dependencies [[`6d7157b`](https://github.com/justeattakeaway/pie/commit/6d7157b6a2fb54f8136427c76220e5beaeee8575), [`e68681a`](https://github.com/justeattakeaway/pie/commit/e68681ac1b3242e88240a65446164522d048c26e), [`e68681a`](https://github.com/justeattakeaway/pie/commit/e68681ac1b3242e88240a65446164522d048c26e)]:
  - @justeattakeaway/pie-webc-core@2.0.0
  - @justeattakeaway/pie-spinner@1.3.0

## 1.7.0

### Minor Changes

- [Fixed] - Ensure focus method works when the tag is an anchor. ([#2546](https://github.com/justeattakeaway/pie/pull/2546)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 1.6.7

### Patch Changes

- Updated dependencies [[`afd39cf`](https://github.com/justeattakeaway/pie/commit/afd39cfd880f10fad92c2e2d8023dace26110229), [`afd39cf`](https://github.com/justeattakeaway/pie/commit/afd39cfd880f10fad92c2e2d8023dace26110229)]:
  - @justeattakeaway/pie-webc-core@1.1.0
  - @justeattakeaway/pie-spinner@1.2.5

## 1.6.6

### Patch Changes

- [Added] - add missing props documentation ([#2446](https://github.com/justeattakeaway/pie/pull/2446)) by [@raoufswe](https://github.com/raoufswe)

## 1.6.5

### Patch Changes

- [Changed] - Add consistent git info and storybook url to package.json file ([#2443](https://github.com/justeattakeaway/pie/pull/2443)) by [@jamieomaguire](https://github.com/jamieomaguire)

- Updated dependencies [[`d63ca7c`](https://github.com/justeattakeaway/pie/commit/d63ca7ccb1a40619f0118bc436550c6c02f70309)]:
  - @justeattakeaway/pie-spinner@1.2.4

## 1.6.4

### Patch Changes

- [Fixed] display props for web components top level element ([#2403](https://github.com/justeattakeaway/pie/pull/2403)) by [@fernandofranca](https://github.com/fernandofranca)

- [Added] reflective attributes to be target by pie-css selectors ([#2403](https://github.com/justeattakeaway/pie/pull/2403)) by [@fernandofranca](https://github.com/fernandofranca)

- Updated dependencies [[`c8df2cd`](https://github.com/justeattakeaway/pie/commit/c8df2cdcd5a19296321b008d9a1284176d6c8855)]:
  - @justeattakeaway/pie-spinner@1.2.3

## 1.6.3

### Patch Changes

- Updated dependencies [[`ab8d2e0`](https://github.com/justeattakeaway/pie/commit/ab8d2e08305131ec6f8dfe9c4a1228dd91703254)]:
  - @justeattakeaway/pie-spinner@1.2.2

## 1.6.2

### Patch Changes

- Updated dependencies [[`8866307`](https://github.com/justeattakeaway/pie/commit/8866307deed67e698088e731bb87e5e6db45f0e3)]:
  - @justeattakeaway/pie-webc-core@1.0.0
  - @justeattakeaway/pie-spinner@1.2.1

## 1.6.1

### Patch Changes

- [Added] - Overview component overview pages to storybok app and updated component readme files ([#2372](https://github.com/justeattakeaway/pie/pull/2372)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 1.6.0

### Minor Changes

- [Changed] - Use lit customElement decorator ([#2286](https://github.com/justeattakeaway/pie/pull/2286)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- [Changed] - Added more information to component readme files and imported into Storybook overview page ([#2369](https://github.com/justeattakeaway/pie/pull/2369)) by [@jamieomaguire](https://github.com/jamieomaguire)

- Updated dependencies [[`07b8fca`](https://github.com/justeattakeaway/pie/commit/07b8fca26662f794e8e5f6137b1ee7c7f755f6b0), [`07b8fca`](https://github.com/justeattakeaway/pie/commit/07b8fca26662f794e8e5f6137b1ee7c7f755f6b0)]:
  - @justeattakeaway/pie-webc-core@0.26.0
  - @justeattakeaway/pie-spinner@1.2.0

## 1.5.1

### Patch Changes

- [Changed] - use a centralised TS declaration file for common duplicated declares ([#2303](https://github.com/justeattakeaway/pie/pull/2303)) by [@jamieomaguire](https://github.com/jamieomaguire)

- Updated dependencies [[`edb0490`](https://github.com/justeattakeaway/pie/commit/edb049031b49a1d8a752c93db4cb164aa90eed3e)]:
  - @justeattakeaway/pie-webc-core@0.25.1
  - @justeattakeaway/pie-spinner@1.1.1

## 1.5.0

### Minor Changes

- [Changed] - Add a v property to all components using vite to bake the version number into the code ([#2301](https://github.com/justeattakeaway/pie/pull/2301)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`87e902f`](https://github.com/justeattakeaway/pie/commit/87e902f4995af214770200e430eaec2bad7d21b3)]:
  - @justeattakeaway/pie-webc-core@0.25.0
  - @justeattakeaway/pie-spinner@1.1.0

## 1.4.0

### Minor Changes

- [Added] - primary-alternative variant to buttons ([#2249](https://github.com/justeattakeaway/pie/pull/2249)) by [@raoufswe](https://github.com/raoufswe)

## 1.3.1

### Patch Changes

- [Added] - repository and homepage references to packages ([#2246](https://github.com/justeattakeaway/pie/pull/2246)) by [@ashleynolan](https://github.com/ashleynolan)

- Updated dependencies [[`46ebcee`](https://github.com/justeattakeaway/pie/commit/46ebceec9e0a16f9b4663daa72091abf687e839f)]:
  - @justeattakeaway/pie-spinner@1.0.1

## 1.3.0

### Minor Changes

- [Changed] - active and hover styles to support dark mode ([#2230](https://github.com/justeattakeaway/pie/pull/2230)) by [@dandel10n](https://github.com/dandel10n)

## 1.2.0

### Minor Changes

- [Changed] - Update styling for dark mode ([#2182](https://github.com/justeattakeaway/pie/pull/2182)) by [@xander-marjoram](https://github.com/xander-marjoram)

## 1.1.0

### Minor Changes

- [Changed] - Styling allowing for text-overflow in buttons ([#1089](https://github.com/justeattakeaway/pie/pull/1089)) by [@ashleynolan](https://github.com/ashleynolan)

- [Changed] - enabled text wrapping onto multiple lines for all button types ([#1089](https://github.com/justeattakeaway/pie/pull/1089)) by [@ashleynolan](https://github.com/ashleynolan)

## 1.0.0

### Major Changes

- [Changed] - Set package version to stable/first major version ([#2030](https://github.com/justeattakeaway/pie/pull/2030)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`7df4bd2ff`](https://github.com/justeattakeaway/pie/commit/7df4bd2ffd332dcd8c01f1825beb22bd316ec13f)]:
  - @justeattakeaway/pie-spinner@1.0.0

## 0.49.4

### Patch Changes

- Updated dependencies [[`8d03ebaae`](https://github.com/justeattakeaway/pie/commit/8d03ebaae477b6a68a7d2af53224c05e787c7f4f)]:
  - @justeattakeaway/pie-spinner@0.7.3

## 0.49.3

### Patch Changes

- [Fixed] - Imports to align with new linting rule ([#1622](https://github.com/justeattakeaway/pie/pull/1622)) by [@xander-marjoram](https://github.com/xander-marjoram)

  [Removed] - Empty lines at the start of some files

- Updated dependencies [[`efb35af66`](https://github.com/justeattakeaway/pie/commit/efb35af6604ca86d0b39ec01421a376050698edf)]:
  - @justeattakeaway/pie-webc-core@0.24.2
  - @justeattakeaway/pie-spinner@0.7.2

## 0.49.2

### Patch Changes

- Updated dependencies [[`b14535438`](https://github.com/justeattakeaway/pie/commit/b14535438da533aeb9a5520c2a239203dafb0c9a)]:
  - @justeattakeaway/pie-webc-core@0.24.1
  - @justeattakeaway/pie-spinner@0.7.1

## 0.49.1

### Patch Changes

- [Changed] - small type updates ([#1762](https://github.com/justeattakeaway/pie/pull/1762)) by [@xander-marjoram](https://github.com/xander-marjoram)

- Updated dependencies [[`e99674628`](https://github.com/justeattakeaway/pie/commit/e99674628547f4603663e36634c8f04a4757bdc7)]:
  - @justeattakeaway/pie-spinner@0.7.0

## 0.49.0

### Minor Changes

- [Added] - tag prop which lets the button render as an anchor tag ([#1703](https://github.com/justeattakeaway/pie/pull/1703)) by [@xander-marjoram](https://github.com/xander-marjoram)

  [Added] - `href`, `rel` and `target` props which can be passed to the anchor element

## 0.48.1

### Patch Changes

- [Added] - pie-css as a dev dependency ([#1667](https://github.com/justeattakeaway/pie/pull/1667)) by [@xander-marjoram](https://github.com/xander-marjoram)

  [Changed] - updated component generator

- Updated dependencies [[`b32bf5d25`](https://github.com/justeattakeaway/pie/commit/b32bf5d257bb87da130194a9fe2ddf3ec93bced9)]:
  - @justeattakeaway/pie-spinner@0.6.7

## 0.48.0

### Minor Changes

- [Changed] - Styles now use classmap ([#1587](https://github.com/justeattakeaway/pie/pull/1587)) by [@ashleynolan](https://github.com/ashleynolan)

  [Fixed] - Fixed background colour when button is in `xsmall` or `small` size and responsive mode is true, where the bg-color wasn't updating to orange as required

## 0.47.8

### Patch Changes

- [Changed] - Update default props generic helper type to include all props by default ([#1582](https://github.com/justeattakeaway/pie/pull/1582)) by [@xander-marjoram](https://github.com/xander-marjoram)

  [Changed] - Naming of generic type
  [Added] - JSDoc comment

- Updated dependencies [[`ff65968f6`](https://github.com/justeattakeaway/pie/commit/ff65968f61ef9c998662416f72c1b9999567d9f7)]:
  - @justeattakeaway/pie-webc-core@0.24.0
  - @justeattakeaway/pie-spinner@0.6.6

## 0.47.7

### Patch Changes

- [Changed] - Point to updated component page link in docs site from readme file ([#1548](https://github.com/justeattakeaway/pie/pull/1548)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.47.6

### Patch Changes

- [Changed] - Update `element-internals-polyfill` to v1.3.11 ([#1452](https://github.com/justeattakeaway/pie/pull/1452)) by [@xander-marjoram](https://github.com/xander-marjoram)

## 0.47.5

### Patch Changes

- [Changed] - components to use a single source of truth for props default values ([#1451](https://github.com/justeattakeaway/pie/pull/1451)) by [@fernandofranca](https://github.com/fernandofranca)

- Updated dependencies [[`bfb142f84`](https://github.com/justeattakeaway/pie/commit/bfb142f848a06a8ac6662b300289e34eb22bb6bd), [`bfb142f84`](https://github.com/justeattakeaway/pie/commit/bfb142f848a06a8ac6662b300289e34eb22bb6bd)]:
  - @justeattakeaway/pie-webc-core@0.23.0
  - @justeattakeaway/pie-spinner@0.6.5

## 0.47.4

### Patch Changes

- Updated dependencies [[`ab5cad99b`](https://github.com/justeattakeaway/pie/commit/ab5cad99bd66e4bd37804b6173bedc37217592d8)]:
  - @justeattakeaway/pie-webc-core@0.22.0
  - @justeattakeaway/pie-spinner@0.6.4

## 0.47.3

### Patch Changes

- [Removed] - Unneeded `bundledJetDeps` array (patch versions are required because pie-components-config is a dev dependency) ([#1378](https://github.com/justeattakeaway/pie/pull/1378)) by [@xander-marjoram](https://github.com/xander-marjoram)

- Updated dependencies [[`9bdd9c947`](https://github.com/justeattakeaway/pie/commit/9bdd9c947110688f509140bfa480dbe8d7770ff9)]:
  - @justeattakeaway/pie-spinner@0.6.3
  - @justeattakeaway/pie-webc-core@0.21.1

## 0.47.2

### Patch Changes

- Updated dependencies [[`1086464e8`](https://github.com/justeattakeaway/pie/commit/1086464e86fbce635f4a30783b0c145b7f5854e3)]:
  - @justeattakeaway/pie-webc-core@0.21.0
  - @justeattakeaway/pie-spinner@0.6.2

## 0.47.1

### Patch Changes

- [Added] - pieMetadata object to component package.json files with a componentStatus property to query when needing the current component status ([#1361](https://github.com/justeattakeaway/pie/pull/1361)) by [@jamieomaguire](https://github.com/jamieomaguire)

- Updated dependencies [[`a7495cba5`](https://github.com/justeattakeaway/pie/commit/a7495cba55203b5dea71e9c51d50cb04fe4bb759)]:
  - @justeattakeaway/pie-spinner@0.6.1

## 0.47.0

### Minor Changes

- [Changed] - Update tsconfig target to es2021 ([#1341](https://github.com/justeattakeaway/pie/pull/1341)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`130f1aaa3`](https://github.com/justeattakeaway/pie/commit/130f1aaa32ccd464b213febf75dd147e6b8aecc3)]:
  - @justeattakeaway/pie-spinner@0.6.0
  - @justeattakeaway/pie-webc-core@0.20.0

## 0.46.0

### Minor Changes

- [Changed] - Use pie-design-tokens v6 ([#1335](https://github.com/justeattakeaway/pie/pull/1335)) by [@xander-marjoram](https://github.com/xander-marjoram)

  [Changed] - Replace uses of `font-interactive-m` with `font-interactive-l`

## 0.45.6

### Patch Changes

- [Removed] - box-sizing definition (it comes from pie-css instead) ([#1281](https://github.com/justeattakeaway/pie/pull/1281)) by [@xander-marjoram](https://github.com/xander-marjoram)

- [Added] - pie-css import to playwright/index.html ([#1281](https://github.com/justeattakeaway/pie/pull/1281)) by [@xander-marjoram](https://github.com/xander-marjoram)

- Updated dependencies [[`b91297ea3`](https://github.com/justeattakeaway/pie/commit/b91297ea312cb668301b6fa01790371dcf63d830), [`2c85aecb9`](https://github.com/justeattakeaway/pie/commit/2c85aecb9da3989c5a3111a140a87be33d441094), [`2c85aecb9`](https://github.com/justeattakeaway/pie/commit/2c85aecb9da3989c5a3111a140a87be33d441094)]:
  - @justeattakeaway/pie-webc-core@0.19.1
  - @justeattakeaway/pie-spinner@0.5.5

## 0.45.5

### Patch Changes

- Updated dependencies [[`4f89146dc`](https://github.com/justeattakeaway/pie/commit/4f89146dc83c7eb72cecc0b83be6d718aa395ae1)]:
  - @justeattakeaway/pie-webc-core@0.19.0
  - @justeattakeaway/pie-spinner@0.5.4

## 0.45.4

### Patch Changes

- Updated dependencies [[`86791bd11`](https://github.com/justeattakeaway/pie/commit/86791bd11b7b5e53f171b212699831a79ec4e2d2)]:
  - @justeattakeaway/pie-webc-core@0.18.0
  - @justeattakeaway/pie-spinner@0.5.3

## 0.45.3

### Patch Changes

- [Changed] - replaces inline icon in visual tests with pie-icon-webc ([#1149](https://github.com/justeattakeaway/pie/pull/1149)) by [@dandel10n](https://github.com/dandel10n)

## 0.45.2

### Patch Changes

- Updated dependencies [[`365681462`](https://github.com/justeattakeaway/pie/commit/3656814623c74dbe49a25c894292d4621697ec7c)]:
  - @justeattakeaway/pie-spinner@0.5.2

## 0.45.1

### Patch Changes

- [Changed] - Updated dependency `element-internals-polyfill@1.3.10` from `1.3.9` ([#1130](https://github.com/justeattakeaway/pie/pull/1130)) by [@renovate](https://github.com/apps/renovate)

- [Removed] - custom-elements.json not needed in source control ([#1181](https://github.com/justeattakeaway/pie/pull/1181)) by [@ashleynolan](https://github.com/ashleynolan)

- Updated dependencies [[`2763c522a`](https://github.com/justeattakeaway/pie/commit/2763c522a9d8df376c0353c3ba8db5dbf9410c08), [`515438272`](https://github.com/justeattakeaway/pie/commit/5154382729aee39ce38fe98a8b65791ba2f79187)]:
  - @justeattakeaway/pie-webc-core@0.17.1
  - @justeattakeaway/pie-spinner@0.5.1

## 0.45.0

### Minor Changes

- [Added] - React base TypeScript types ([#1164](https://github.com/justeattakeaway/pie/pull/1164)) by [@fernandofranca](https://github.com/fernandofranca)

  [Changed] - set optional props as optional

### Patch Changes

- Updated dependencies [[`918593afd`](https://github.com/justeattakeaway/pie/commit/918593afd939e8c911542235a5d861680ceba2d0), [`24be8ac1a`](https://github.com/justeattakeaway/pie/commit/24be8ac1a5b5113b94c1971b9a59713fbaf86be5)]:
  - @justeattakeaway/pie-webc-core@0.17.0
  - @justeattakeaway/pie-spinner@0.5.0

## 0.44.0

### Minor Changes

- [Changed] - Added `@justeattakeaway/pie-wrapper-react` as a devDependency as `build` now relies on the publish `add-react-wrapper` executable ([#1144](https://github.com/justeattakeaway/pie/pull/1144)) by [@siggerzz](https://github.com/siggerzz)

- [Added] - Add new `create:manifest` script to create `custom-elements.json` in the components root directory. ([#1144](https://github.com/justeattakeaway/pie/pull/1144)) by [@siggerzz](https://github.com/siggerzz)

  [Added] - `custom-elements-manifest.config.mjs`.
  [Changed] - `package.json` to correctly export the produced `custom-elements.json`.

### Patch Changes

- Updated dependencies [[`320ee9d4b`](https://github.com/justeattakeaway/pie/commit/320ee9d4b53df60d2e69256c5a64c7abfbfbae16), [`4c65a8176`](https://github.com/justeattakeaway/pie/commit/4c65a8176273f3883dc2be2d0c8a33aef56f8993), [`4c65a8176`](https://github.com/justeattakeaway/pie/commit/4c65a8176273f3883dc2be2d0c8a33aef56f8993), [`320ee9d4b`](https://github.com/justeattakeaway/pie/commit/320ee9d4b53df60d2e69256c5a64c7abfbfbae16)]:
  - @justeattakeaway/pie-webc-core@0.16.0
  - @justeattakeaway/pie-spinner@0.4.0

## 0.43.0

### Minor Changes

- [Changed] - Use new FormControlMixin in `pie-button` and remove old form association code ([#1143](https://github.com/justeattakeaway/pie/pull/1143)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Removed] - getShadowElementStylePropValues function from button component test to pie-webc-testing helpers ([#1123](https://github.com/justeattakeaway/pie/pull/1123)) by [@dandel10n](https://github.com/dandel10n)

### Patch Changes

- Updated dependencies [[`687bdd904`](https://github.com/justeattakeaway/pie/commit/687bdd90475fef58a492c980a7f7d9261ee94eb9)]:
  - @justeattakeaway/pie-webc-core@0.15.0
  - @justeattakeaway/pie-spinner@0.3.3

## 0.42.1

### Patch Changes

- [Fixed] - Button mount re-added to visual tests to fix visual regressions ([#1140](https://github.com/justeattakeaway/pie/pull/1140)) by [@ashleynolan](https://github.com/ashleynolan)

- Updated dependencies [[`c4b78bf9a`](https://github.com/justeattakeaway/pie/commit/c4b78bf9a42e165c8feed20197fbe7d5875a9dd4), [`c4b78bf9a`](https://github.com/justeattakeaway/pie/commit/c4b78bf9a42e165c8feed20197fbe7d5875a9dd4)]:
  - @justeattakeaway/pie-webc-core@0.14.0
  - @justeattakeaway/pie-spinner@0.3.2

## 0.42.0

### Minor Changes

- [Changed] - README to link directly to documentation site ([#1126](https://github.com/justeattakeaway/pie/pull/1126)) by [@LTurns](https://github.com/LTurns)

### Patch Changes

- [Changed] - `--btn-icon-display` and `--btn-icon-size` to `--icon-display-override` and `--icon-size-override` variables ([#1127](https://github.com/justeattakeaway/pie/pull/1127)) by [@dandel10n](https://github.com/dandel10n)

- [Fixed] - Add missing closing bracket for tag ([#1109](https://github.com/justeattakeaway/pie/pull/1109)) by [@xander-marjoram](https://github.com/xander-marjoram)

## 0.41.1

### Patch Changes

- [Fixed] - Removed border when outline-inverse is in disabled state ([#1088](https://github.com/justeattakeaway/pie/pull/1088)) by [@ashleynolan](https://github.com/ashleynolan)

## 0.41.0

### Minor Changes

- [Changed] - Disabled button to use the secondary variant of the spinner for all with the exception of ghost inverse ([#1057](https://github.com/justeattakeaway/pie/pull/1057)) by [@raoufswe](https://github.com/raoufswe)

## 0.40.2

### Patch Changes

- [Changed] - bump dependency `element-internals-polyfill@1.3.9` ([#1063](https://github.com/justeattakeaway/pie/pull/1063)) by [@renovate](https://github.com/apps/renovate)

## 0.40.1

### Patch Changes

- Updated dependencies [[`9a3a1db82`](https://github.com/justeattakeaway/pie/commit/9a3a1db82ffd69e9583721b703cd85ac1d34e1f3), [`9a3a1db82`](https://github.com/justeattakeaway/pie/commit/9a3a1db82ffd69e9583721b703cd85ac1d34e1f3)]:
  - @justeattakeaway/pie-webc-core@0.13.0
  - @justeattakeaway/pie-spinner@0.3.1

## 0.40.0

### Minor Changes

- [Changed] - spinner sizes should be fully spelt out such as large not l ([#1036](https://github.com/justeattakeaway/pie/pull/1036)) by [@siggerzz](https://github.com/siggerzz)

### Patch Changes

- Updated dependencies [[`10cf54269`](https://github.com/justeattakeaway/pie/commit/10cf542691f18bc4a93e84e2045985e14efc6330)]:
  - @justeattakeaway/pie-spinner@0.3.0

## 0.39.1

### Patch Changes

- Updated dependencies [[`afb4b53b9`](https://github.com/justeattakeaway/pie/commit/afb4b53b94c016116155f81054778df3b856b8f4)]:
  - @justeattakeaway/pie-webc-core@0.12.0
  - @justeattakeaway/pie-spinner@0.2.2

## 0.39.1-next.0

### Patch Changes

- Updated dependencies [[`fdd981eb7`](https://github.com/justeattakeaway/pie/commit/fdd981eb739db0ff1eda27f56f3a4eca97f34652)]:
  - @justeattakeaway/pie-webc-core@0.12.0-next.0
  - @justeattakeaway/pie-spinner@0.2.2-next.0

## 0.39.0

### Minor Changes

- [Added] - `isResponsive` and `responsiveSize` prop ([#986](https://github.com/justeattakeaway/pie/pull/986)) by [@fernandofranca](https://github.com/fernandofranca)

## 0.38.0

### Minor Changes

- [Changed] - inverse button hover & active states added ([#992](https://github.com/justeattakeaway/pie/pull/992)) by [@ashleynolan](https://github.com/ashleynolan)

## 0.37.1

### Patch Changes

- [Changed] - Allow more specific overrides in vite config ([#980](https://github.com/justeattakeaway/pie/pull/980)) by [@xander-marjoram](https://github.com/xander-marjoram)

  [Changed] - Component dependencies are the only JET packages that should be marked as external

## 0.37.0

### Minor Changes

- [Changed] - reuse pie-spinner in pie-button ([#958](https://github.com/justeattakeaway/pie/pull/958)) by [@raoufswe](https://github.com/raoufswe)

## 0.36.1

### Patch Changes

- [Changed] - Add missing imports for dependent components ([#949](https://github.com/justeattakeaway/pie/pull/949)) by [@xander-marjoram](https://github.com/xander-marjoram)

  [Changed] - Update component import section of READMEs

## 0.36.0

### Minor Changes

- [Added] - Functionality to ensure pressing enter when in a form using a pie-button will trigger a form submit ([#935](https://github.com/justeattakeaway/pie/pull/935)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - `isLoading` prop to `pie-icon-button` ([#953](https://github.com/justeattakeaway/pie/pull/953)) by [@raoufswe](https://github.com/raoufswe)

  [Added] - `visually-hidden` mixin to `pie-css` and use it in components when needed
  [Added] - `button-interactive-states` mixin to use in `pie-icon-button` and `pie-button`

## 0.35.0

### Minor Changes

- [Removed] - pie-monorepo specific content from Web Component READMES ([#904](https://github.com/justeattakeaway/pie/pull/904)) by [@LTurns](https://github.com/LTurns)

## 0.34.0

### Minor Changes

- [Fixed] - Set explicit height and fix xsmall and small bg colors ([#909](https://github.com/justeattakeaway/pie/pull/909)) by [@ashleynolan](https://github.com/ashleynolan)

## 0.33.0

### Minor Changes

- [Added] - @tagname jsdoc comment to top of component class and use new defineCustomElement function to define the components ([#905](https://github.com/justeattakeaway/pie/pull/905)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.32.0

### Minor Changes

- [Added] - Native form submit and reset handling logic to pie-button ([#877](https://github.com/justeattakeaway/pie/pull/877)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.31.0

### Minor Changes

- [Fixed] - License removed from packages ([#869](https://github.com/justeattakeaway/pie/pull/869)) by [@kevinrodrigues](https://github.com/kevinrodrigues)

## 0.30.0

### Minor Changes

- [Added] - set sideEffects package.json property to correctly communicate to bundlers such as webpack that js files in the component dist folders contain side effects and should therefore not be treeshaken when the entire library is imported. [Reference](https://cube.dev/blog/how-to-build-tree-shakeable-javascript-libraries) ([#854](https://github.com/justeattakeaway/pie/pull/854)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- [Changed] - Align author field for all packages ([#852](https://github.com/justeattakeaway/pie/pull/852)) by [@xander-marjoram](https://github.com/xander-marjoram)

## 0.29.0

### Minor Changes

- [Changed] - Use pie-css to handle focus styling ([#836](https://github.com/justeattakeaway/pie/pull/836)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.28.1

### Patch Changes

- [Changed] - add missing peer dependencies ([#784](https://github.com/justeattakeaway/pie/pull/784)) by [@siggerzz](https://github.com/siggerzz)

  [Changed] - update packages, including `@babel/core` and `@justeat/pie-design-tokens`

## 0.28.0

### Minor Changes

- [Fixed] - transparency mode added to hsl mixin for ghost and outline buttons ([#778](https://github.com/justeattakeaway/pie/pull/778)) by [@ashleynolan](https://github.com/ashleynolan)

## 0.27.0

### Minor Changes

- [Changed] - allow one icon to be set ([#764](https://github.com/justeattakeaway/pie/pull/764)) by [@raoufswe](https://github.com/raoufswe)

  [Fixed] - icon should sit next to the text when isFullWidth is true

  [Fixed] - icon should not be visible when isLoading is true

## 0.26.0

### Minor Changes

- [Added] vite config setting to exclude react from wrapper. ([#732](https://github.com/justeattakeaway/pie/pull/732)) by [@kevinrodrigues](https://github.com/kevinrodrigues)

- [Added] - outline-inverse variant for pie-button ([#752](https://github.com/justeattakeaway/pie/pull/752)) by [@raoufswe](https://github.com/raoufswe)

## 0.25.0

### Minor Changes

- [Updated] - Export all of `defs.ts` file from component `index.ts` files ([#722](https://github.com/justeattakeaway/pie/pull/722)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.24.1

### Patch Changes

- [Changed] - use latest pie-design-tokens ([#716](https://github.com/justeattakeaway/pie/pull/716)) by [@xander-marjoram](https://github.com/xander-marjoram)

## 0.24.0

### Minor Changes

- [Added] - destructive and destructive-ghost button variants ([#686](https://github.com/justeattakeaway/pie/pull/686)) by [@xander-marjoram](https://github.com/xander-marjoram)

  [Fixed] - hover and active colours for ghost-inverse variant
  [Added] - mixin for reassigning button spinner HSL custom properties

- [Added] - `font-size` function added & tests ([#681](https://github.com/justeattakeaway/pie/pull/681)) by [@ashleynolan](https://github.com/ashleynolan)

  [Added] - adding pie-css to pie-button

### Patch Changes

- [Changed] - use latest pie-design-tokens ([#694](https://github.com/justeattakeaway/pie/pull/694)) by [@xander-marjoram](https://github.com/xander-marjoram)

## 0.23.0

### Minor Changes

- [Added] - axe builder to be shared as a base instance across broswer accessibility tests ([#669](https://github.com/justeattakeaway/pie/pull/669)) by [@raoufswe](https://github.com/raoufswe)

## 0.22.0

### Minor Changes

- [Fixed] - Prevent tree-shaking of components in storybook ([#667](https://github.com/justeattakeaway/pie/pull/667)) by [@xander-marjoram](https://github.com/xander-marjoram)

  [Removed] - Built webc icons from source control
  [Added] - Type declaration files for components
  [Added] - Types for pie-icons
  [Added] - TS version of pie-icons-configs/config.js (Will be used after DSW-1025)
  [Added] - Webc icon tests for width, height and base classes
  [Changed] - Update pie-icons-webc build to generate a slightly different template for regular and large icons (using different types, etc.)
  [Changed] - Update pie-icons-webc rollup config to remove commonjs build
  [Changed] - Use `just-kebab-case` and `just-pascal-case` instead of `kebab-case` and `pascal-case` to simplify usage (and they're more recently maintained)

## 0.21.0

### Minor Changes

- [Changed] - Add js/ts linting and fix errors ([#653](https://github.com/justeattakeaway/pie/pull/653)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.20.0

### Minor Changes

- [Added] - Slots for leading and trailing icons ([#634](https://github.com/justeattakeaway/pie/pull/634)) by [@ashleynolan](https://github.com/ashleynolan)

## 0.19.0

### Minor Changes

- [Added] - pie-button loading state ([#603](https://github.com/justeattakeaway/pie/pull/603)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.18.0

### Minor Changes

- [Added] - inverse and ghost-inverse variants to pie-button ([#596](https://github.com/justeattakeaway/pie/pull/596)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Changed] - Set all component props to public ([#597](https://github.com/justeattakeaway/pie/pull/597)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.17.0

### Minor Changes

- [Changed] - Styles updated to fully match design updates ([#581](https://github.com/justeattakeaway/pie/pull/581)) by [@ashleynolan](https://github.com/ashleynolan)

  - Focus styles have been updated to the new style
  - Padding, font-size and line-heights adjusted inline with designs
  - Outline button text colour updated from `color-content-interactive-tertiary` to `color-content-interactive-secondary`
  - Primary buttons at `xsmall` and `small-productive` now have darker background
  - `ghost` variant background colour changed to `transparent` (rather than #fff)

## 0.16.1

### Patch Changes

- [Changed] - Updated defs to use different array type syntax ([#566](https://github.com/justeattakeaway/pie/pull/566)) by [@ashleynolan](https://github.com/ashleynolan)

## 0.16.0

### Minor Changes

- [Updated] - enum types to string union types to string union types ([#508](https://github.com/justeattakeaway/pie/pull/508)) by [@FayeCarter](https://github.com/FayeCarter)

## 0.15.0

### Minor Changes

- [Changed] - Refactor visual tests to have labels showing props ([#519](https://github.com/justeattakeaway/pie/pull/519)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Changed] - use prop variant helper for simpler and more extensive visual tests ([#499](https://github.com/justeattakeaway/pie/pull/499)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Changed] - moved pie-webc-core dependency to devDependencies in each component ([#499](https://github.com/justeattakeaway/pie/pull/499)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - Additional notes on visual tests and environment variables ([#525](https://github.com/justeattakeaway/pie/pull/525)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] Read me percy config examples ([#529](https://github.com/justeattakeaway/pie/pull/529)) by [@kevinrodrigues](https://github.com/kevinrodrigues)

### Patch Changes

- [Changed] - Use `componentSelector` to define the custom element ([#530](https://github.com/justeattakeaway/pie/pull/530)) by [@raoufswe](https://github.com/raoufswe)

## 0.14.0

### Minor Changes

- [Changed] - customElement.define parameter to string ([#507](https://github.com/justeattakeaway/pie/pull/507)) by [@LTurns](https://github.com/LTurns)

- [Fixed] – Encapsulated styles and removed reflect ([#507](https://github.com/justeattakeaway/pie/pull/507)) by [@LTurns](https://github.com/LTurns)

## 0.13.0

### Minor Changes

- [Changed] - Build script to include generating react wrapper ([#426](https://github.com/justeattakeaway/pie/pull/426)) by [@LTurns](https://github.com/LTurns)

- [Changed] - Deleted old prop validation decorator to replace with shared one from the core package ([#491](https://github.com/justeattakeaway/pie/pull/491)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Changed] - Changed styles to use CSS Custom Props and host attrs ([#482](https://github.com/justeattakeaway/pie/pull/482)) by [@ashleynolan](https://github.com/ashleynolan)

### Patch Changes

- [Added] - Missing `test:ci` scripts to package.json ([#492](https://github.com/justeattakeaway/pie/pull/492)) by [@siggerzz](https://github.com/siggerzz)

- [Fixed] - Resolved TS Build errors ([#482](https://github.com/justeattakeaway/pie/pull/482)) by [@ashleynolan](https://github.com/ashleynolan)

- [Updated] - components to use the shared configurations ([#487](https://github.com/justeattakeaway/pie/pull/487)) by [@fernandofranca](https://github.com/fernandofranca)

- Updated dependencies [[`090354733`](https://github.com/justeattakeaway/pie/commit/090354733f24f0aa52ce287db7f8d13648414150)]:
  - @justeattakeaway/pie-webc-core@0.2.0

## 0.12.2

### Patch Changes

- Updated dependencies [[`1f79d9d1a`](https://github.com/justeattakeaway/pie/commit/1f79d9d1a6fe9160b244e82d956290136b87187b)]:
  - @justeattakeaway/pie-webc-core@0.1.0

## 0.12.1

### Patch Changes

- [Changed] - Added missing newline at the end of tsconfig.json ([#439](https://github.com/justeattakeaway/pie/pull/439)) by [@fernandofranca](https://github.com/fernandofranca)

  [Changed] - Updated README.md
  [Removed] - Removed npm `dev` script

## 0.12.0

### Minor Changes

- [Changed] - extended readme file to mention props, events and enum exports ([#434](https://github.com/justeattakeaway/pie/pull/434)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Changed] - Prevent hover and active status on disabled btns and change outline to border for safari support ([#434](https://github.com/justeattakeaway/pie/pull/434)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Removed] - custom event handler and updated tests accordingly ([#434](https://github.com/justeattakeaway/pie/pull/434)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - isFullWidth prop to button ([#434](https://github.com/justeattakeaway/pie/pull/434)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.11.0

### Minor Changes

- [Changed] - Improved readme files ([#418](https://github.com/justeattakeaway/pie/pull/418)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Changed] - Refactor SCSS to reduce duplication ([#416](https://github.com/justeattakeaway/pie/pull/416)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Changed] - Copy playwright projects from monorepo root ([#416](https://github.com/justeattakeaway/pie/pull/416)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Changed] - Split small size into expressive and productive ([#416](https://github.com/justeattakeaway/pie/pull/416)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- [Removed] the custom decorator and uses the native `customElement` decorator instead ([#417](https://github.com/justeattakeaway/pie/pull/417)) by [@fernandofranca](https://github.com/fernandofranca)

## 0.10.2

### Patch Changes

- [Added] Declare global statement back in. ([#393](https://github.com/justeattakeaway/pie/pull/393)) by [@kevinrodrigues](https://github.com/kevinrodrigues)

## 0.10.1

### Patch Changes

- [Fixed] - Added module entry for component ([#378](https://github.com/justeattakeaway/pie/pull/378)) by [@ashleynolan](https://github.com/ashleynolan)

## 0.10.0

### Minor Changes

- [Removed] Global declare statement ([#371](https://github.com/justeattakeaway/pie/pull/371)) by [@kevinrodrigues](https://github.com/kevinrodrigues)

## 0.9.0

### Minor Changes

- [Added] - HTMLElementTagNameMap entry for pie-button element ([#364](https://github.com/justeattakeaway/pie/pull/364)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - Slot functionality to pie-button component and associated SB and example app integrations ([#364](https://github.com/justeattakeaway/pie/pull/364)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.8.0

### Minor Changes

- [Updated] - Register approach for button web component ([#346](https://github.com/justeattakeaway/pie/pull/346)) by [@fernandofranca](https://github.com/fernandofranca)

  [Added] - "types" field in package.json for better DX and IDE TypesScript support
  [Updated] - Provide Vite settings for generating TypeScript declaration files during build

## 0.7.0

### Minor Changes

- [Updated] button to handle custom events ([#309](https://github.com/justeattakeaway/pie/pull/309)) by [@FayeCarter](https://github.com/FayeCarter)

### Patch Changes

- Add missing Volta settings to package.json ([#322](https://github.com/justeattakeaway/pie/pull/322)) by [@fernandofranca](https://github.com/fernandofranca)

## 0.6.1

### Patch Changes

- [Added] `watch` script in `package.json` ([#233](https://github.com/justeattakeaway/pie/pull/233)) by [@LTurns](https://github.com/LTurns)

  [Added] README content for `yarn watch` script

## 0.6.0

### Minor Changes

- [Added] - state styling to button (focus/hover/active/disabled) ([#234](https://github.com/justeattakeaway/pie/pull/234)) by [@raoufswe](https://github.com/raoufswe)

## 0.5.1

### Patch Changes

- [Changed] - Replaced hard-coded font values with scss variables ([#226](https://github.com/justeattakeaway/pie/pull/226)) by [@LTurns](https://github.com/LTurns)

## 0.5.0

### Minor Changes

- [Changed] - Bring button styles into the component ([#178](https://github.com/justeattakeaway/pie/pull/178)) by [@xander-marjoram](https://github.com/xander-marjoram)

- [Added] - Size property to pie-button component ([#178](https://github.com/justeattakeaway/pie/pull/178)) by [@xander-marjoram](https://github.com/xander-marjoram)

- [Removed] - index.html file in favour of Storybook ([#178](https://github.com/justeattakeaway/pie/pull/178)) by [@xander-marjoram](https://github.com/xander-marjoram)

## 0.4.0

### Minor Changes

- [Changed] - Set TSconfig target to ES6 to allow modern syntax such as property accessors ([#171](https://github.com/justeattakeaway/pie/pull/171)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] Create decorator for validating property values ([#171](https://github.com/justeattakeaway/pie/pull/171)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - `variant` property to decide how we style the button ([#171](https://github.com/justeattakeaway/pie/pull/171)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - Lit `classmap` directive to handle conditional css class logic and rendering ([#171](https://github.com/justeattakeaway/pie/pull/171)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Changed] - Refactored props to include validation based on enums and add console errors for invalid values ([#171](https://github.com/justeattakeaway/pie/pull/171)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Changed] - Renamed `actionType` property to `type` ([#171](https://github.com/justeattakeaway/pie/pull/171)) by [@jamieomaguire](https://github.com/jamieomaguire)

The format is based on [Keep a Changelog](http://keepachangelog.com/en/1.0.0/)
and this project adheres to [Semantic Versioning](http://semver.org/spec/v2.0.0.html).

## v0.3.0

_January 24, 2023_

### Added

- Button default styling (medium).
- JET font family to html file.

## v0.2.0

_January 23, 2023_

### Added

- `actionType` property mapped to `type` attribute.

## v0.1.0

_January 19, 2023_

### Added

- Basic button using Lit
- Initial TypeScript and Vite config
