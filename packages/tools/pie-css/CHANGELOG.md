# @justeattakeaway/pie-css

## 1.9.5

### Patch Changes

- Updated dependencies [[`a68ddea`](https://github.com/justeattakeaway/pie/commit/a68ddea1828ab8377c618c7499e0b68580cfeb00)]:
  - @justeat/pie-design-tokens@7.17.0

## 1.9.4

### Patch Changes

- [Changed] - Published to npm with trusted publishing, so each version on npm shows the commit and workflow run that built it. ([#3373](https://github.com/justeattakeaway/pie/pull/3373)) by [@siggerzz](https://github.com/siggerzz)

- Updated dependencies [[`cf43f53`](https://github.com/justeattakeaway/pie/commit/cf43f5376a3851bd2f76383d6df73ac7ed1c8bbf)]:
  - @justeat/pie-design-tokens@7.16.1

## 1.9.3

### Patch Changes

- Updated dependencies [[`06635ab`](https://github.com/justeattakeaway/pie/commit/06635ab7aa120aeefdece183bcab2ca7580c4310)]:
  - @justeat/pie-design-tokens@7.16.0

## 1.9.2

### Patch Changes

- [Changed] - Moved the button padding custom properties (`--btn-padding-vertical-*` and `--btn-padding-horizontal-*`) out of `button-base` into a new internal `button-padding-properties` mixin, so other PIE components can reuse the button padding values without pulling in the full button styles. The CSS output of `button-base` is unchanged. ([#3313](https://github.com/justeattakeaway/pie/pull/3313)) by [@fernandofranca](https://github.com/fernandofranca)

## 1.9.1

### Patch Changes

- Updated dependencies [[`7a546e4`](https://github.com/justeattakeaway/pie/commit/7a546e44942083ca9174a208278c24df0ae71bd2)]:
  - @justeat/pie-design-tokens@7.15.1

## 1.9.0

### Minor Changes

- [Added] - Added third party colour tokens for superdrug ([#3217](https://github.com/justeattakeaway/pie/pull/3217)) by [@maledr5](https://github.com/maledr5)

### Patch Changes

- Updated dependencies [[`7b8d860`](https://github.com/justeattakeaway/pie/commit/7b8d86031062564e46029fc4c57a3f38898656c9), [`d7925e0`](https://github.com/justeattakeaway/pie/commit/d7925e0c07d18ecfe6c58c48235c174e4dc71868)]:
  - @justeat/pie-design-tokens@7.15.0

## 1.8.1

### Patch Changes

- [Fixed] - isResponsive doesn't set the correct text color for small to medium buttons ([#3190](https://github.com/justeattakeaway/pie/pull/3190)) by [@raoufswe](https://github.com/raoufswe)

## 1.8.0

### Minor Changes

- [Changed] - Ordering of rules to allow sub level utilities ([#3182](https://github.com/justeattakeaway/pie/pull/3182)) by [@ashleynolan](https://github.com/ashleynolan)

## 1.7.0

### Minor Changes

- [Added] - is-hidden utility class ([#3169](https://github.com/justeattakeaway/pie/pull/3169)) by [@ashleynolan](https://github.com/ashleynolan)

## 1.6.0

### Minor Changes

- [Added] - spacing and rwd utility classes ([#3132](https://github.com/justeattakeaway/pie/pull/3132)) by [@ashleynolan](https://github.com/ashleynolan)

## 1.5.0

### Minor Changes

- [Added] - pie-css app typography base element styles ([#3104](https://github.com/justeattakeaway/pie/pull/3104)) by [@ashleynolan](https://github.com/ashleynolan)

  [Changed] - stylelint minor pkg update

## 1.4.0

### Minor Changes

- [Added] - opt-in app-normalize stylesheet (modern-normalize) ([#3084](https://github.com/justeattakeaway/pie/pull/3084)) by [@ashleynolan](https://github.com/ashleynolan)

## 1.3.3

### Patch Changes

- [Removed] - list-item divider mixin ([#3096](https://github.com/justeattakeaway/pie/pull/3096)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 1.3.2

### Patch Changes

- Updated dependencies [[`ce29f7a`](https://github.com/justeattakeaway/pie/commit/ce29f7ae238fb5f6b47c4d5ccd86e199138fc728)]:
  - @justeat/pie-design-tokens@7.14.3

## 1.3.1

### Patch Changes

- Updated dependencies [[`a616d05`](https://github.com/justeattakeaway/pie/commit/a616d05e1af03de1e0f32595ae0bd399cbe7de1f)]:
  - @justeat/pie-design-tokens@7.14.2

## 1.3.0

### Minor Changes

- [Changed] - update pie-tokens version ([#3008](https://github.com/justeattakeaway/pie/pull/3008)) by [@maledr5](https://github.com/maledr5)

## 1.2.0

### Minor Changes

- [Changed] - visually-hidden mixin update to include clip-path ([#2953](https://github.com/justeattakeaway/pie/pull/2953)) by [@dandel10n](https://github.com/dandel10n)

## 1.1.3

### Patch Changes

- [Fixed] - enable hover only for devices that support it ([#2929](https://github.com/justeattakeaway/pie/pull/2929)) by [@fernandofranca](https://github.com/fernandofranca)

## 1.1.2

### Patch Changes

- [Updated] - Internal dependencies ([#2913](https://github.com/justeattakeaway/pie/pull/2913)) by [@siggerzz](https://github.com/siggerzz)

- [Fixed] - Updating internal scripts ([#2908](https://github.com/justeattakeaway/pie/pull/2908)) by [@siggerzz](https://github.com/siggerzz)

## 1.1.1

### Patch Changes

- [Changed] - Updated build script for typography utility classes docs ([#2818](https://github.com/justeattakeaway/pie/pull/2818)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 1.1.0

### Minor Changes

- [Changed] - updating minor pkg deps ([#2754](https://github.com/justeattakeaway/pie/pull/2754)) by [@ashleynolan](https://github.com/ashleynolan)

## 1.0.0

### Major Changes

- [Changed] - Refactored components to use clearer utility class modifiers such as is-loading, is-checked, has-error ([#2748](https://github.com/justeattakeaway/pie/pull/2748)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.32.0

### Minor Changes

- [Added] CSS only button classes for use on static, non-interactive HTML elements such as divs ([#2729](https://github.com/justeattakeaway/pie/pull/2729)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.31.2

### Patch Changes

- [Fixed] - a typo in the fonts mixin docs ([#2723](https://github.com/justeattakeaway/pie/pull/2723)) by [@raoufswe](https://github.com/raoufswe)

## 0.31.1

### Patch Changes

- [Fixed] - enable pie-design-tokens rule and fix violations ([#2720](https://github.com/justeattakeaway/pie/pull/2720)) by [@raoufswe](https://github.com/raoufswe)

## 0.31.0

### Minor Changes

- [Updated] include-media mixin to fix deprecation pie-css warning for media query mixin ([#2718](https://github.com/justeattakeaway/pie/pull/2718)) by [@fernandofranca](https://github.com/fernandofranca)

## 0.30.0

### Minor Changes

- [Changed] - decoupled paragraph spacing from `u-font-*` typography classes. ([#2705](https://github.com/justeattakeaway/pie/pull/2705)) by [@ashleynolan](https://github.com/ashleynolan)

  `margin-block-end` is no longer included in typography utility classes by default. Use `.u-typographySpacing` alongside a typography utility class on the same element to apply paragraph spacing where a `paragraph` token exists.

  Before:

  ```html
  <p class="u-font-body-l">Text with typography and paragraph spacing</p>
  ```

  After:

  ```html
  <p class="u-font-body-l u-typographySpacing">
    Text with typography and opt-in paragraph spacing
  </p>
  ```

## 0.29.0

### Minor Changes

- [Added] - pie-css to include new caption italic utility class ([#2708](https://github.com/justeattakeaway/pie/pull/2708)) by [@raoufswe](https://github.com/raoufswe)

  [Updated] - pie-css to store utility class docs

## 0.28.1

### Patch Changes

- [Added] - move storybook docs to the packages ([#2702](https://github.com/justeattakeaway/pie/pull/2702)) by [@raoufswe](https://github.com/raoufswe)

## 0.28.0

### Minor Changes

- [Added] - CSS only radio button class for styling native inputs ([#2700](https://github.com/justeattakeaway/pie/pull/2700)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.27.0

### Minor Changes

- [Updated] - update design tokens to v7.11.1 ([#2696](https://github.com/justeattakeaway/pie/pull/2696)) by [@nindyahapsari](https://github.com/nindyahapsari)

## 0.26.2

### Patch Changes

- [Fixed] - import issue with scss helpers ([#2687](https://github.com/justeattakeaway/pie/pull/2687)) by [@ashleynolan](https://github.com/ashleynolan)

## 0.26.1

### Patch Changes

- [Updated] - pie-design-tokens to v7.10.2 ([#2660](https://github.com/justeattakeaway/pie/pull/2660)) by [@raoufswe](https://github.com/raoufswe)

## 0.26.0

### Minor Changes

- [Added] - Typography utility classes to pie-css that apply all font properties for each font token ([#2628](https://github.com/justeattakeaway/pie/pull/2628)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.25.0

### Minor Changes

- [Updated] - upgrade pie-design-tokens to include line height changes ([#2609](https://github.com/justeattakeaway/pie/pull/2609)) by [@raoufswe](https://github.com/raoufswe)

## 0.24.0

### Minor Changes

- [Updated] - pie-design-tokens to v7.9.0 ([#2600](https://github.com/justeattakeaway/pie/pull/2600)) by [@raoufswe](https://github.com/raoufswe)

## 0.23.2

### Patch Changes

- [Updated] - pie-design-tokens to v7.8.2 ([#2593](https://github.com/justeattakeaway/pie/pull/2593)) by [@raoufswe](https://github.com/raoufswe)

## 0.23.1

### Patch Changes

- [Updated] - pie-design-tokens to v7.8.1 ([#2579](https://github.com/justeattakeaway/pie/pull/2579)) by [@raoufswe](https://github.com/raoufswe)

## 0.23.0

### Minor Changes

- [Updated] - pie-design-tokens to v7.8.0 ([#2575](https://github.com/justeattakeaway/pie/pull/2575)) by [@raoufswe](https://github.com/raoufswe)

## 0.22.0

### Minor Changes

- [Changed] - Upgrade pie-design-tokens to v7.6.1 ([#2556](https://github.com/justeattakeaway/pie/pull/2556)) by [@raoufswe](https://github.com/raoufswe)

  [Changed] - Refactor several core component styles to use the new brand refresh content opacity tokens

## 0.21.0

### Minor Changes

- [Changed] - upgrade pie-design-tokens to v7.4.0 ([#2545](https://github.com/justeattakeaway/pie/pull/2545)) by [@raoufswe](https://github.com/raoufswe)

## 0.20.0

### Minor Changes

- [Changed] - use latest version of pie-design-tokens@7.3.0 ([#2534](https://github.com/justeattakeaway/pie/pull/2534)) by [@raoufswe](https://github.com/raoufswe)

## 0.19.0

### Minor Changes

- [Updated] - pie-design-tokens to `v7.2.0` to include a new set of elevation tokens ([#2499](https://github.com/justeattakeaway/pie/pull/2499)) by [@raoufswe](https://github.com/raoufswe)

## 0.18.0

### Minor Changes

- [Updated] - `pie-design-token` to v7.1.0 ([#2484](https://github.com/justeattakeaway/pie/pull/2484)) by [@raoufswe](https://github.com/raoufswe)

## 0.17.2

### Patch Changes

- [Changed] - Improved formatting of pie-css readme.md file ([#2473](https://github.com/justeattakeaway/pie/pull/2473)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.17.1

### Patch Changes

- [Changed] - Moved introduction to top of readme ([#2467](https://github.com/justeattakeaway/pie/pull/2467)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.17.0

### Minor Changes

- creating the pie-avatar web component ([#2449](https://github.com/justeattakeaway/pie/pull/2449)) by [@KatarinaNeskovic](https://github.com/KatarinaNeskovic)

- [Added] - reusable css animation classes ([#2435](https://github.com/justeattakeaway/pie/pull/2435)) by [@raoufswe](https://github.com/raoufswe)

## 0.16.0

### Minor Changes

- [Updated] - version to push new pie-css version to CDN ([#2268](https://github.com/justeattakeaway/pie/pull/2268)) by [@siggerzz](https://github.com/siggerzz)

- [Added] - `pieMetadata` properties for cdn publishing ([#2268](https://github.com/justeattakeaway/pie/pull/2268)) by [@siggerzz](https://github.com/siggerzz)

## 0.15.1

### Patch Changes

- [Added] - repository and homepage references to packages ([#2246](https://github.com/justeattakeaway/pie/pull/2246)) by [@ashleynolan](https://github.com/ashleynolan)

## 0.15.0

### Minor Changes

- [Added] - interactive-states mixin ([#2230](https://github.com/justeattakeaway/pie/pull/2230)) by [@dandel10n](https://github.com/dandel10n)

  [Removed] - button-interactive-states mixin

## 0.14.1

### Patch Changes

- adds TURBO_DEFAULT to invalidate cache for changes in root ([#2169](https://github.com/justeattakeaway/pie/pull/2169)) by [@maledr5](https://github.com/maledr5)

## 0.14.0

### Minor Changes

- [Updated] - pie-design-tokens version bump to 6.8.0 that changes our approach to light/dark colour mode support. Now PIE tokens for each mode have consistent naming. `-dark-`, `-highcontrast-`, `-highcontrast-dark-` prefixes were removed from token naming. ([#2143](https://github.com/justeattakeaway/pie/pull/2143)) by [@dandel10n](https://github.com/dandel10n)

## 0.13.1

### Patch Changes

- [Fixed] - Imports to align with new linting rule ([#1622](https://github.com/justeattakeaway/pie/pull/1622)) by [@xander-marjoram](https://github.com/xander-marjoram)

  [Removed] - Empty lines at the start of some files

## 0.13.0

### Minor Changes

- [Changed] - replaces hardcoded breakpoint values with PIE tokens. ([#1861](https://github.com/justeattakeaway/pie/pull/1861)) by [@dandel10n](https://github.com/dandel10n)

### Patch Changes

- [Changed] - Version bumps for renovate/snyk/dependabot ([#1929](https://github.com/justeattakeaway/pie/pull/1929)) by [@xander-marjoram](https://github.com/xander-marjoram)

## 0.12.1

### Patch Changes

- [Updated] - pie-design-tokens version bump to 6.3.1 ([#1546](https://github.com/justeattakeaway/pie/pull/1546)) by [@dandel10n](https://github.com/dandel10n)

## 0.12.0

### Minor Changes

- [Added] - Media query shortcuts using include-media ([#1480](https://github.com/justeattakeaway/pie/pull/1480)) by [@ashleynolan](https://github.com/ashleynolan)

## 0.11.0

### Minor Changes

- [Added] - SCSS reset for box-sizing ([#1281](https://github.com/justeattakeaway/pie/pull/1281)) by [@xander-marjoram](https://github.com/xander-marjoram)

## 0.10.0

### Minor Changes

- [Changed] - add a z-index base token ([#1212](https://github.com/justeattakeaway/pie/pull/1212)) by [@raoufswe](https://github.com/raoufswe)

## 0.9.1

### Patch Changes

- [Fixed] - Overly long lines ([#1192](https://github.com/justeattakeaway/pie/pull/1192)) by [@fernandofranca](https://github.com/fernandofranca)

## 0.9.0

### Minor Changes

- [Added] - SCSS mixins and functions for line-height ([#1048](https://github.com/justeattakeaway/pie/pull/1048)) by [@ashleynolan](https://github.com/ashleynolan)

## 0.8.0

### Minor Changes

- [Changed] - inverse button hover & active states added ([#992](https://github.com/justeattakeaway/pie/pull/992)) by [@ashleynolan](https://github.com/ashleynolan)

## 0.7.0

### Minor Changes

- [Added] - `isLoading` prop to `pie-icon-button` ([#953](https://github.com/justeattakeaway/pie/pull/953)) by [@raoufswe](https://github.com/raoufswe)

  [Added] - `visually-hidden` mixin to `pie-css` and use it in components when needed
  [Added] - `button-interactive-states` mixin to use in `pie-icon-button` and `pie-button`

## 0.6.0

### Minor Changes

- [Added] - z-index tokens to the pie-css package ([#862](https://github.com/justeattakeaway/pie/pull/862)) by [@raoufswe](https://github.com/raoufswe)

  [Fixed] - Ensure the cookie banner has a correct stacking order

- [Fixed] - License removed from packages ([#869](https://github.com/justeattakeaway/pie/pull/869)) by [@kevinrodrigues](https://github.com/kevinrodrigues)

## 0.5.1

### Patch Changes

- [Changed] - Align author field for all packages ([#852](https://github.com/justeattakeaway/pie/pull/852)) by [@xander-marjoram](https://github.com/xander-marjoram)

## 0.5.0

### Minor Changes

- [Added] - focus() mixin to apply focus inner and outer box shadows to components ([#836](https://github.com/justeattakeaway/pie/pull/836)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.4.0

### Minor Changes

- [Added] - pie-css helper class and modified card container to accept draggable prop ([#801](https://github.com/justeattakeaway/pie/pull/801)) by [@kevinrodrigues](https://github.com/kevinrodrigues)

### Patch Changes

- [Added] - README written for pie-css ([#805](https://github.com/justeattakeaway/pie/pull/805)) by [@ashleynolan](https://github.com/ashleynolan)

## 0.3.1

### Patch Changes

- [Changed] - add missing peer dependencies ([#784](https://github.com/justeattakeaway/pie/pull/784)) by [@siggerzz](https://github.com/siggerzz)

  [Changed] - update packages, including `@babel/core` and `@justeat/pie-design-tokens`

## 0.3.0

### Minor Changes

- [Added] - disable text size adjustments in pie css ([#750](https://github.com/justeattakeaway/pie/pull/750)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.2.0

### Minor Changes

- [Added] - `font-size` function added & tests ([#681](https://github.com/justeattakeaway/pie/pull/681)) by [@ashleynolan](https://github.com/ashleynolan)

  [Added] - adding pie-css to pie-button

## 0.1.0

### Minor Changes

- [Added] - Package skeleton for `pie-css` styling library ([#668](https://github.com/justeattakeaway/pie/pull/668)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - import design tokens into CSS file and add snapshot and W3C validity testing ([#671](https://github.com/justeattakeaway/pie/pull/671)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - SCSS font-size mixin and scss output testing ([#675](https://github.com/justeattakeaway/pie/pull/675)) by [@jamieomaguire](https://github.com/jamieomaguire)
