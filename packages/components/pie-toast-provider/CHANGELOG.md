# @justeattakeaway/pie-toast-provider

## 1.3.12

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@1.2.15

## 1.3.11

### Patch Changes

- Updated dependencies [[`97ecc27`](https://github.com/justeattakeaway/pie/commit/97ecc27a747230d538266dd6434ad784b4c7dc14), [`c852b19`](https://github.com/justeattakeaway/pie/commit/c852b196e3ce21cac1b729ffbc864903661c7030)]:
  - @justeattakeaway/pie-webc-core@22.2.0
  - @justeattakeaway/pie-toast@1.2.14

## 1.3.10

### Patch Changes

- [Changed] - Published to npm with trusted publishing, so each version on npm shows the commit and workflow run that built it. ([#3373](https://github.com/justeattakeaway/pie/pull/3373)) by [@siggerzz](https://github.com/siggerzz)

- Updated dependencies [[`cf43f53`](https://github.com/justeattakeaway/pie/commit/cf43f5376a3851bd2f76383d6df73ac7ed1c8bbf)]:
  - @justeattakeaway/pie-toast@1.2.13
  - @justeattakeaway/pie-webc-core@22.1.2

## 1.3.9

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@1.2.12

## 1.3.8

### Patch Changes

- Updated dependencies [[`a87d3ed`](https://github.com/justeattakeaway/pie/commit/a87d3ed3127dd7a79389b1edd9fdffc9076f46c2)]:
  - @justeattakeaway/pie-webc-core@22.1.1
  - @justeattakeaway/pie-toast@1.2.11

## 1.3.7

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@1.2.10

## 1.3.6

### Patch Changes

- Updated dependencies [[`7dff68c`](https://github.com/justeattakeaway/pie/commit/7dff68ca731b7ad07387aa2da23ac51a8d030fb7)]:
  - @justeattakeaway/pie-webc-core@22.1.0
  - @justeattakeaway/pie-toast@1.2.9

## 1.3.5

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@1.2.8

## 1.3.4

### Patch Changes

- [Fixed] - `bottom-center` toast providers no longer clip the toast to half of their containing block. ([#3314](https://github.com/justeattakeaway/pie/pull/3314)) by [@raoufswe](https://github.com/raoufswe)

## 1.3.3

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@1.2.7

## 1.3.2

### Patch Changes

- Updated dependencies [[`ed9fd36`](https://github.com/justeattakeaway/pie/commit/ed9fd3620fd4d43c672f8f8202bf3835683fb88e)]:
  - @justeattakeaway/pie-webc-core@22.0.1
  - @justeattakeaway/pie-toast@1.2.6

## 1.3.1

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@1.2.5

## 1.3.0

### Minor Changes

- [Added] - `isStacked` prop which displays up to 3 toasts simultaneously in a stacked layout. Defaults to `false`, so a single toast is displayed at a time and the rest wait in the queue ([#3156](https://github.com/justeattakeaway/pie/pull/3156)) by [@nindyahapsari](https://github.com/nindyahapsari)

  [Fixed] - Every toast message is now announced to screen readers. Previously, when several toasts became visible in the same render, only the last message was announced
  [Fixed] - Error toasts are announced in a dedicated assertive live region, so a later non-error toast can no longer downgrade the announcement

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@1.2.4
  - @justeattakeaway/pie-webc-core@22.0.0

## 1.2.3

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@1.2.3
  - @justeattakeaway/pie-webc-core@21.0.0

## 1.2.2

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@1.2.2

## 1.2.1

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@1.2.1
  - @justeattakeaway/pie-webc-core@20.0.0

## 1.2.0

### Minor Changes

- [Fixed] - Toast messages are now announced by screen readers. The provider renders a single persistent ARIA live region (assertive for `error`, polite otherwise) that is always in the DOM, so status messages are announced automatically without focus moving (WCAG 4.1.3). The rendered toast's own live region is switched off (`aria.live: "off"`) to prevent double announcements. ([#3157](https://github.com/justeattakeaway/pie/pull/3157)) by [@dandel10n](https://github.com/dandel10n)

### Patch Changes

- Updated dependencies [[`6ba9c1f`](https://github.com/justeattakeaway/pie/commit/6ba9c1f2e3f6bb1943d5ad5fdc326376021a9c68)]:
  - @justeattakeaway/pie-toast@1.2.0

## 1.1.8

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@1.1.8
  - @justeattakeaway/pie-webc-core@19.0.0

## 1.1.7

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@1.1.7

## 1.1.6

### Patch Changes

- Updated dependencies [[`dbe46d3`](https://github.com/justeattakeaway/pie/commit/dbe46d396da315065477f4418cf07b9136c6b4d6)]:
  - @justeattakeaway/pie-webc-core@18.1.0
  - @justeattakeaway/pie-toast@1.1.6

## 1.1.5

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@1.1.5
  - @justeattakeaway/pie-webc-core@18.0.0

## 1.1.4

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@1.1.4
  - @justeattakeaway/pie-webc-core@17.0.0

## 1.1.3

### Patch Changes

- Updated dependencies [[`e9ef549`](https://github.com/justeattakeaway/pie/commit/e9ef54989cea1df4f77b9bb2923390318d00fa5e)]:
  - @justeattakeaway/pie-webc-core@16.1.1
  - @justeattakeaway/pie-toast@1.1.3

## 1.1.2

### Patch Changes

- Updated dependencies [[`d7e5d5d`](https://github.com/justeattakeaway/pie/commit/d7e5d5d211be24a29cff33b077509d5cf4b6289b), [`d7e5d5d`](https://github.com/justeattakeaway/pie/commit/d7e5d5d211be24a29cff33b077509d5cf4b6289b)]:
  - @justeattakeaway/pie-webc-core@16.1.0
  - @justeattakeaway/pie-toast@1.1.2

## 1.1.1

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@1.1.1

## 1.1.0

### Minor Changes

- [Added] - `aria` prop to `pie-toast` for setting a custom `aria-label` on the close button via `aria.close` ([#3023](https://github.com/justeattakeaway/pie/pull/3023)) by [@dandel10n](https://github.com/dandel10n)

  [Added] - `pie-toast-provider` now passes the `aria` prop down to the rendered `pie-toast`

### Patch Changes

- Updated dependencies [[`a97a69c`](https://github.com/justeattakeaway/pie/commit/a97a69c36786185f83683c8643348544876679ca)]:
  - @justeattakeaway/pie-toast@1.1.0

## 1.0.7

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@1.0.7

## 1.0.6

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@1.0.6
  - @justeattakeaway/pie-webc-core@16.0.0

## 1.0.5

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@1.0.5

## 1.0.4

### Patch Changes

- Updated dependencies [[`1926dd6`](https://github.com/justeattakeaway/pie/commit/1926dd6a8e486dd8af9a532b8addb67a5c1cdc8b)]:
  - @justeattakeaway/pie-webc-core@15.1.0
  - @justeattakeaway/pie-toast@1.0.4

## 1.0.3

### Patch Changes

- Updated dependencies [[`a320798`](https://github.com/justeattakeaway/pie/commit/a320798003252582e5c8360e8510a43cf74e3d36)]:
  - @justeattakeaway/pie-webc-core@15.0.1
  - @justeattakeaway/pie-toast@1.0.3

## 1.0.2

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@1.0.2
  - @justeattakeaway/pie-webc-core@15.0.0

## 1.0.1

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@1.0.1

## 1.0.0

### Major Changes

- [Changed] - promote toast and toast provider to stable ([#2947](https://github.com/justeattakeaway/pie/pull/2947)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- Updated dependencies [[`2fdc996`](https://github.com/justeattakeaway/pie/commit/2fdc996321619f5a19e0d73fcd9bd252b0248c29)]:
  - @justeattakeaway/pie-toast@1.0.0

## 0.9.1

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.13.1

## 0.9.0

### Minor Changes

- [Fixed] - the `isOpen` prop for pie-toast doesn't work as expected ([#2898](https://github.com/justeattakeaway/pie/pull/2898)) by [@raoufswe](https://github.com/raoufswe)

  [Added] - support a new css property for pie-toast-provider to override the position

### Patch Changes

- [Changed] - script invocation patterns, replacing npx with yarn ([#2891](https://github.com/justeattakeaway/pie/pull/2891)) by [@fernandofranca](https://github.com/fernandofranca)

- Updated dependencies [[`383b940`](https://github.com/justeattakeaway/pie/commit/383b9408d880e6fcd3576a80a9fd2c42cd75bb9d), [`c9ba87a`](https://github.com/justeattakeaway/pie/commit/c9ba87a076c0f808e133bb587fb8ece01ab000f4)]:
  - @justeattakeaway/pie-webc-core@14.0.2
  - @justeattakeaway/pie-toast@0.13.0

## 0.8.0

### Minor Changes

- [Added] - Support for multiple `pie-toast-provider` instances ([#2875](https://github.com/justeattakeaway/pie/pull/2875)) by [@raoufswe](https://github.com/raoufswe)

## 0.7.45

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.12.44

## 0.7.44

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.12.43

## 0.7.43

### Patch Changes

- [Updated] - `@custom-elements-manifest/analyzer` to version that fixes issue with new version of TS - https://github.com/open-wc/custom-elements-manifest/blob/master/packages/analyzer/CHANGELOG.md#release-094 ([#2850](https://github.com/justeattakeaway/pie/pull/2850)) by [@siggerzz](https://github.com/siggerzz)

- Updated dependencies [[`65bccca`](https://github.com/justeattakeaway/pie/commit/65bccca98915636b68b630d8e5e57ecc45ba6f15)]:
  - @justeattakeaway/pie-toast@0.12.42

## 0.7.42

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.12.41

## 0.7.41

### Patch Changes

- [Updated] - custom-elements-manifest.config to use shared config from @justeattakeaway/pie-components-config ([#2826](https://github.com/justeattakeaway/pie/pull/2826)) by [@siggerzz](https://github.com/siggerzz)

- Updated dependencies [[`c5428be`](https://github.com/justeattakeaway/pie/commit/c5428be201dd7b55ded2928f7308a56ca7fa1da9)]:
  - @justeattakeaway/pie-toast@0.12.40

## 0.7.40

### Patch Changes

- [Changed] - tests approach to ensure results consistency ([#2795](https://github.com/justeattakeaway/pie/pull/2795)) by [@fernandofranca](https://github.com/fernandofranca)

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.12.39

## 0.7.39

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.12.38

## 0.7.38

### Patch Changes

- Updated dependencies [[`38e002f`](https://github.com/justeattakeaway/pie/commit/38e002fbf1be6f64c0937c93645adaf112bfeb77)]:
  - @justeattakeaway/pie-webc-core@14.0.1
  - @justeattakeaway/pie-toast@0.12.37

## 0.7.37

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.12.36
  - @justeattakeaway/pie-webc-core@14.0.0

## 0.7.36

### Patch Changes

- Updated dependencies [[`31249c6`](https://github.com/justeattakeaway/pie/commit/31249c613e473c60d534551c7d6f2d768ad0d892)]:
  - @justeattakeaway/pie-toast@0.12.35
  - @justeattakeaway/pie-webc-core@13.0.0

## 0.7.35

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.12.34

## 0.7.34

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.12.33
  - @justeattakeaway/pie-webc-core@12.0.0

## 0.7.33

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.12.32
  - @justeattakeaway/pie-webc-core@11.0.2

## 0.7.32

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.12.31
  - @justeattakeaway/pie-webc-core@11.0.1

## 0.7.31

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.12.30
  - @justeattakeaway/pie-webc-core@11.0.0

## 0.7.30

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.12.29

## 0.7.29

### Patch Changes

- Updated dependencies [[`e0d34b4`](https://github.com/justeattakeaway/pie/commit/e0d34b489ba7704bc323a15bdbf6dec120c235c2)]:
  - @justeattakeaway/pie-toast@0.12.28

## 0.7.28

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.12.27
  - @justeattakeaway/pie-webc-core@10.0.0

## 0.7.27

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.12.26
  - @justeattakeaway/pie-webc-core@9.0.0

## 0.7.26

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.12.25
  - @justeattakeaway/pie-webc-core@8.0.1

## 0.7.25

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.12.24
  - @justeattakeaway/pie-webc-core@8.0.0

## 0.7.24

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.12.23
  - @justeattakeaway/pie-webc-core@7.0.0

## 0.7.23

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.12.22
  - @justeattakeaway/pie-webc-core@6.0.2

## 0.7.22

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.12.21

## 0.7.21

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.12.20

## 0.7.20

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.12.19

## 0.7.19

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.12.18

## 0.7.18

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.12.17

## 0.7.17

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.12.16
  - @justeattakeaway/pie-webc-core@6.0.1

## 0.7.16

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.12.15
  - @justeattakeaway/pie-webc-core@6.0.0

## 0.7.15

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.12.14

## 0.7.14

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.12.13
  - @justeattakeaway/pie-webc-core@5.0.0

## 0.7.13

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.12.12

## 0.7.12

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.12.11

## 0.7.11

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.12.10
  - @justeattakeaway/pie-webc-core@4.0.0

## 0.7.10

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.12.9

## 0.7.9

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.12.8
  - @justeattakeaway/pie-webc-core@3.0.2

## 0.7.8

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.12.7

## 0.7.7

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.12.6

## 0.7.6

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.12.5
  - @justeattakeaway/pie-webc-core@3.0.1

## 0.7.5

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.12.4
  - @justeattakeaway/pie-webc-core@3.0.0

## 0.7.4

### Patch Changes

- Updated dependencies [[`6d7157b`](https://github.com/justeattakeaway/pie/commit/6d7157b6a2fb54f8136427c76220e5beaeee8575), [`e68681a`](https://github.com/justeattakeaway/pie/commit/e68681ac1b3242e88240a65446164522d048c26e)]:
  - @justeattakeaway/pie-webc-core@2.0.0
  - @justeattakeaway/pie-toast@0.12.3

## 0.7.3

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.12.2

## 0.7.2

### Patch Changes

- Updated dependencies [[`6b9948d`](https://github.com/justeattakeaway/pie/commit/6b9948d287948d98c11ee81e5d7013bed141a77f)]:
  - @justeattakeaway/pie-toast@0.12.1

## 0.7.1

### Patch Changes

- Updated dependencies [[`a58797b`](https://github.com/justeattakeaway/pie/commit/a58797b07e69cdafdee86ea10eac1285f942d600)]:
  - @justeattakeaway/pie-toast@0.12.0

## 0.7.0

### Minor Changes

- [Updated] - use the :dir() pseudo-class for RTL styling instead of the RTL mixin to ensure proper support during SSR. ([#2518](https://github.com/justeattakeaway/pie/pull/2518)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- Updated dependencies [[`afd39cf`](https://github.com/justeattakeaway/pie/commit/afd39cfd880f10fad92c2e2d8023dace26110229), [`afd39cf`](https://github.com/justeattakeaway/pie/commit/afd39cfd880f10fad92c2e2d8023dace26110229)]:
  - @justeattakeaway/pie-webc-core@1.1.0
  - @justeattakeaway/pie-toast@0.11.1

## 0.6.4

### Patch Changes

- Updated dependencies [[`7031ae2`](https://github.com/justeattakeaway/pie/commit/7031ae2d37f9234108686a02cbb343ef4aab65c3)]:
  - @justeattakeaway/pie-toast@0.11.0

## 0.6.3

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.10.2

## 0.6.2

### Patch Changes

- [Fixed] - setting custom position blocks page interaction and the position is not maintained during page scroll. ([#2469](https://github.com/justeattakeaway/pie/pull/2469)) by [@raoufswe](https://github.com/raoufswe)

## 0.6.1

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.10.1

## 0.6.0

### Minor Changes

- [Added] - support custom rendering positions for the toast provider ([#2435](https://github.com/justeattakeaway/pie/pull/2435)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- Updated dependencies [[`a790653`](https://github.com/justeattakeaway/pie/commit/a790653fabfa9301ea4d0cb89899ee50ae10ffab), [`a790653`](https://github.com/justeattakeaway/pie/commit/a790653fabfa9301ea4d0cb89899ee50ae10ffab)]:
  - @justeattakeaway/pie-toast@0.10.0

## 0.5.7

### Patch Changes

- [Changed] - Add consistent git info and storybook url to package.json file ([#2443](https://github.com/justeattakeaway/pie/pull/2443)) by [@jamieomaguire](https://github.com/jamieomaguire)

- Updated dependencies [[`d63ca7c`](https://github.com/justeattakeaway/pie/commit/d63ca7ccb1a40619f0118bc436550c6c02f70309)]:
  - @justeattakeaway/pie-toast@0.9.7

## 0.5.6

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.9.6

## 0.5.5

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.9.5

## 0.5.4

### Patch Changes

- [Changed] - add docs to readme ([#2395](https://github.com/justeattakeaway/pie/pull/2395)) by [@jamieomaguire](https://github.com/jamieomaguire)

- Updated dependencies [[`80d36c5`](https://github.com/justeattakeaway/pie/commit/80d36c5877ba3dc5eceda05e7b2c6d72729cdc4f)]:
  - @justeattakeaway/pie-toast@0.9.4

## 0.5.3

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.9.3

## 0.5.2

### Patch Changes

- Updated dependencies [[`8866307`](https://github.com/justeattakeaway/pie/commit/8866307deed67e698088e731bb87e5e6db45f0e3)]:
  - @justeattakeaway/pie-webc-core@1.0.0
  - @justeattakeaway/pie-toast@0.9.2

## 0.5.1

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.9.1

## 0.5.0

### Minor Changes

- [Changed] - Use lit customElement decorator ([#2286](https://github.com/justeattakeaway/pie/pull/2286)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`07b8fca`](https://github.com/justeattakeaway/pie/commit/07b8fca26662f794e8e5f6137b1ee7c7f755f6b0), [`07b8fca`](https://github.com/justeattakeaway/pie/commit/07b8fca26662f794e8e5f6137b1ee7c7f755f6b0)]:
  - @justeattakeaway/pie-webc-core@0.26.0
  - @justeattakeaway/pie-toast@0.9.0

## 0.4.2

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.8.4

## 0.4.1

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.8.3

## 0.4.0

### Minor Changes

- [Added] - `--toast-provider-z-index` CSS custom property that allows users to override the stacking order of the toast provider. ([#2317](https://github.com/justeattakeaway/pie/pull/2317)) by [@thejfreitas](https://github.com/thejfreitas)

## 0.3.2

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.8.2

## 0.3.1

### Patch Changes

- [Changed] - use a centralised TS declaration file for common duplicated declares ([#2303](https://github.com/justeattakeaway/pie/pull/2303)) by [@jamieomaguire](https://github.com/jamieomaguire)

- Updated dependencies [[`edb0490`](https://github.com/justeattakeaway/pie/commit/edb049031b49a1d8a752c93db4cb164aa90eed3e)]:
  - @justeattakeaway/pie-webc-core@0.25.1
  - @justeattakeaway/pie-toast@0.8.1

## 0.3.0

### Minor Changes

- [Changed] - Add a v property to all components using vite to bake the version number into the code ([#2301](https://github.com/justeattakeaway/pie/pull/2301)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`87e902f`](https://github.com/justeattakeaway/pie/commit/87e902f4995af214770200e430eaec2bad7d21b3)]:
  - @justeattakeaway/pie-webc-core@0.25.0
  - @justeattakeaway/pie-toast@0.8.0

## 0.2.8

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.7.8

## 0.2.7

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.7.7

## 0.2.6

### Patch Changes

- [Added] - repository and homepage references to packages ([#2246](https://github.com/justeattakeaway/pie/pull/2246)) by [@ashleynolan](https://github.com/ashleynolan)

- Updated dependencies [[`46ebcee`](https://github.com/justeattakeaway/pie/commit/46ebceec9e0a16f9b4663daa72091abf687e839f)]:
  - @justeattakeaway/pie-toast@0.7.6

## 0.2.5

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.7.5

## 0.2.4

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.7.4

## 0.2.3

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.7.3

## 0.2.2

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.7.2

## 0.2.1

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-toast@0.7.1

## 0.2.0

### Minor Changes

- [Changed] - move the toast and toast provider components to beta ([#2144](https://github.com/justeattakeaway/pie/pull/2144)) by [@raoufswe](https://github.com/raoufswe)

- [Changed] - improve component typing ([#2104](https://github.com/justeattakeaway/pie/pull/2104)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- Updated dependencies [[`6820b64`](https://github.com/justeattakeaway/pie/commit/6820b64a2cc4b10653829d3b87228fa1b1758c6d)]:
  - @justeattakeaway/pie-toast@0.7.0

## 0.1.0

### Minor Changes

- [Added] - priority order for the toast provider ([#2098](https://github.com/justeattakeaway/pie/pull/2098)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- Updated dependencies [[`109dd8e`](https://github.com/justeattakeaway/pie/commit/109dd8ec7af3cf9bbacc0af1c7c18a17e62c8fa1)]:
  - @justeattakeaway/pie-toast@0.6.0
