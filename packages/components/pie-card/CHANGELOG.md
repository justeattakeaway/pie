# @justeattakeaway/pie-card

## 2.0.4

### Patch Changes

- Updated dependencies [[`97ecc27`](https://github.com/justeattakeaway/pie/commit/97ecc27a747230d538266dd6434ad784b4c7dc14), [`c852b19`](https://github.com/justeattakeaway/pie/commit/c852b196e3ce21cac1b729ffbc864903661c7030)]:
  - @justeattakeaway/pie-webc-core@22.2.0

## 2.0.3

### Patch Changes

- [Changed] - Published to npm with trusted publishing, so each version on npm shows the commit and workflow run that built it. ([#3373](https://github.com/justeattakeaway/pie/pull/3373)) by [@siggerzz](https://github.com/siggerzz)

- Updated dependencies [[`cf43f53`](https://github.com/justeattakeaway/pie/commit/cf43f5376a3851bd2f76383d6df73ac7ed1c8bbf)]:
  - @justeattakeaway/pie-webc-core@22.1.2

## 2.0.2

### Patch Changes

- Updated dependencies [[`a87d3ed`](https://github.com/justeattakeaway/pie/commit/a87d3ed3127dd7a79389b1edd9fdffc9076f46c2)]:
  - @justeattakeaway/pie-webc-core@22.1.1

## 2.0.1

### Patch Changes

- Updated dependencies [[`7dff68c`](https://github.com/justeattakeaway/pie/commit/7dff68ca731b7ad07387aa2da23ac51a8d030fb7)]:
  - @justeattakeaway/pie-webc-core@22.1.0

## 2.0.0

### Major Changes

- [Changed] - Clicks on slotted content now bubble to the `pie-card` host, matching native DOM behaviour. Slotted interactive controls that should not activate the card must call `event.stopPropagation()` in their click handler. ([#3279](https://github.com/justeattakeaway/pie/pull/3279)) by [@raoufswe](https://github.com/raoufswe)

  [Added] - `--card-overlay-z-index` CSS custom property. Consumers should add `z-index: calc(var(--card-overlay-z-index) + 1)` (plus `position: relative`) to interactive slotted children so they sit above the card overlay

  [Fixed] - `onClick` handlers on slotted interactive controls inside a `tag="button"` card did not fire in React, because the card stopped click propagation before React's delegated root listener

## 1.2.0

### Minor Changes

- [Added] - `--card-border-width`, `--card-border-color` and `--card-box-shadow` CSS custom properties ([#3268](https://github.com/justeattakeaway/pie/pull/3268)) by [@raoufswe](https://github.com/raoufswe)

  [Changed] - Renamed the `--pie-card-overlay-z-index` CSS custom property to `--card-overlay-z-index` for consistency with other components

## 1.1.0

### Minor Changes

- [Added] - New `description`, `haspopup` and `expanded` fields on the `aria` property of `pie-card`, rendered as `aria-description`, `aria-haspopup` and `aria-expanded` attributes on the card's interactive element, so a card can announce a description and whether it opens a popup or tracks an expanded state ([#3243](https://github.com/justeattakeaway/pie/pull/3243)) by [@jamieomaguire](https://github.com/jamieomaguire)

  [Added] - When `tag` is `"button"`, the card now renders an invisible overlay `<button>` covering its full surface and exposes a `--pie-card-overlay-z-index` CSS custom property (default `1`), so slotted interactive controls can sit above it with `z-index: calc(var(--pie-card-overlay-z-index) + 1)`; a native `click` event is emitted on the host when the card is activated, and clicks on raised slotted controls do not trigger it

  [Changed] - When `tag` is `"button"`, the card's internal element is now a real `<button>` overlay instead of a `div[role="button"]` wrapper, so the card keeps native button semantics (including Enter/Space keyboard activation, which previously did not work) and slotted content is no longer nested inside an interactive element

  [Fixed] - Keyboard activation (Enter/Space) did not trigger a click on the card when `tag` was `"button"`

## 1.0.1

### Patch Changes

- Updated dependencies [[`ed9fd36`](https://github.com/justeattakeaway/pie/commit/ed9fd3620fd4d43c672f8f8202bf3835683fb88e)]:
  - @justeattakeaway/pie-webc-core@22.0.1

## 1.0.0

### Major Changes

- [Changed] - Promoted pie-card component status from beta to stable ([#3201](https://github.com/justeattakeaway/pie/pull/3201)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@22.0.0

## 0.27.14

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@21.0.0

## 0.27.13

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@20.0.0

## 0.27.12

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@19.0.0

## 0.27.11

### Patch Changes

- Updated dependencies [[`dbe46d3`](https://github.com/justeattakeaway/pie/commit/dbe46d396da315065477f4418cf07b9136c6b4d6)]:
  - @justeattakeaway/pie-webc-core@18.1.0

## 0.27.10

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@18.0.0

## 0.27.9

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@17.0.0

## 0.27.8

### Patch Changes

- Updated dependencies [[`e9ef549`](https://github.com/justeattakeaway/pie/commit/e9ef54989cea1df4f77b9bb2923390318d00fa5e)]:
  - @justeattakeaway/pie-webc-core@16.1.1

## 0.27.7

### Patch Changes

- Updated dependencies [[`d7e5d5d`](https://github.com/justeattakeaway/pie/commit/d7e5d5d211be24a29cff33b077509d5cf4b6289b), [`d7e5d5d`](https://github.com/justeattakeaway/pie/commit/d7e5d5d211be24a29cff33b077509d5cf4b6289b)]:
  - @justeattakeaway/pie-webc-core@16.1.0

## 0.27.6

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@16.0.0

## 0.27.5

### Patch Changes

- Updated dependencies [[`1926dd6`](https://github.com/justeattakeaway/pie/commit/1926dd6a8e486dd8af9a532b8addb67a5c1cdc8b)]:
  - @justeattakeaway/pie-webc-core@15.1.0

## 0.27.4

### Patch Changes

- Updated dependencies [[`a320798`](https://github.com/justeattakeaway/pie/commit/a320798003252582e5c8360e8510a43cf74e3d36)]:
  - @justeattakeaway/pie-webc-core@15.0.1

## 0.27.3

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@15.0.0

## 0.27.2

### Patch Changes

- [Fixed] - enable hover only for devices that support it ([#2929](https://github.com/justeattakeaway/pie/pull/2929)) by [@fernandofranca](https://github.com/fernandofranca)

## 0.27.1

### Patch Changes

- [Changed] - script invocation patterns, replacing npx with yarn ([#2891](https://github.com/justeattakeaway/pie/pull/2891)) by [@fernandofranca](https://github.com/fernandofranca)

- Updated dependencies [[`383b940`](https://github.com/justeattakeaway/pie/commit/383b9408d880e6fcd3576a80a9fd2c42cd75bb9d)]:
  - @justeattakeaway/pie-webc-core@14.0.2

## 0.27.0

### Minor Changes

- [Fixed] - Ensure inner div inside pie-card will occupy the full height of the host element ([#2882](https://github.com/justeattakeaway/pie/pull/2882)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.26.24

### Patch Changes

- [Updated] - `@custom-elements-manifest/analyzer` to version that fixes issue with new version of TS - https://github.com/open-wc/custom-elements-manifest/blob/master/packages/analyzer/CHANGELOG.md#release-094 ([#2850](https://github.com/justeattakeaway/pie/pull/2850)) by [@siggerzz](https://github.com/siggerzz)

## 0.26.23

### Patch Changes

- [Updated] - custom-elements-manifest.config to use shared config from @justeattakeaway/pie-components-config ([#2826](https://github.com/justeattakeaway/pie/pull/2826)) by [@siggerzz](https://github.com/siggerzz)

## 0.26.22

### Patch Changes

- Updated dependencies [[`38e002f`](https://github.com/justeattakeaway/pie/commit/38e002fbf1be6f64c0937c93645adaf112bfeb77)]:
  - @justeattakeaway/pie-webc-core@14.0.1

## 0.26.21

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@14.0.0

## 0.26.20

### Patch Changes

- [Changed] - Refactored components to use clearer utility class modifiers such as is-loading, is-checked, has-error ([#2748](https://github.com/justeattakeaway/pie/pull/2748)) by [@jamieomaguire](https://github.com/jamieomaguire)

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@13.0.0

## 0.26.19

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@12.0.0

## 0.26.18

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@11.0.2

## 0.26.17

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@11.0.1

## 0.26.16

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@11.0.0

## 0.26.15

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@10.0.0

## 0.26.14

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@9.0.0

## 0.26.13

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@8.0.1

## 0.26.12

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@8.0.0

## 0.26.11

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@7.0.0

## 0.26.10

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@6.0.2

## 0.26.9

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@6.0.1

## 0.26.8

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@6.0.0

## 0.26.7

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@5.0.0

## 0.26.6

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@4.0.0

## 0.26.5

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@3.0.2

## 0.26.4

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@3.0.1

## 0.26.3

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@3.0.0

## 0.26.2

### Patch Changes

- Updated dependencies [[`6d7157b`](https://github.com/justeattakeaway/pie/commit/6d7157b6a2fb54f8136427c76220e5beaeee8575), [`e68681a`](https://github.com/justeattakeaway/pie/commit/e68681ac1b3242e88240a65446164522d048c26e)]:
  - @justeattakeaway/pie-webc-core@2.0.0

## 0.26.1

### Patch Changes

- Updated dependencies [[`afd39cf`](https://github.com/justeattakeaway/pie/commit/afd39cfd880f10fad92c2e2d8023dace26110229), [`afd39cf`](https://github.com/justeattakeaway/pie/commit/afd39cfd880f10fad92c2e2d8023dace26110229)]:
  - @justeattakeaway/pie-webc-core@1.1.0

## 0.26.0

### Minor Changes

- [Updated] - update components to use the new brand refresh elevation tokens ([#2504](https://github.com/justeattakeaway/pie/pull/2504)) by [@raoufswe](https://github.com/raoufswe)

## 0.25.5

### Patch Changes

- [Changed] - Add consistent git info and storybook url to package.json file ([#2443](https://github.com/justeattakeaway/pie/pull/2443)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.25.4

### Patch Changes

- [Fixed] display props for web components top level element ([#2403](https://github.com/justeattakeaway/pie/pull/2403)) by [@fernandofranca](https://github.com/fernandofranca)

## 0.25.3

### Patch Changes

- [Changed] - correct formatting in readme ([#2395](https://github.com/justeattakeaway/pie/pull/2395)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.25.2

### Patch Changes

- Updated dependencies [[`8866307`](https://github.com/justeattakeaway/pie/commit/8866307deed67e698088e731bb87e5e6db45f0e3)]:
  - @justeattakeaway/pie-webc-core@1.0.0

## 0.25.1

### Patch Changes

- [Added] - Overview component overview pages to storybok app and updated component readme files ([#2372](https://github.com/justeattakeaway/pie/pull/2372)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.25.0

### Minor Changes

- [Changed] - Use lit customElement decorator ([#2286](https://github.com/justeattakeaway/pie/pull/2286)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`07b8fca`](https://github.com/justeattakeaway/pie/commit/07b8fca26662f794e8e5f6137b1ee7c7f755f6b0)]:
  - @justeattakeaway/pie-webc-core@0.26.0

## 0.24.1

### Patch Changes

- [Changed] - use a centralised TS declaration file for common duplicated declares ([#2303](https://github.com/justeattakeaway/pie/pull/2303)) by [@jamieomaguire](https://github.com/jamieomaguire)

- Updated dependencies [[`edb0490`](https://github.com/justeattakeaway/pie/commit/edb049031b49a1d8a752c93db4cb164aa90eed3e)]:
  - @justeattakeaway/pie-webc-core@0.25.1

## 0.24.0

### Minor Changes

- [Changed] - Add a v property to all components using vite to bake the version number into the code ([#2301](https://github.com/justeattakeaway/pie/pull/2301)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`87e902f`](https://github.com/justeattakeaway/pie/commit/87e902f4995af214770200e430eaec2bad7d21b3)]:
  - @justeattakeaway/pie-webc-core@0.25.0

## 0.23.1

### Patch Changes

- [Added] - repository and homepage references to packages ([#2246](https://github.com/justeattakeaway/pie/pull/2246)) by [@ashleynolan](https://github.com/ashleynolan)

## 0.23.0

### Minor Changes

- [Changed] - active and hover styles to support dark mode ([#2230](https://github.com/justeattakeaway/pie/pull/2230)) by [@dandel10n](https://github.com/dandel10n)

## 0.22.0

### Minor Changes

- [Changed] - `--dt-elevation-inverse-card` instead of `--dt-elevation-dark-card` token for inverse card elevation. ([#2143](https://github.com/justeattakeaway/pie/pull/2143)) by [@dandel10n](https://github.com/dandel10n)

## 0.21.3

### Patch Changes

- [Changed] - Update prop definitions to align with conventions ([#2000](https://github.com/justeattakeaway/pie/pull/2000)) by [@xander-marjoram](https://github.com/xander-marjoram)

  - Use component props interface for all prop type definitions (e.g., `CardProps['href']` instead of just `string`).
    - Don't use `?` when declaring props, this comes from the interface anyway.
  - If the prop has a default value, use that from `defaultProps`, and let TS infer the type.
  - Make sure all uses of `@property()` have a `type`.
  - `@state` properties should be private and prefixed with an underscore.
  - Use `!` when a `@query` property is guaranteed to exist, reducing the complexity of the code.

## 0.21.2

### Patch Changes

- [Fixed] - Imports to align with new linting rule ([#1622](https://github.com/justeattakeaway/pie/pull/1622)) by [@xander-marjoram](https://github.com/xander-marjoram)

  [Removed] - Empty lines at the start of some files

- Updated dependencies [[`efb35af66`](https://github.com/justeattakeaway/pie/commit/efb35af6604ca86d0b39ec01421a376050698edf)]:
  - @justeattakeaway/pie-webc-core@0.24.2

## 0.21.1

### Patch Changes

- [Fixed] - Ensure the card is not interactive when `disabled` is passed ([#1930](https://github.com/justeattakeaway/pie/pull/1930)) by [@raoufswe](https://github.com/raoufswe)

- Updated dependencies [[`b14535438`](https://github.com/justeattakeaway/pie/commit/b14535438da533aeb9a5520c2a239203dafb0c9a)]:
  - @justeattakeaway/pie-webc-core@0.24.1

## 0.21.0

### Minor Changes

- [Added] Ability to set images to 50% opacity when disabled ([#1946](https://github.com/justeattakeaway/pie/pull/1946)) by [@kevinrodrigues](https://github.com/kevinrodrigues)

## 0.20.1

### Patch Changes

- [Changed] - Update the background color of the inverse card from `$color-container-dark` to `$color-container-inverse` ([#1844](https://github.com/justeattakeaway/pie/pull/1844)) by [@raoufswe](https://github.com/raoufswe)

## 0.20.0

### Minor Changes

- [Changed] - Use classMap rather than custom HTML attributes for card styling ([#1819](https://github.com/justeattakeaway/pie/pull/1819)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.19.8

### Patch Changes

- [Added] - pie-css as a dev dependency ([#1667](https://github.com/justeattakeaway/pie/pull/1667)) by [@xander-marjoram](https://github.com/xander-marjoram)

  [Changed] - updated component generator

## 0.19.7

### Patch Changes

- [Changed] - Update default props generic helper type to include all props by default ([#1582](https://github.com/justeattakeaway/pie/pull/1582)) by [@xander-marjoram](https://github.com/xander-marjoram)

  [Changed] - Naming of generic type
  [Added] - JSDoc comment

- Updated dependencies [[`ff65968f6`](https://github.com/justeattakeaway/pie/commit/ff65968f61ef9c998662416f72c1b9999567d9f7)]:
  - @justeattakeaway/pie-webc-core@0.24.0

## 0.19.6

### Patch Changes

- [Changed] - Point to updated component page link in docs site from readme file ([#1548](https://github.com/justeattakeaway/pie/pull/1548)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.19.5

### Patch Changes

- [Changed] - components to use a single source of truth for props default values ([#1451](https://github.com/justeattakeaway/pie/pull/1451)) by [@fernandofranca](https://github.com/fernandofranca)

- Updated dependencies [[`bfb142f84`](https://github.com/justeattakeaway/pie/commit/bfb142f848a06a8ac6662b300289e34eb22bb6bd)]:
  - @justeattakeaway/pie-webc-core@0.23.0

## 0.19.4

### Patch Changes

- Updated dependencies [[`ab5cad99b`](https://github.com/justeattakeaway/pie/commit/ab5cad99bd66e4bd37804b6173bedc37217592d8)]:
  - @justeattakeaway/pie-webc-core@0.22.0

## 0.19.3

### Patch Changes

- [Removed] - Unneeded `bundledJetDeps` array (patch versions are required because pie-components-config is a dev dependency) ([#1378](https://github.com/justeattakeaway/pie/pull/1378)) by [@xander-marjoram](https://github.com/xander-marjoram)

- Updated dependencies [[`9bdd9c947`](https://github.com/justeattakeaway/pie/commit/9bdd9c947110688f509140bfa480dbe8d7770ff9)]:
  - @justeattakeaway/pie-webc-core@0.21.1

## 0.19.2

### Patch Changes

- Updated dependencies [[`1086464e8`](https://github.com/justeattakeaway/pie/commit/1086464e86fbce635f4a30783b0c145b7f5854e3)]:
  - @justeattakeaway/pie-webc-core@0.21.0

## 0.19.1

### Patch Changes

- [Added] - pieMetadata object to component package.json files with a componentStatus property to query when needing the current component status ([#1361](https://github.com/justeattakeaway/pie/pull/1361)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.19.0

### Minor Changes

- [Changed] - Update tsconfig target to es2021 ([#1341](https://github.com/justeattakeaway/pie/pull/1341)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`130f1aaa3`](https://github.com/justeattakeaway/pie/commit/130f1aaa32ccd464b213febf75dd147e6b8aecc3)]:
  - @justeattakeaway/pie-webc-core@0.20.0

## 0.18.0

### Minor Changes

- [Changed] - Use pie-design-tokens v6 ([#1335](https://github.com/justeattakeaway/pie/pull/1335)) by [@xander-marjoram](https://github.com/xander-marjoram)

  [Changed] - Replace uses of `font-interactive-m` with `font-interactive-l`

## 0.17.5

### Patch Changes

- [Removed] - box-sizing definition (it comes from pie-css instead) ([#1281](https://github.com/justeattakeaway/pie/pull/1281)) by [@xander-marjoram](https://github.com/xander-marjoram)

- [Added] - pie-css import to playwright/index.html ([#1281](https://github.com/justeattakeaway/pie/pull/1281)) by [@xander-marjoram](https://github.com/xander-marjoram)

- Updated dependencies [[`b91297ea3`](https://github.com/justeattakeaway/pie/commit/b91297ea312cb668301b6fa01790371dcf63d830)]:
  - @justeattakeaway/pie-webc-core@0.19.1

## 0.17.4

### Patch Changes

- Updated dependencies [[`4f89146dc`](https://github.com/justeattakeaway/pie/commit/4f89146dc83c7eb72cecc0b83be6d718aa395ae1)]:
  - @justeattakeaway/pie-webc-core@0.19.0

## 0.17.3

### Patch Changes

- Updated dependencies [[`86791bd11`](https://github.com/justeattakeaway/pie/commit/86791bd11b7b5e53f171b212699831a79ec4e2d2)]:
  - @justeattakeaway/pie-webc-core@0.18.0

## 0.17.2

### Patch Changes

- [Fixed] - Components props consistency issues ([#1141](https://github.com/justeattakeaway/pie/pull/1141)) by [@fernandofranca](https://github.com/fernandofranca)

## 0.17.1

### Patch Changes

- [Removed] - custom-elements.json not needed in source control ([#1181](https://github.com/justeattakeaway/pie/pull/1181)) by [@ashleynolan](https://github.com/ashleynolan)

- Updated dependencies [[`2763c522a`](https://github.com/justeattakeaway/pie/commit/2763c522a9d8df376c0353c3ba8db5dbf9410c08)]:
  - @justeattakeaway/pie-webc-core@0.17.1

## 0.17.0

### Minor Changes

- [Added] - React base TypeScript types ([#1164](https://github.com/justeattakeaway/pie/pull/1164)) by [@fernandofranca](https://github.com/fernandofranca)

  [Changed] - set optional props as optional

### Patch Changes

- Updated dependencies [[`918593afd`](https://github.com/justeattakeaway/pie/commit/918593afd939e8c911542235a5d861680ceba2d0)]:
  - @justeattakeaway/pie-webc-core@0.17.0

## 0.16.0

### Minor Changes

- [Changed] - Added `@justeattakeaway/pie-wrapper-react` as a devDependency as `build` now relies on the publish `add-react-wrapper` executable ([#1144](https://github.com/justeattakeaway/pie/pull/1144)) by [@siggerzz](https://github.com/siggerzz)

- [Added] - Add new `create:manifest` script to create `custom-elements.json` in the components root directory. ([#1144](https://github.com/justeattakeaway/pie/pull/1144)) by [@siggerzz](https://github.com/siggerzz)

  [Added] - `custom-elements-manifest.config.mjs`.
  [Changed] - `package.json` to correctly export the produced `custom-elements.json`.

### Patch Changes

- Updated dependencies [[`320ee9d4b`](https://github.com/justeattakeaway/pie/commit/320ee9d4b53df60d2e69256c5a64c7abfbfbae16), [`4c65a8176`](https://github.com/justeattakeaway/pie/commit/4c65a8176273f3883dc2be2d0c8a33aef56f8993), [`320ee9d4b`](https://github.com/justeattakeaway/pie/commit/320ee9d4b53df60d2e69256c5a64c7abfbfbae16)]:
  - @justeattakeaway/pie-webc-core@0.16.0

## 0.15.2

### Patch Changes

- Updated dependencies [[`687bdd904`](https://github.com/justeattakeaway/pie/commit/687bdd90475fef58a492c980a7f7d9261ee94eb9)]:
  - @justeattakeaway/pie-webc-core@0.15.0

## 0.15.1

### Patch Changes

- Updated dependencies [[`c4b78bf9a`](https://github.com/justeattakeaway/pie/commit/c4b78bf9a42e165c8feed20197fbe7d5875a9dd4), [`c4b78bf9a`](https://github.com/justeattakeaway/pie/commit/c4b78bf9a42e165c8feed20197fbe7d5875a9dd4)]:
  - @justeattakeaway/pie-webc-core@0.14.0

## 0.15.0

### Minor Changes

- [Changed] - README to link directly to documentation site ([#1126](https://github.com/justeattakeaway/pie/pull/1126)) by [@LTurns](https://github.com/LTurns)

## 0.14.3

### Patch Changes

- Updated dependencies [[`9a3a1db82`](https://github.com/justeattakeaway/pie/commit/9a3a1db82ffd69e9583721b703cd85ac1d34e1f3), [`9a3a1db82`](https://github.com/justeattakeaway/pie/commit/9a3a1db82ffd69e9583721b703cd85ac1d34e1f3)]:
  - @justeattakeaway/pie-webc-core@0.13.0

## 0.14.2

### Patch Changes

- Updated dependencies [[`afb4b53b9`](https://github.com/justeattakeaway/pie/commit/afb4b53b94c016116155f81054778df3b856b8f4)]:
  - @justeattakeaway/pie-webc-core@0.12.0

## 0.14.2-next.0

### Patch Changes

- Updated dependencies [[`fdd981eb7`](https://github.com/justeattakeaway/pie/commit/fdd981eb739db0ff1eda27f56f3a4eca97f34652)]:
  - @justeattakeaway/pie-webc-core@0.12.0-next.0

## 0.14.1

### Patch Changes

- [Changed] - Add missing imports for dependent components ([#949](https://github.com/justeattakeaway/pie/pull/949)) by [@xander-marjoram](https://github.com/xander-marjoram)

  [Changed] - Update component import section of READMEs

## 0.14.0

### Minor Changes

- [Changed] - Rename pie-card-container to pie-card ([#944](https://github.com/justeattakeaway/pie/pull/944)) by [@xander-marjoram](https://github.com/xander-marjoram)

## 0.13.0

### Minor Changes

- [Fixed] - `default` and `inverse` variants to use `elevation-card` and `elevation-dark-card` tokens ([#907](https://github.com/justeattakeaway/pie/pull/907)) by [@kevinrodrigues](https://github.com/kevinrodrigues)

  [Changed] - Refactored `interactionType` to `tag` as the component can only be interactive

  [Fixed] - Disabled state to apply the disabled colour token and reduce opacity on images

  [Fixed] - Disabled state should use the disabled cursor

  [Fixed] - Variants should apply their color token by default

## 0.12.0

### Minor Changes

- [Removed] - pie-monorepo specific content from Web Component READMES ([#904](https://github.com/justeattakeaway/pie/pull/904)) by [@LTurns](https://github.com/LTurns)

## 0.11.0

### Minor Changes

- [Added] - @tagname jsdoc comment to top of component class and use new defineCustomElement function to define the components ([#905](https://github.com/justeattakeaway/pie/pull/905)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`4cab049d1`](https://github.com/justeattakeaway/pie/commit/4cab049d1e78196bcd4411efba8d82d86f7a4f06)]:
  - @justeattakeaway/pie-webc-core@0.11.0

## 0.10.0

### Minor Changes

- [Added] - validate the padding prop ([#875](https://github.com/justeattakeaway/pie/pull/875)) by [@raoufswe](https://github.com/raoufswe)

## 0.9.0

### Minor Changes

- [Fixed] - License removed from packages ([#869](https://github.com/justeattakeaway/pie/pull/869)) by [@kevinrodrigues](https://github.com/kevinrodrigues)

### Patch Changes

- Updated dependencies [[`e50b0fe60`](https://github.com/justeattakeaway/pie/commit/e50b0fe60d1be37ac48923316bef8e5c181c7d9e)]:
  - @justeattakeaway/pie-webc-core@0.10.0

## 0.8.0

### Minor Changes

- [Added] - set sideEffects package.json property to correctly communicate to bundlers such as webpack that js files in the component dist folders contain side effects and should therefore not be treeshaken when the entire library is imported. [Reference](https://cube.dev/blog/how-to-build-tree-shakeable-javascript-libraries) ([#854](https://github.com/justeattakeaway/pie/pull/854)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - Card container padding props ([#829](https://github.com/justeattakeaway/pie/pull/829)) by [@kevinrodrigues](https://github.com/kevinrodrigues)

### Patch Changes

- [Changed] - Align author field for all packages ([#852](https://github.com/justeattakeaway/pie/pull/852)) by [@xander-marjoram](https://github.com/xander-marjoram)

- Updated dependencies [[`8c03d23f3`](https://github.com/justeattakeaway/pie/commit/8c03d23f3790744be56ed4a5b87da885108a26ab)]:
  - @justeattakeaway/pie-webc-core@0.9.1

## 0.7.0

### Minor Changes

- [Changed] - `dependency` references in package.json to use version number instead of `workspace:*` syntax. This should fix resolution errors in repos that consume packages outside of the PIE monorepo ([#824](https://github.com/justeattakeaway/pie/pull/824)) by [@siggerzz](https://github.com/siggerzz)

- [Changed] - Use pie-css to handle focus styling ([#836](https://github.com/justeattakeaway/pie/pull/836)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.6.1

### Patch Changes

- Updated dependencies [[`9d689eb08`](https://github.com/justeattakeaway/pie/commit/9d689eb0818c4d686d93b5cdd9d708115a066c1e), [`9d689eb08`](https://github.com/justeattakeaway/pie/commit/9d689eb0818c4d686d93b5cdd9d708115a066c1e)]:
  - @justeattakeaway/pie-webc-core@0.9.0

## 0.6.0

### Minor Changes

- [Added] - link state styles ([#812](https://github.com/justeattakeaway/pie/pull/812)) by [@raoufswe](https://github.com/raoufswe)

- [Added] aria labels to the pie link ([#813](https://github.com/justeattakeaway/pie/pull/813)) by [@raoufswe](https://github.com/raoufswe)

## 0.5.0

### Minor Changes

- [Added] - pie-css helper class and modified card container to accept draggable prop ([#801](https://github.com/justeattakeaway/pie/pull/801)) by [@kevinrodrigues](https://github.com/kevinrodrigues)

## 0.4.0

### Minor Changes

- [Added] Button and Link behaviour to the card container ([#791](https://github.com/justeattakeaway/pie/pull/791)) by [@raoufswe](https://github.com/raoufswe)

## 0.3.0

### Minor Changes

- [Added] - support outline, inverse and outline-inverse variants ([#789](https://github.com/justeattakeaway/pie/pull/789)) by [@raoufswe](https://github.com/raoufswe)

## 0.2.1

### Patch Changes

- [Changed] - add missing peer dependencies ([#784](https://github.com/justeattakeaway/pie/pull/784)) by [@siggerzz](https://github.com/siggerzz)

  [Changed] - update packages, including `@babel/core` and `@justeat/pie-design-tokens`

## 0.2.0

### Minor Changes

- [Added] - Base markup, styles and interactive states for the card in it's Link implementation ([#780](https://github.com/justeattakeaway/pie/pull/780)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.1.0

### Minor Changes

- [Added] - Initial generated code for the new component ([#766](https://github.com/justeattakeaway/pie/pull/766)) by [@jamieomaguire](https://github.com/jamieomaguire)
