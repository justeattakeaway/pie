# @justeattakeaway/pie-cookie-banner

## 1.12.10

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-icon-button@2.9.1
  - @justeattakeaway/pie-link@1.5.17
  - @justeattakeaway/pie-modal@1.27.24
  - @justeattakeaway/pie-switch@2.7.16

## 1.12.9

### Patch Changes

- [Updated] - `dompurify` to `3.5.2` to address high-risk XSS vulnerabilities ([#3415](https://github.com/justeattakeaway/pie/pull/3415)) by [@fernandofranca](https://github.com/fernandofranca)

## 1.12.8

### Patch Changes

- Updated dependencies [[`97ecc27`](https://github.com/justeattakeaway/pie/commit/97ecc27a747230d538266dd6434ad784b4c7dc14), [`c852b19`](https://github.com/justeattakeaway/pie/commit/c852b196e3ce21cac1b729ffbc864903661c7030)]:
  - @justeattakeaway/pie-button@1.17.0
  - @justeattakeaway/pie-icon-button@2.9.0
  - @justeattakeaway/pie-webc-core@22.2.0
  - @justeattakeaway/pie-modal@1.27.23
  - @justeattakeaway/pie-divider@1.5.42
  - @justeattakeaway/pie-link@1.5.16
  - @justeattakeaway/pie-switch@2.7.15

## 1.12.7

### Patch Changes

- [Changed] - Published to npm with trusted publishing, so each version on npm shows the commit and workflow run that built it. ([#3373](https://github.com/justeattakeaway/pie/pull/3373)) by [@siggerzz](https://github.com/siggerzz)

- Updated dependencies [[`cf43f53`](https://github.com/justeattakeaway/pie/commit/cf43f5376a3851bd2f76383d6df73ac7ed1c8bbf)]:
  - @justeattakeaway/pie-button@1.16.4
  - @justeattakeaway/pie-divider@1.5.41
  - @justeattakeaway/pie-icon-button@2.8.7
  - @justeattakeaway/pie-link@1.5.15
  - @justeattakeaway/pie-modal@1.27.22
  - @justeattakeaway/pie-switch@2.7.14
  - @justeattakeaway/pie-webc-core@22.1.2

## 1.12.6

### Patch Changes

- Updated dependencies [[`31ebe71`](https://github.com/justeattakeaway/pie/commit/31ebe715f3e5971b13cbf7cffb7aa7c2d42364c1)]:
  - @justeattakeaway/pie-button@1.16.3
  - @justeattakeaway/pie-switch@2.7.13
  - @justeattakeaway/pie-modal@1.27.21

## 1.12.5

### Patch Changes

- Updated dependencies [[`a87d3ed`](https://github.com/justeattakeaway/pie/commit/a87d3ed3127dd7a79389b1edd9fdffc9076f46c2)]:
  - @justeattakeaway/pie-webc-core@22.1.1
  - @justeattakeaway/pie-button@1.16.2
  - @justeattakeaway/pie-divider@1.5.40
  - @justeattakeaway/pie-icon-button@2.8.6
  - @justeattakeaway/pie-link@1.5.14
  - @justeattakeaway/pie-modal@1.27.20
  - @justeattakeaway/pie-switch@2.7.12

## 1.12.4

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-icon-button@2.8.5
  - @justeattakeaway/pie-link@1.5.13
  - @justeattakeaway/pie-modal@1.27.19
  - @justeattakeaway/pie-switch@2.7.11

## 1.12.3

### Patch Changes

- Updated dependencies [[`7dff68c`](https://github.com/justeattakeaway/pie/commit/7dff68ca731b7ad07387aa2da23ac51a8d030fb7)]:
  - @justeattakeaway/pie-webc-core@22.1.0
  - @justeattakeaway/pie-button@1.16.1
  - @justeattakeaway/pie-divider@1.5.39
  - @justeattakeaway/pie-icon-button@2.8.4
  - @justeattakeaway/pie-link@1.5.12
  - @justeattakeaway/pie-modal@1.27.18
  - @justeattakeaway/pie-switch@2.7.10

## 1.12.2

### Patch Changes

- Updated dependencies [[`5a5d2e5`](https://github.com/justeattakeaway/pie/commit/5a5d2e50b6d04dc7b02e71b89187fc2b48b5150c)]:
  - @justeattakeaway/pie-button@1.16.0
  - @justeattakeaway/pie-modal@1.27.17
  - @justeattakeaway/pie-icon-button@2.8.3
  - @justeattakeaway/pie-link@1.5.11
  - @justeattakeaway/pie-switch@2.7.9

## 1.12.1

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-icon-button@2.8.2
  - @justeattakeaway/pie-link@1.5.10
  - @justeattakeaway/pie-modal@1.27.16
  - @justeattakeaway/pie-switch@2.7.8

## 1.12.0

### Minor Changes

- [Added] - new `--cb-max-inline-size` custom property ([#3267](https://github.com/justeattakeaway/pie/pull/3267)) by [@xander-marjoram](https://github.com/xander-marjoram)

## 1.11.0

### Minor Changes

- [Added] - New optional `shouldFocusOnOpen` prop. When true, focus moves to the banner dialog when it is displayed on mount, so screen readers announce it. Intended only for when the banner is opened in response to a user action; on initial page load focus remains untouched. ([#3263](https://github.com/justeattakeaway/pie/pull/3263)) by [@dandel10n](https://github.com/dandel10n)

  [Fixed] - Cookie banner is now announced as a labelled dialog by screen readers. The banner container uses `role="dialog"` with `aria-labelledby` referencing the visible "Cookies" title and `aria-describedby` referencing the banner description text (WCAG 4.1.2 Name, Role, Value). Focus also moves to the banner whenever it reappears after the "Manage preferences" modal is closed via the back button.

## 1.10.22

### Patch Changes

- Updated dependencies [[`ed9fd36`](https://github.com/justeattakeaway/pie/commit/ed9fd3620fd4d43c672f8f8202bf3835683fb88e)]:
  - @justeattakeaway/pie-webc-core@22.0.1
  - @justeattakeaway/pie-button@1.15.1
  - @justeattakeaway/pie-divider@1.5.38
  - @justeattakeaway/pie-icon-button@2.8.1
  - @justeattakeaway/pie-link@1.5.9
  - @justeattakeaway/pie-modal@1.27.15
  - @justeattakeaway/pie-switch@2.7.7

## 1.10.21

### Patch Changes

- Updated dependencies [[`bd3669f`](https://github.com/justeattakeaway/pie/commit/bd3669f25cc69120c1430cfc6ae48638a2512bb2), [`bd3669f`](https://github.com/justeattakeaway/pie/commit/bd3669f25cc69120c1430cfc6ae48638a2512bb2)]:
  - @justeattakeaway/pie-button@1.15.0
  - @justeattakeaway/pie-icon-button@2.8.0
  - @justeattakeaway/pie-modal@1.27.14

## 1.10.20

### Patch Changes

- Updated dependencies [[`c58c82f`](https://github.com/justeattakeaway/pie/commit/c58c82f4a0a19fa01122879964d7c3c9a03a3126)]:
  - @justeattakeaway/pie-modal@1.27.13
  - @justeattakeaway/pie-button@1.14.18
  - @justeattakeaway/pie-divider@1.5.37
  - @justeattakeaway/pie-icon-button@2.7.35
  - @justeattakeaway/pie-link@1.5.8
  - @justeattakeaway/pie-switch@2.7.6
  - @justeattakeaway/pie-webc-core@22.0.0

## 1.10.19

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-button@1.14.17
  - @justeattakeaway/pie-divider@1.5.36
  - @justeattakeaway/pie-icon-button@2.7.34
  - @justeattakeaway/pie-link@1.5.7
  - @justeattakeaway/pie-modal@1.27.12
  - @justeattakeaway/pie-switch@2.7.5
  - @justeattakeaway/pie-webc-core@21.0.0

## 1.10.18

### Patch Changes

- Updated dependencies [[`8dab2b0`](https://github.com/justeattakeaway/pie/commit/8dab2b06506aab34091f69bea5204f278f302947), [`8d876f1`](https://github.com/justeattakeaway/pie/commit/8d876f1fed5ca82f9349056ebcf8251218365107)]:
  - @justeattakeaway/pie-button@1.14.16
  - @justeattakeaway/pie-link@1.5.6
  - @justeattakeaway/pie-modal@1.27.11

## 1.10.17

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-button@1.14.15
  - @justeattakeaway/pie-divider@1.5.35
  - @justeattakeaway/pie-icon-button@2.7.33
  - @justeattakeaway/pie-link@1.5.5
  - @justeattakeaway/pie-modal@1.27.10
  - @justeattakeaway/pie-switch@2.7.4
  - @justeattakeaway/pie-webc-core@20.0.0

## 1.10.16

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-button@1.14.14
  - @justeattakeaway/pie-divider@1.5.34
  - @justeattakeaway/pie-icon-button@2.7.32
  - @justeattakeaway/pie-link@1.5.4
  - @justeattakeaway/pie-modal@1.27.9
  - @justeattakeaway/pie-switch@2.7.3
  - @justeattakeaway/pie-webc-core@19.0.0

## 1.10.15

### Patch Changes

- Updated dependencies [[`1f18eb3`](https://github.com/justeattakeaway/pie/commit/1f18eb30a864a747249428dd2af28c3efe233577)]:
  - @justeattakeaway/pie-icon-button@2.7.31
  - @justeattakeaway/pie-link@1.5.3
  - @justeattakeaway/pie-modal@1.27.8
  - @justeattakeaway/pie-switch@2.7.2

## 1.10.14

### Patch Changes

- Updated dependencies [[`dbe46d3`](https://github.com/justeattakeaway/pie/commit/dbe46d396da315065477f4418cf07b9136c6b4d6)]:
  - @justeattakeaway/pie-webc-core@18.1.0
  - @justeattakeaway/pie-button@1.14.13
  - @justeattakeaway/pie-divider@1.5.33
  - @justeattakeaway/pie-icon-button@2.7.30
  - @justeattakeaway/pie-link@1.5.2
  - @justeattakeaway/pie-modal@1.27.7
  - @justeattakeaway/pie-switch@2.7.1

## 1.10.13

### Patch Changes

- Updated dependencies [[`7ffea3e`](https://github.com/justeattakeaway/pie/commit/7ffea3e1e5cce65d2b881d8e6f37aa2d1489a02c)]:
  - @justeattakeaway/pie-switch@2.7.0

## 1.10.12

### Patch Changes

- Updated dependencies [[`03f7ff1`](https://github.com/justeattakeaway/pie/commit/03f7ff129f1a30f14be2fa75d72a23b9ac54b2bc)]:
  - @justeattakeaway/pie-modal@1.27.6
  - @justeattakeaway/pie-button@1.14.12
  - @justeattakeaway/pie-divider@1.5.32
  - @justeattakeaway/pie-icon-button@2.7.29
  - @justeattakeaway/pie-link@1.5.1
  - @justeattakeaway/pie-switch@2.6.3
  - @justeattakeaway/pie-webc-core@18.0.0

## 1.10.11

### Patch Changes

- Updated dependencies [[`f8b946b`](https://github.com/justeattakeaway/pie/commit/f8b946b40ddde0842f269be2fa854668beb42614)]:
  - @justeattakeaway/pie-link@1.5.0
  - @justeattakeaway/pie-button@1.14.11
  - @justeattakeaway/pie-divider@1.5.31
  - @justeattakeaway/pie-icon-button@2.7.28
  - @justeattakeaway/pie-modal@1.27.5
  - @justeattakeaway/pie-switch@2.6.2
  - @justeattakeaway/pie-webc-core@17.0.0

## 1.10.10

### Patch Changes

- Updated dependencies [[`e9ef549`](https://github.com/justeattakeaway/pie/commit/e9ef54989cea1df4f77b9bb2923390318d00fa5e)]:
  - @justeattakeaway/pie-webc-core@16.1.1
  - @justeattakeaway/pie-button@1.14.10
  - @justeattakeaway/pie-divider@1.5.30
  - @justeattakeaway/pie-icon-button@2.7.27
  - @justeattakeaway/pie-link@1.4.1
  - @justeattakeaway/pie-modal@1.27.4
  - @justeattakeaway/pie-switch@2.6.1

## 1.10.9

### Patch Changes

- Updated dependencies [[`4417c95`](https://github.com/justeattakeaway/pie/commit/4417c957e83f3a94018f1c7ea29d01d34ee70ebe)]:
  - @justeattakeaway/pie-link@1.4.0

## 1.10.8

### Patch Changes

- Updated dependencies [[`5c81001`](https://github.com/justeattakeaway/pie/commit/5c8100176581b9d2386c02de682e32c4b7e4fa0b)]:
  - @justeattakeaway/pie-switch@2.6.0

## 1.10.7

### Patch Changes

- Updated dependencies [[`d7e5d5d`](https://github.com/justeattakeaway/pie/commit/d7e5d5d211be24a29cff33b077509d5cf4b6289b), [`d7e5d5d`](https://github.com/justeattakeaway/pie/commit/d7e5d5d211be24a29cff33b077509d5cf4b6289b)]:
  - @justeattakeaway/pie-webc-core@16.1.0
  - @justeattakeaway/pie-button@1.14.9
  - @justeattakeaway/pie-divider@1.5.29
  - @justeattakeaway/pie-icon-button@2.7.26
  - @justeattakeaway/pie-link@1.3.41
  - @justeattakeaway/pie-modal@1.27.3
  - @justeattakeaway/pie-switch@2.5.6

## 1.10.6

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-modal@1.27.2
  - @justeattakeaway/pie-icon-button@2.7.25
  - @justeattakeaway/pie-link@1.3.40
  - @justeattakeaway/pie-switch@2.5.5

## 1.10.5

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-icon-button@2.7.24
  - @justeattakeaway/pie-link@1.3.39
  - @justeattakeaway/pie-modal@1.27.1
  - @justeattakeaway/pie-switch@2.5.4

## 1.10.4

### Patch Changes

- Updated dependencies [[`56c23f1`](https://github.com/justeattakeaway/pie/commit/56c23f194ccb55e4cc064f7426022341dfacef39)]:
  - @justeattakeaway/pie-modal@1.27.0
  - @justeattakeaway/pie-button@1.14.8
  - @justeattakeaway/pie-divider@1.5.28
  - @justeattakeaway/pie-icon-button@2.7.23
  - @justeattakeaway/pie-link@1.3.38
  - @justeattakeaway/pie-switch@2.5.3
  - @justeattakeaway/pie-webc-core@16.0.0

## 1.10.3

### Patch Changes

- Updated dependencies [[`3f3e72b`](https://github.com/justeattakeaway/pie/commit/3f3e72bd9264df646f057adeae985c87867330b4)]:
  - @justeattakeaway/pie-button@1.14.7
  - @justeattakeaway/pie-modal@1.26.15
  - @justeattakeaway/pie-icon-button@2.7.22

## 1.10.2

### Patch Changes

- Updated dependencies [[`65d311c`](https://github.com/justeattakeaway/pie/commit/65d311c928cb2f630a9c4c810874e8ea46bee4e2)]:
  - @justeattakeaway/pie-modal@1.26.14

## 1.10.1

### Patch Changes

- Updated dependencies [[`1926dd6`](https://github.com/justeattakeaway/pie/commit/1926dd6a8e486dd8af9a532b8addb67a5c1cdc8b), [`1926dd6`](https://github.com/justeattakeaway/pie/commit/1926dd6a8e486dd8af9a532b8addb67a5c1cdc8b), [`1926dd6`](https://github.com/justeattakeaway/pie/commit/1926dd6a8e486dd8af9a532b8addb67a5c1cdc8b)]:
  - @justeattakeaway/pie-webc-core@15.1.0
  - @justeattakeaway/pie-switch@2.5.2
  - @justeattakeaway/pie-button@1.14.6
  - @justeattakeaway/pie-divider@1.5.27
  - @justeattakeaway/pie-icon-button@2.7.21
  - @justeattakeaway/pie-link@1.3.37
  - @justeattakeaway/pie-modal@1.26.13

## 1.10.0

### Minor Changes

- [Added] - `personalizedLabel` and `personalizedDescription` props to `pie-cookie-banner` allowing consumers to override the personalised preference label and description in the "Manage preferences" modal ([#2965](https://github.com/justeattakeaway/pie/pull/2965)) by [@gundabathula-jatin](https://github.com/gundabathula-jatin)

### Patch Changes

- Updated dependencies [[`a320798`](https://github.com/justeattakeaway/pie/commit/a320798003252582e5c8360e8510a43cf74e3d36)]:
  - @justeattakeaway/pie-webc-core@15.0.1
  - @justeattakeaway/pie-button@1.14.5
  - @justeattakeaway/pie-divider@1.5.26
  - @justeattakeaway/pie-icon-button@2.7.20
  - @justeattakeaway/pie-link@1.3.36
  - @justeattakeaway/pie-modal@1.26.12
  - @justeattakeaway/pie-switch@2.5.1

## 1.9.1

### Patch Changes

- Updated dependencies [[`8541dad`](https://github.com/justeattakeaway/pie/commit/8541daddd017bec6b16ac4e0c579bae47d38e8e4)]:
  - @justeattakeaway/pie-switch@2.5.0

## 1.9.0

### Minor Changes

- [Added] - Rich text (<a>) support for per-category cookie descriptions, sanitised with DOMPurify ([#2916](https://github.com/justeattakeaway/pie/pull/2916)) by [@kianiehsan66](https://github.com/kianiehsan66)

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-modal@1.26.11
  - @justeattakeaway/pie-button@1.14.4
  - @justeattakeaway/pie-divider@1.5.25
  - @justeattakeaway/pie-icon-button@2.7.19
  - @justeattakeaway/pie-link@1.3.35
  - @justeattakeaway/pie-switch@2.4.2
  - @justeattakeaway/pie-webc-core@15.0.0

## 1.8.3

### Patch Changes

- Updated dependencies [[`a73efa4`](https://github.com/justeattakeaway/pie/commit/a73efa4ec337007d3e6fda0817441aef63e16e37)]:
  - @justeattakeaway/pie-button@1.14.3
  - @justeattakeaway/pie-icon-button@2.7.18
  - @justeattakeaway/pie-link@1.3.34
  - @justeattakeaway/pie-modal@1.26.10

## 1.8.2

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-icon-button@2.7.17
  - @justeattakeaway/pie-link@1.3.33
  - @justeattakeaway/pie-modal@1.26.9
  - @justeattakeaway/pie-switch@2.4.1

## 1.8.1

### Patch Changes

- Updated dependencies [[`8722cb0`](https://github.com/justeattakeaway/pie/commit/8722cb0a609aca99296680c474fefae55fd4b974)]:
  - @justeattakeaway/pie-switch@2.4.0

## 1.8.0

### Minor Changes

- [Added] - ARIA labels to switches in Manage preferences ([#2907](https://github.com/justeattakeaway/pie/pull/2907)) by [@LTurns](https://github.com/LTurns)

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-icon-button@2.7.16
  - @justeattakeaway/pie-link@1.3.32
  - @justeattakeaway/pie-modal@1.26.8
  - @justeattakeaway/pie-switch@2.3.34

## 1.7.31

### Patch Changes

- [Changed] - script invocation patterns, replacing npx with yarn ([#2891](https://github.com/justeattakeaway/pie/pull/2891)) by [@fernandofranca](https://github.com/fernandofranca)

- Updated dependencies [[`383b940`](https://github.com/justeattakeaway/pie/commit/383b9408d880e6fcd3576a80a9fd2c42cd75bb9d)]:
  - @justeattakeaway/pie-icon-button@2.7.15
  - @justeattakeaway/pie-webc-core@14.0.2
  - @justeattakeaway/pie-divider@1.5.24
  - @justeattakeaway/pie-button@1.14.2
  - @justeattakeaway/pie-switch@2.3.33
  - @justeattakeaway/pie-modal@1.26.7
  - @justeattakeaway/pie-link@1.3.31

## 1.7.30

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-icon-button@2.7.14
  - @justeattakeaway/pie-link@1.3.30
  - @justeattakeaway/pie-modal@1.26.6
  - @justeattakeaway/pie-switch@2.3.32

## 1.7.29

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-icon-button@2.7.13
  - @justeattakeaway/pie-link@1.3.29
  - @justeattakeaway/pie-modal@1.26.5
  - @justeattakeaway/pie-switch@2.3.31

## 1.7.28

### Patch Changes

- [Updated] - `@custom-elements-manifest/analyzer` to version that fixes issue with new version of TS - https://github.com/open-wc/custom-elements-manifest/blob/master/packages/analyzer/CHANGELOG.md#release-094 ([#2850](https://github.com/justeattakeaway/pie/pull/2850)) by [@siggerzz](https://github.com/siggerzz)

- Updated dependencies [[`65bccca`](https://github.com/justeattakeaway/pie/commit/65bccca98915636b68b630d8e5e57ecc45ba6f15)]:
  - @justeattakeaway/pie-button@1.14.1
  - @justeattakeaway/pie-divider@1.5.23
  - @justeattakeaway/pie-icon-button@2.7.12
  - @justeattakeaway/pie-link@1.3.28
  - @justeattakeaway/pie-modal@1.26.4
  - @justeattakeaway/pie-switch@2.3.30

## 1.7.27

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-icon-button@2.7.11
  - @justeattakeaway/pie-link@1.3.27
  - @justeattakeaway/pie-modal@1.26.3
  - @justeattakeaway/pie-switch@2.3.29

## 1.7.26

### Patch Changes

- [Updated] - custom-elements-manifest.config to use shared config from @justeattakeaway/pie-components-config ([#2826](https://github.com/justeattakeaway/pie/pull/2826)) by [@siggerzz](https://github.com/siggerzz)

- Updated dependencies [[`c5428be`](https://github.com/justeattakeaway/pie/commit/c5428be201dd7b55ded2928f7308a56ca7fa1da9), [`908d04a`](https://github.com/justeattakeaway/pie/commit/908d04ae13b7c4512a8d36fb67f8b9746dfaeafb)]:
  - @justeattakeaway/pie-icon-button@2.7.10
  - @justeattakeaway/pie-divider@1.5.22
  - @justeattakeaway/pie-button@1.14.0
  - @justeattakeaway/pie-switch@2.3.28
  - @justeattakeaway/pie-modal@1.26.2
  - @justeattakeaway/pie-link@1.3.26

## 1.7.25

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-icon-button@2.7.9
  - @justeattakeaway/pie-link@1.3.25
  - @justeattakeaway/pie-modal@1.26.1
  - @justeattakeaway/pie-switch@2.3.27

## 1.7.24

### Patch Changes

- Updated dependencies [[`ea7eeca`](https://github.com/justeattakeaway/pie/commit/ea7eeca4cb8803747eda63307d59c55b427df398)]:
  - @justeattakeaway/pie-modal@1.26.0
  - @justeattakeaway/pie-icon-button@2.7.8
  - @justeattakeaway/pie-link@1.3.24
  - @justeattakeaway/pie-switch@2.3.26

## 1.7.23

### Patch Changes

- Updated dependencies [[`38e002f`](https://github.com/justeattakeaway/pie/commit/38e002fbf1be6f64c0937c93645adaf112bfeb77)]:
  - @justeattakeaway/pie-webc-core@14.0.1
  - @justeattakeaway/pie-button@1.13.4
  - @justeattakeaway/pie-divider@1.5.21
  - @justeattakeaway/pie-icon-button@2.7.7
  - @justeattakeaway/pie-link@1.3.23
  - @justeattakeaway/pie-modal@1.25.13
  - @justeattakeaway/pie-switch@2.3.25

## 1.7.22

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-button@1.13.3
  - @justeattakeaway/pie-divider@1.5.20
  - @justeattakeaway/pie-icon-button@2.7.6
  - @justeattakeaway/pie-link@1.3.22
  - @justeattakeaway/pie-modal@1.25.12
  - @justeattakeaway/pie-switch@2.3.24
  - @justeattakeaway/pie-webc-core@14.0.0

## 1.7.21

### Patch Changes

- Updated dependencies [[`31249c6`](https://github.com/justeattakeaway/pie/commit/31249c613e473c60d534551c7d6f2d768ad0d892)]:
  - @justeattakeaway/pie-modal@1.25.11
  - @justeattakeaway/pie-link@1.3.21
  - @justeattakeaway/pie-button@1.13.2
  - @justeattakeaway/pie-divider@1.5.19
  - @justeattakeaway/pie-icon-button@2.7.5
  - @justeattakeaway/pie-switch@2.3.23
  - @justeattakeaway/pie-webc-core@13.0.0

## 1.7.20

### Patch Changes

- [Added] - locale files for Canada to support cookie banner regional content ([#2737](https://github.com/justeattakeaway/pie/pull/2737)) by [@cacuba](https://github.com/cacuba)

## 1.7.19

### Patch Changes

- [Fixed] - Applied `width: 100%` to the `pie-button` host element when `isFullWidth` is set, ensuring buttons span full width in flex, grid, and block layouts. ([#2736](https://github.com/justeattakeaway/pie/pull/2736)) by [@raoufswe](https://github.com/raoufswe)

  [Updated] - `pie-cookie-banner`, `pie-modal`, and `pie-notification` to reset button width on desktop.

- Updated dependencies [[`402ec79`](https://github.com/justeattakeaway/pie/commit/402ec79fb3ed5f77c241d19c09cff7bd66fe4e90)]:
  - @justeattakeaway/pie-button@1.13.1
  - @justeattakeaway/pie-modal@1.25.10

## 1.7.18

### Patch Changes

- Updated dependencies [[`76e0750`](https://github.com/justeattakeaway/pie/commit/76e0750169bb9894b95548e9acee09a8ab339f5c)]:
  - @justeattakeaway/pie-button@1.13.0
  - @justeattakeaway/pie-modal@1.25.9
  - @justeattakeaway/pie-divider@1.5.18
  - @justeattakeaway/pie-icon-button@2.7.4
  - @justeattakeaway/pie-link@1.3.20
  - @justeattakeaway/pie-switch@2.3.22
  - @justeattakeaway/pie-webc-core@12.0.0

## 1.7.17

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-icon-button@2.7.3
  - @justeattakeaway/pie-link@1.3.19
  - @justeattakeaway/pie-modal@1.25.8
  - @justeattakeaway/pie-switch@2.3.21
  - @justeattakeaway/pie-button@1.12.9
  - @justeattakeaway/pie-divider@1.5.17
  - @justeattakeaway/pie-webc-core@11.0.2

## 1.7.16

### Patch Changes

- [Fixed] - enable pie-design-tokens rule and fix violations ([#2720](https://github.com/justeattakeaway/pie/pull/2720)) by [@raoufswe](https://github.com/raoufswe)

- Updated dependencies []:
  - @justeattakeaway/pie-button@1.12.8
  - @justeattakeaway/pie-divider@1.5.16
  - @justeattakeaway/pie-icon-button@2.7.2
  - @justeattakeaway/pie-link@1.3.18
  - @justeattakeaway/pie-modal@1.25.7
  - @justeattakeaway/pie-switch@2.3.20
  - @justeattakeaway/pie-webc-core@11.0.1

## 1.7.15

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-button@1.12.7
  - @justeattakeaway/pie-divider@1.5.15
  - @justeattakeaway/pie-icon-button@2.7.1
  - @justeattakeaway/pie-link@1.3.17
  - @justeattakeaway/pie-modal@1.25.6
  - @justeattakeaway/pie-switch@2.3.19
  - @justeattakeaway/pie-webc-core@11.0.0

## 1.7.14

### Patch Changes

- Updated dependencies [[`443571d`](https://github.com/justeattakeaway/pie/commit/443571d17978a575711cbc73918bc0ee1461ea2b)]:
  - @justeattakeaway/pie-icon-button@2.7.0
  - @justeattakeaway/pie-modal@1.25.5

## 1.7.13

### Patch Changes

- Updated dependencies [[`e0d34b4`](https://github.com/justeattakeaway/pie/commit/e0d34b489ba7704bc323a15bdbf6dec120c235c2)]:
  - @justeattakeaway/pie-divider@1.5.14

## 1.7.12

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-button@1.12.6
  - @justeattakeaway/pie-divider@1.5.13
  - @justeattakeaway/pie-icon-button@2.6.7
  - @justeattakeaway/pie-link@1.3.16
  - @justeattakeaway/pie-modal@1.25.4
  - @justeattakeaway/pie-switch@2.3.18
  - @justeattakeaway/pie-webc-core@10.0.0

## 1.7.11

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-button@1.12.5
  - @justeattakeaway/pie-divider@1.5.12
  - @justeattakeaway/pie-icon-button@2.6.6
  - @justeattakeaway/pie-link@1.3.15
  - @justeattakeaway/pie-modal@1.25.3
  - @justeattakeaway/pie-switch@2.3.17
  - @justeattakeaway/pie-webc-core@9.0.0

## 1.7.10

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-button@1.12.4
  - @justeattakeaway/pie-divider@1.5.11
  - @justeattakeaway/pie-icon-button@2.6.5
  - @justeattakeaway/pie-link@1.3.14
  - @justeattakeaway/pie-modal@1.25.2
  - @justeattakeaway/pie-switch@2.3.16
  - @justeattakeaway/pie-webc-core@8.0.1

## 1.7.9

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-button@1.12.3
  - @justeattakeaway/pie-divider@1.5.10
  - @justeattakeaway/pie-icon-button@2.6.4
  - @justeattakeaway/pie-link@1.3.13
  - @justeattakeaway/pie-modal@1.25.1
  - @justeattakeaway/pie-switch@2.3.15
  - @justeattakeaway/pie-webc-core@8.0.0

## 1.7.8

### Patch Changes

- Updated dependencies [[`09b544f`](https://github.com/justeattakeaway/pie/commit/09b544fff345f95d84e11d96b45620411ee99793), [`8e693f3`](https://github.com/justeattakeaway/pie/commit/8e693f3010125d5367584e4e5e8934f8ecf2f42d)]:
  - @justeattakeaway/pie-modal@1.25.0
  - @justeattakeaway/pie-button@1.12.2
  - @justeattakeaway/pie-divider@1.5.9
  - @justeattakeaway/pie-icon-button@2.6.3
  - @justeattakeaway/pie-link@1.3.12
  - @justeattakeaway/pie-switch@2.3.14
  - @justeattakeaway/pie-webc-core@7.0.0

## 1.7.7

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-button@1.12.1
  - @justeattakeaway/pie-divider@1.5.8
  - @justeattakeaway/pie-icon-button@2.6.2
  - @justeattakeaway/pie-link@1.3.11
  - @justeattakeaway/pie-modal@1.24.4
  - @justeattakeaway/pie-switch@2.3.13
  - @justeattakeaway/pie-webc-core@6.0.2

## 1.7.6

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-icon-button@2.6.1
  - @justeattakeaway/pie-link@1.3.10
  - @justeattakeaway/pie-modal@1.24.3
  - @justeattakeaway/pie-switch@2.3.12

## 1.7.5

### Patch Changes

- Updated dependencies [[`84bfb40`](https://github.com/justeattakeaway/pie/commit/84bfb4063d5012c234fe5801716c401a5a737ad9), [`84bfb40`](https://github.com/justeattakeaway/pie/commit/84bfb4063d5012c234fe5801716c401a5a737ad9), [`84bfb40`](https://github.com/justeattakeaway/pie/commit/84bfb4063d5012c234fe5801716c401a5a737ad9), [`84bfb40`](https://github.com/justeattakeaway/pie/commit/84bfb4063d5012c234fe5801716c401a5a737ad9)]:
  - @justeattakeaway/pie-button@1.12.0
  - @justeattakeaway/pie-modal@1.24.2

## 1.7.4

### Patch Changes

- Updated dependencies [[`dda9b03`](https://github.com/justeattakeaway/pie/commit/dda9b0330125a36eddf1ad48add869aac801470b)]:
  - @justeattakeaway/pie-icon-button@2.6.0
  - @justeattakeaway/pie-modal@1.24.1
  - @justeattakeaway/pie-button@1.11.1

## 1.7.3

### Patch Changes

- Updated dependencies [[`ca28e6d`](https://github.com/justeattakeaway/pie/commit/ca28e6d353d242a472cb07ac3a7c2ad247a59758), [`ca28e6d`](https://github.com/justeattakeaway/pie/commit/ca28e6d353d242a472cb07ac3a7c2ad247a59758)]:
  - @justeattakeaway/pie-modal@1.24.0
  - @justeattakeaway/pie-icon-button@2.5.1
  - @justeattakeaway/pie-link@1.3.9
  - @justeattakeaway/pie-switch@2.3.11

## 1.7.2

### Patch Changes

- Updated dependencies [[`4ef6f98`](https://github.com/justeattakeaway/pie/commit/4ef6f982ec6366f7100ca6da5dee569c307e0a64)]:
  - @justeattakeaway/pie-modal@1.23.0

## 1.7.1

### Patch Changes

- Updated dependencies [[`4a7eed5`](https://github.com/justeattakeaway/pie/commit/4a7eed591afa3f435125c02c1a487dddb8c5e233), [`4a7eed5`](https://github.com/justeattakeaway/pie/commit/4a7eed591afa3f435125c02c1a487dddb8c5e233)]:
  - @justeattakeaway/pie-icon-button@2.5.0
  - @justeattakeaway/pie-button@1.11.0
  - @justeattakeaway/pie-modal@1.22.5

## 1.7.0

### Minor Changes

- [Added] - New Cookie Banner property `openLinksInSameTab` which, when true, opens external links in the same tab and when false opens them in a new tab. ([#2649](https://github.com/justeattakeaway/pie/pull/2649)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`cface11`](https://github.com/justeattakeaway/pie/commit/cface11e9fbb32719354c210f90f2df3a2bf8cea)]:
  - @justeattakeaway/pie-modal@1.22.4

## 1.6.40

### Patch Changes

- Updated dependencies [[`30d7e8d`](https://github.com/justeattakeaway/pie/commit/30d7e8da1feb3ab9514b1089cf1bd53f44718d3d), [`e24f74b`](https://github.com/justeattakeaway/pie/commit/e24f74b99a27070a0e27a9440814d4b660631b11)]:
  - @justeattakeaway/pie-icon-button@2.4.0
  - @justeattakeaway/pie-modal@1.22.3
  - @justeattakeaway/pie-button@1.10.2
  - @justeattakeaway/pie-divider@1.5.7
  - @justeattakeaway/pie-link@1.3.8
  - @justeattakeaway/pie-switch@2.3.10
  - @justeattakeaway/pie-webc-core@6.0.1

## 1.6.39

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-button@1.10.1
  - @justeattakeaway/pie-divider@1.5.6
  - @justeattakeaway/pie-icon-button@2.3.5
  - @justeattakeaway/pie-link@1.3.7
  - @justeattakeaway/pie-modal@1.22.2
  - @justeattakeaway/pie-switch@2.3.9
  - @justeattakeaway/pie-webc-core@6.0.0

## 1.6.38

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-icon-button@2.3.4
  - @justeattakeaway/pie-link@1.3.6
  - @justeattakeaway/pie-modal@1.22.1
  - @justeattakeaway/pie-switch@2.3.8

## 1.6.37

### Patch Changes

- Updated dependencies [[`c27dbfc`](https://github.com/justeattakeaway/pie/commit/c27dbfc0ea3da5ab781a5d4913b5d2b05ca1ad52)]:
  - @justeattakeaway/pie-modal@1.22.0

## 1.6.36

### Patch Changes

- Updated dependencies [[`b143c14`](https://github.com/justeattakeaway/pie/commit/b143c14647e0083b959237ee10e385f1be16752d)]:
  - @justeattakeaway/pie-modal@1.21.0

## 1.6.35

### Patch Changes

- Updated dependencies [[`abd061f`](https://github.com/justeattakeaway/pie/commit/abd061f315904e84c28c740502a91bd06e7a1fc7)]:
  - @justeattakeaway/pie-modal@1.20.1

## 1.6.34

### Patch Changes

- Updated dependencies [[`d628c56`](https://github.com/justeattakeaway/pie/commit/d628c568ad04494ed4a2b9168e4f861c7bd15bf3), [`ed5386f`](https://github.com/justeattakeaway/pie/commit/ed5386f207943d866ad1a2de1e50b53adbf5d982)]:
  - @justeattakeaway/pie-modal@1.20.0

## 1.6.33

### Patch Changes

- Updated dependencies [[`4442ade`](https://github.com/justeattakeaway/pie/commit/4442ade25432b4752a412274109fe92c8f6781a0), [`4442ade`](https://github.com/justeattakeaway/pie/commit/4442ade25432b4752a412274109fe92c8f6781a0)]:
  - @justeattakeaway/pie-modal@1.19.0
  - @justeattakeaway/pie-button@1.10.0
  - @justeattakeaway/pie-divider@1.5.5
  - @justeattakeaway/pie-icon-button@2.3.3
  - @justeattakeaway/pie-link@1.3.5
  - @justeattakeaway/pie-switch@2.3.7
  - @justeattakeaway/pie-webc-core@5.0.0

## 1.6.32

### Patch Changes

- Updated dependencies [[`2f1113b`](https://github.com/justeattakeaway/pie/commit/2f1113bb1a78eceef2aad9e404eb5f7c736fa4fe)]:
  - @justeattakeaway/pie-button@1.9.4
  - @justeattakeaway/pie-modal@1.18.2
  - @justeattakeaway/pie-link@1.3.4

## 1.6.31

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-icon-button@2.3.2
  - @justeattakeaway/pie-link@1.3.3
  - @justeattakeaway/pie-modal@1.18.1
  - @justeattakeaway/pie-switch@2.3.6

## 1.6.30

### Patch Changes

- Updated dependencies [[`36c972d`](https://github.com/justeattakeaway/pie/commit/36c972d9996848bb9529f20cda4367c23a916f9d)]:
  - @justeattakeaway/pie-modal@1.18.0
  - @justeattakeaway/pie-button@1.9.3
  - @justeattakeaway/pie-divider@1.5.4
  - @justeattakeaway/pie-icon-button@2.3.1
  - @justeattakeaway/pie-link@1.3.2
  - @justeattakeaway/pie-switch@2.3.5
  - @justeattakeaway/pie-webc-core@4.0.0

## 1.6.29

### Patch Changes

- Updated dependencies [[`6113cbf`](https://github.com/justeattakeaway/pie/commit/6113cbf773bdadbcf051438196e50bfaf26c716c), [`fe51bf9`](https://github.com/justeattakeaway/pie/commit/fe51bf96e23a7db54c5fd923135649ddd5e358ab), [`fe51bf9`](https://github.com/justeattakeaway/pie/commit/fe51bf96e23a7db54c5fd923135649ddd5e358ab)]:
  - @justeattakeaway/pie-modal@1.17.5
  - @justeattakeaway/pie-icon-button@2.3.0
  - @justeattakeaway/pie-button@1.9.2

## 1.6.28

### Patch Changes

- Updated dependencies [[`9250d39`](https://github.com/justeattakeaway/pie/commit/9250d390b1b5c4e6a7a3d68f928b369930b66af3)]:
  - @justeattakeaway/pie-modal@1.17.4
  - @justeattakeaway/pie-button@1.9.1
  - @justeattakeaway/pie-divider@1.5.3
  - @justeattakeaway/pie-icon-button@2.2.4
  - @justeattakeaway/pie-link@1.3.1
  - @justeattakeaway/pie-switch@2.3.4
  - @justeattakeaway/pie-webc-core@3.0.2

## 1.6.27

### Patch Changes

- Updated dependencies [[`3c1da54`](https://github.com/justeattakeaway/pie/commit/3c1da545d48e106f5b5307707a12fd4512c56293)]:
  - @justeattakeaway/pie-button@1.9.0
  - @justeattakeaway/pie-link@1.3.0
  - @justeattakeaway/pie-modal@1.17.3

## 1.6.26

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-icon-button@2.2.3
  - @justeattakeaway/pie-link@1.2.14
  - @justeattakeaway/pie-modal@1.17.2
  - @justeattakeaway/pie-switch@2.3.3

## 1.6.25

### Patch Changes

- Updated dependencies [[`da89aa6`](https://github.com/justeattakeaway/pie/commit/da89aa6010281bc7f37560cabfcd2c7fb70c86df)]:
  - @justeattakeaway/pie-modal@1.17.1
  - @justeattakeaway/pie-button@1.8.2
  - @justeattakeaway/pie-divider@1.5.2
  - @justeattakeaway/pie-icon-button@2.2.2
  - @justeattakeaway/pie-link@1.2.13
  - @justeattakeaway/pie-switch@2.3.2
  - @justeattakeaway/pie-webc-core@3.0.1

## 1.6.24

### Patch Changes

- Updated dependencies [[`e41ea88`](https://github.com/justeattakeaway/pie/commit/e41ea88f6f40e2b166d044ddb54180f10fee5835)]:
  - @justeattakeaway/pie-modal@1.17.0
  - @justeattakeaway/pie-button@1.8.1
  - @justeattakeaway/pie-divider@1.5.1
  - @justeattakeaway/pie-icon-button@2.2.1
  - @justeattakeaway/pie-link@1.2.12
  - @justeattakeaway/pie-switch@2.3.1
  - @justeattakeaway/pie-webc-core@3.0.0

## 1.6.23

### Patch Changes

- Updated dependencies [[`6d7157b`](https://github.com/justeattakeaway/pie/commit/6d7157b6a2fb54f8136427c76220e5beaeee8575), [`e68681a`](https://github.com/justeattakeaway/pie/commit/e68681ac1b3242e88240a65446164522d048c26e), [`6d7157b`](https://github.com/justeattakeaway/pie/commit/6d7157b6a2fb54f8136427c76220e5beaeee8575), [`e68681a`](https://github.com/justeattakeaway/pie/commit/e68681ac1b3242e88240a65446164522d048c26e)]:
  - @justeattakeaway/pie-webc-core@2.0.0
  - @justeattakeaway/pie-icon-button@2.2.0
  - @justeattakeaway/pie-button@1.8.0
  - @justeattakeaway/pie-switch@2.3.0
  - @justeattakeaway/pie-divider@1.5.0
  - @justeattakeaway/pie-modal@1.16.0
  - @justeattakeaway/pie-link@1.2.11

## 1.6.22

### Patch Changes

- Updated dependencies [[`a8467a5`](https://github.com/justeattakeaway/pie/commit/a8467a5befeb0a9466841a1251b84bc4a72cb624)]:
  - @justeattakeaway/pie-modal@1.15.0

## 1.6.21

### Patch Changes

- Updated dependencies [[`40c4fbb`](https://github.com/justeattakeaway/pie/commit/40c4fbb19250c76fe640858f9589b778043e8df4), [`a4017f4`](https://github.com/justeattakeaway/pie/commit/a4017f499d3fbe854806d9a46b8ff320902e3b46), [`40c4fbb`](https://github.com/justeattakeaway/pie/commit/40c4fbb19250c76fe640858f9589b778043e8df4)]:
  - @justeattakeaway/pie-icon-button@2.1.0
  - @justeattakeaway/pie-modal@1.14.1
  - @justeattakeaway/pie-button@1.7.0

## 1.6.20

### Patch Changes

- Updated dependencies [[`2621598`](https://github.com/justeattakeaway/pie/commit/26215982a55f51165e0ce31ea7802b18de9f59cc)]:
  - @justeattakeaway/pie-modal@1.14.0

## 1.6.19

### Patch Changes

- Updated dependencies [[`bb88a93`](https://github.com/justeattakeaway/pie/commit/bb88a93544a7b3c3e5a076c60cbdff8c0408d562)]:
  - @justeattakeaway/pie-modal@1.13.0

## 1.6.18

### Patch Changes

- Updated dependencies [[`e52d56a`](https://github.com/justeattakeaway/pie/commit/e52d56a68d1075ad1a92e0a4603258e1eaedaf96), [`a58797b`](https://github.com/justeattakeaway/pie/commit/a58797b07e69cdafdee86ea10eac1285f942d600), [`e52d56a`](https://github.com/justeattakeaway/pie/commit/e52d56a68d1075ad1a92e0a4603258e1eaedaf96)]:
  - @justeattakeaway/pie-switch@2.2.0
  - @justeattakeaway/pie-modal@1.12.0

## 1.6.17

### Patch Changes

- Updated dependencies [[`afd39cf`](https://github.com/justeattakeaway/pie/commit/afd39cfd880f10fad92c2e2d8023dace26110229), [`afd39cf`](https://github.com/justeattakeaway/pie/commit/afd39cfd880f10fad92c2e2d8023dace26110229)]:
  - @justeattakeaway/pie-webc-core@1.1.0
  - @justeattakeaway/pie-switch@2.1.0
  - @justeattakeaway/pie-modal@1.11.0
  - @justeattakeaway/pie-button@1.6.7
  - @justeattakeaway/pie-divider@1.4.6
  - @justeattakeaway/pie-icon-button@2.0.6
  - @justeattakeaway/pie-link@1.2.10

## 1.6.16

### Patch Changes

- Updated dependencies [[`f872212`](https://github.com/justeattakeaway/pie/commit/f872212649ce325f11f5e2d37b218b14025070c9), [`ad6a768`](https://github.com/justeattakeaway/pie/commit/ad6a768adc0cdd3a2a2f525933f8c3362a50cb79)]:
  - @justeattakeaway/pie-switch@2.0.7
  - @justeattakeaway/pie-modal@1.10.1

## 1.6.15

### Patch Changes

- Updated dependencies [[`310b376`](https://github.com/justeattakeaway/pie/commit/310b3763c15a85e6a3a55e4c0cf41cb3db5bbe58), [`7031ae2`](https://github.com/justeattakeaway/pie/commit/7031ae2d37f9234108686a02cbb343ef4aab65c3)]:
  - @justeattakeaway/pie-modal@1.10.0
  - @justeattakeaway/pie-icon-button@2.0.5
  - @justeattakeaway/pie-link@1.2.9
  - @justeattakeaway/pie-switch@2.0.6

## 1.6.14

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-icon-button@2.0.4
  - @justeattakeaway/pie-link@1.2.8
  - @justeattakeaway/pie-modal@1.9.1
  - @justeattakeaway/pie-switch@2.0.5

## 1.6.13

### Patch Changes

- Updated dependencies [[`a9278c3`](https://github.com/justeattakeaway/pie/commit/a9278c3ec67ad66130e6f52cdf881baf0716fbb7)]:
  - @justeattakeaway/pie-modal@1.9.0

## 1.6.12

### Patch Changes

- Updated dependencies [[`9c50321`](https://github.com/justeattakeaway/pie/commit/9c50321ccacf29fed58a3b143a6f1fc6545b8cca)]:
  - @justeattakeaway/pie-modal@1.8.0

## 1.6.11

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-icon-button@2.0.3
  - @justeattakeaway/pie-link@1.2.7
  - @justeattakeaway/pie-modal@1.7.10
  - @justeattakeaway/pie-switch@2.0.4

## 1.6.10

### Patch Changes

- Updated dependencies [[`5fd79d4`](https://github.com/justeattakeaway/pie/commit/5fd79d4396b3170d99b20710c97580cee8744cbe)]:
  - @justeattakeaway/pie-button@1.6.6
  - @justeattakeaway/pie-modal@1.7.9

## 1.6.9

### Patch Changes

- [Changed] - Add consistent git info and storybook url to package.json file ([#2443](https://github.com/justeattakeaway/pie/pull/2443)) by [@jamieomaguire](https://github.com/jamieomaguire)

- Updated dependencies [[`d63ca7c`](https://github.com/justeattakeaway/pie/commit/d63ca7ccb1a40619f0118bc436550c6c02f70309)]:
  - @justeattakeaway/pie-icon-button@2.0.2
  - @justeattakeaway/pie-divider@1.4.5
  - @justeattakeaway/pie-button@1.6.5
  - @justeattakeaway/pie-switch@2.0.3
  - @justeattakeaway/pie-modal@1.7.8
  - @justeattakeaway/pie-link@1.2.6

## 1.6.8

### Patch Changes

- Updated dependencies [[`1b60673`](https://github.com/justeattakeaway/pie/commit/1b606730bc23c35251d8878c891ad2eb63e75d7b)]:
  - @justeattakeaway/pie-switch@2.0.2

## 1.6.7

### Patch Changes

- Updated dependencies [[`2449d26`](https://github.com/justeattakeaway/pie/commit/2449d26e61628c9cff5f86c53c8a65d989623638), [`608bd67`](https://github.com/justeattakeaway/pie/commit/608bd672f9b85d3f3dc4ff5b332a2bd0ba341e4d), [`2e029b9`](https://github.com/justeattakeaway/pie/commit/2e029b914df0989bea6e0bbceb08c0271024f85d)]:
  - @justeattakeaway/pie-link@1.2.5
  - @justeattakeaway/pie-divider@1.4.4
  - @justeattakeaway/pie-icon-button@2.0.1
  - @justeattakeaway/pie-modal@1.7.7
  - @justeattakeaway/pie-switch@2.0.1

## 1.6.6

### Patch Changes

- Updated dependencies [[`c8df2cd`](https://github.com/justeattakeaway/pie/commit/c8df2cdcd5a19296321b008d9a1284176d6c8855), [`c8df2cd`](https://github.com/justeattakeaway/pie/commit/c8df2cdcd5a19296321b008d9a1284176d6c8855), [`c8df2cd`](https://github.com/justeattakeaway/pie/commit/c8df2cdcd5a19296321b008d9a1284176d6c8855), [`c8df2cd`](https://github.com/justeattakeaway/pie/commit/c8df2cdcd5a19296321b008d9a1284176d6c8855), [`c8df2cd`](https://github.com/justeattakeaway/pie/commit/c8df2cdcd5a19296321b008d9a1284176d6c8855)]:
  - @justeattakeaway/pie-switch@2.0.0
  - @justeattakeaway/pie-icon-button@2.0.0
  - @justeattakeaway/pie-button@1.6.4
  - @justeattakeaway/pie-divider@1.4.3
  - @justeattakeaway/pie-link@1.2.4
  - @justeattakeaway/pie-modal@1.7.6

## 1.6.5

### Patch Changes

- Updated dependencies [[`80d36c5`](https://github.com/justeattakeaway/pie/commit/80d36c5877ba3dc5eceda05e7b2c6d72729cdc4f), [`ab8d2e0`](https://github.com/justeattakeaway/pie/commit/ab8d2e08305131ec6f8dfe9c4a1228dd91703254)]:
  - @justeattakeaway/pie-divider@1.4.2
  - @justeattakeaway/pie-switch@1.4.3
  - @justeattakeaway/pie-modal@1.7.5
  - @justeattakeaway/pie-icon-button@1.5.3
  - @justeattakeaway/pie-button@1.6.3

## 1.6.4

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-icon-button@1.5.2
  - @justeattakeaway/pie-modal@1.7.4
  - @justeattakeaway/pie-switch@1.4.2

## 1.6.3

### Patch Changes

- Updated dependencies [[`bd6505d`](https://github.com/justeattakeaway/pie/commit/bd6505d0542de8f5aa19d8f1b3da6b1e63761aae)]:
  - @justeattakeaway/pie-link@1.2.3
  - @justeattakeaway/pie-modal@1.7.3

## 1.6.2

### Patch Changes

- [Changed] - Updated Readme content and format ([#2383](https://github.com/justeattakeaway/pie/pull/2383)) by [@jamieomaguire](https://github.com/jamieomaguire)

- Updated dependencies [[`978d2df`](https://github.com/justeattakeaway/pie/commit/978d2df07bdab122c0ecaed0f73b8a20de9ffdc4), [`8866307`](https://github.com/justeattakeaway/pie/commit/8866307deed67e698088e731bb87e5e6db45f0e3)]:
  - @justeattakeaway/pie-icon-button@1.5.1
  - @justeattakeaway/pie-divider@1.4.1
  - @justeattakeaway/pie-webc-core@1.0.0
  - @justeattakeaway/pie-modal@1.7.2
  - @justeattakeaway/pie-button@1.6.2
  - @justeattakeaway/pie-link@1.2.2
  - @justeattakeaway/pie-switch@1.4.1

## 1.6.1

### Patch Changes

- Updated dependencies [[`0d3dfc0`](https://github.com/justeattakeaway/pie/commit/0d3dfc0f19ca502433e2f15ad5a6e03cdf77c1a3), [`551a73a`](https://github.com/justeattakeaway/pie/commit/551a73a2aa69ff4d0fc3daa8b48fda3d240b0d3a)]:
  - @justeattakeaway/pie-button@1.6.1
  - @justeattakeaway/pie-link@1.2.1
  - @justeattakeaway/pie-modal@1.7.1

## 1.6.0

### Minor Changes

- [Changed] - Use lit customElement decorator ([#2286](https://github.com/justeattakeaway/pie/pull/2286)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`07b8fca`](https://github.com/justeattakeaway/pie/commit/07b8fca26662f794e8e5f6137b1ee7c7f755f6b0), [`07b8fca`](https://github.com/justeattakeaway/pie/commit/07b8fca26662f794e8e5f6137b1ee7c7f755f6b0), [`6fcf0b2`](https://github.com/justeattakeaway/pie/commit/6fcf0b21cedfd48c21f5f743bc7537dcec63d82c), [`07b8fca`](https://github.com/justeattakeaway/pie/commit/07b8fca26662f794e8e5f6137b1ee7c7f755f6b0)]:
  - @justeattakeaway/pie-webc-core@0.26.0
  - @justeattakeaway/pie-icon-button@1.5.0
  - @justeattakeaway/pie-divider@1.4.0
  - @justeattakeaway/pie-button@1.6.0
  - @justeattakeaway/pie-switch@1.4.0
  - @justeattakeaway/pie-modal@1.7.0
  - @justeattakeaway/pie-link@1.2.0

## 1.5.8

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-icon-button@1.4.4
  - @justeattakeaway/pie-modal@1.6.2
  - @justeattakeaway/pie-switch@1.3.7

## 1.5.7

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-icon-button@1.4.3
  - @justeattakeaway/pie-modal@1.6.1
  - @justeattakeaway/pie-switch@1.3.6

## 1.5.6

### Patch Changes

- Updated dependencies [[`ffb2ca3`](https://github.com/justeattakeaway/pie/commit/ffb2ca3a7381cb7971a3ad391623af1ae23e278a)]:
  - @justeattakeaway/pie-switch@1.3.5

## 1.5.5

### Patch Changes

- Updated dependencies [[`b0e1b70`](https://github.com/justeattakeaway/pie/commit/b0e1b70de67665e5866de2250e4246609dfcb032)]:
  - @justeattakeaway/pie-switch@1.3.4

## 1.5.4

### Patch Changes

- Updated dependencies [[`4ad9e3d`](https://github.com/justeattakeaway/pie/commit/4ad9e3d19e44606a39ae765828ac825946a4428c)]:
  - @justeattakeaway/pie-switch@1.3.3

## 1.5.3

### Patch Changes

- Updated dependencies [[`a70523e`](https://github.com/justeattakeaway/pie/commit/a70523eecf62adde827093bb53d4104f84513d29)]:
  - @justeattakeaway/pie-modal@1.6.0

## 1.5.2

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-icon-button@1.4.2
  - @justeattakeaway/pie-modal@1.5.2
  - @justeattakeaway/pie-switch@1.3.2

## 1.5.1

### Patch Changes

- [Changed] - use a centralised TS declaration file for common duplicated declares ([#2303](https://github.com/justeattakeaway/pie/pull/2303)) by [@jamieomaguire](https://github.com/jamieomaguire)

- Updated dependencies [[`edb0490`](https://github.com/justeattakeaway/pie/commit/edb049031b49a1d8a752c93db4cb164aa90eed3e)]:
  - @justeattakeaway/pie-icon-button@1.4.1
  - @justeattakeaway/pie-webc-core@0.25.1
  - @justeattakeaway/pie-divider@1.3.1
  - @justeattakeaway/pie-button@1.5.1
  - @justeattakeaway/pie-switch@1.3.1
  - @justeattakeaway/pie-modal@1.5.1
  - @justeattakeaway/pie-link@1.1.1

## 1.5.0

### Minor Changes

- [Changed] - Add a v property to all components using vite to bake the version number into the code ([#2301](https://github.com/justeattakeaway/pie/pull/2301)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`87e902f`](https://github.com/justeattakeaway/pie/commit/87e902f4995af214770200e430eaec2bad7d21b3)]:
  - @justeattakeaway/pie-icon-button@1.4.0
  - @justeattakeaway/pie-webc-core@0.25.0
  - @justeattakeaway/pie-divider@1.3.0
  - @justeattakeaway/pie-button@1.5.0
  - @justeattakeaway/pie-switch@1.3.0
  - @justeattakeaway/pie-modal@1.5.0
  - @justeattakeaway/pie-link@1.1.0

## 1.4.1

### Patch Changes

- [Added] - CDN readme ([#2279](https://github.com/justeattakeaway/pie/pull/2279)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 1.4.0

### Minor Changes

- [Added] - `pieMetadata` properties for cdn publishing ([#2268](https://github.com/justeattakeaway/pie/pull/2268)) by [@siggerzz](https://github.com/siggerzz)

## 1.3.0

### Minor Changes

- [Changed] - Updated vite config to bundle everything in the cdn dist file ([#2265](https://github.com/justeattakeaway/pie/pull/2265)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 1.2.14

### Patch Changes

- [Fixed] - CDN publish logic ([#2260](https://github.com/justeattakeaway/pie/pull/2260)) by [@siggerzz](https://github.com/siggerzz)

## 1.2.13

### Patch Changes

- [Added] - CDN dist output containing all cookie-banner and dependency code for uses where consumers cannot use npm/yarn or build tools. ([#2193](https://github.com/justeattakeaway/pie/pull/2193)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 1.2.12

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-icon-button@1.3.2
  - @justeattakeaway/pie-modal@1.4.3
  - @justeattakeaway/pie-switch@1.2.2

## 1.2.11

### Patch Changes

- Updated dependencies [[`f87b488`](https://github.com/justeattakeaway/pie/commit/f87b4884467373f2475abefef3d8f6067c35f03e)]:
  - @justeattakeaway/pie-button@1.4.0
  - @justeattakeaway/pie-modal@1.4.2

## 1.2.10

### Patch Changes

- [Added] - repository and homepage references to packages ([#2246](https://github.com/justeattakeaway/pie/pull/2246)) by [@ashleynolan](https://github.com/ashleynolan)

- Updated dependencies [[`46ebcee`](https://github.com/justeattakeaway/pie/commit/46ebceec9e0a16f9b4663daa72091abf687e839f)]:
  - @justeattakeaway/pie-icon-button@1.3.1
  - @justeattakeaway/pie-divider@1.2.1
  - @justeattakeaway/pie-button@1.3.1
  - @justeattakeaway/pie-switch@1.2.1
  - @justeattakeaway/pie-modal@1.4.1
  - @justeattakeaway/pie-link@1.0.1

## 1.2.9

### Patch Changes

- Updated dependencies [[`270c19d`](https://github.com/justeattakeaway/pie/commit/270c19d9ac091b74d57a9cb95278c7a57814f1f5), [`270c19d`](https://github.com/justeattakeaway/pie/commit/270c19d9ac091b74d57a9cb95278c7a57814f1f5)]:
  - @justeattakeaway/pie-icon-button@1.3.0
  - @justeattakeaway/pie-button@1.3.0
  - @justeattakeaway/pie-switch@1.2.0
  - @justeattakeaway/pie-modal@1.4.0

## 1.2.8

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-icon-button@1.2.2
  - @justeattakeaway/pie-modal@1.3.2
  - @justeattakeaway/pie-switch@1.1.2

## 1.2.7

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-modal@1.3.1
  - @justeattakeaway/pie-icon-button@1.2.1
  - @justeattakeaway/pie-switch@1.1.1

## 1.2.6

### Patch Changes

- Updated dependencies [[`4cf5835`](https://github.com/justeattakeaway/pie/commit/4cf5835f9dd77f1e931fa14cb6818fbb7674c41d)]:
  - @justeattakeaway/pie-button@1.2.0
  - @justeattakeaway/pie-divider@1.2.0
  - @justeattakeaway/pie-icon-button@1.2.0
  - @justeattakeaway/pie-modal@1.3.0
  - @justeattakeaway/pie-switch@1.1.0

## 1.2.5

### Patch Changes

- Updated dependencies [[`e631ea7`](https://github.com/justeattakeaway/pie/commit/e631ea7aed6ac221130bd014baea888286c499db)]:
  - @justeattakeaway/pie-modal@1.2.0
  - @justeattakeaway/pie-icon-button@1.1.1
  - @justeattakeaway/pie-switch@1.0.2

## 1.2.4

### Patch Changes

- Updated dependencies [[`9d66d1c`](https://github.com/justeattakeaway/pie/commit/9d66d1cdd23d9f986da3e33c3dd9ad1ac63d4915)]:
  - @justeattakeaway/pie-modal@1.1.1

## 1.2.3

### Patch Changes

- Updated dependencies [[`e637001`](https://github.com/justeattakeaway/pie/commit/e637001f2a5adc4ef582941344d76bf1e5fcde77), [`d53513c`](https://github.com/justeattakeaway/pie/commit/d53513c263039ea2cca47e6381716e732c4e6906)]:
  - @justeattakeaway/pie-modal@1.1.0
  - @justeattakeaway/pie-divider@1.1.0

## 1.2.2

### Patch Changes

- Updated dependencies [[`c7482cf`](https://github.com/justeattakeaway/pie/commit/c7482cf48f8dc169fba87b095c294b7247f95a72)]:
  - @justeattakeaway/pie-icon-button@1.1.0
  - @justeattakeaway/pie-modal@1.0.2
  - @justeattakeaway/pie-switch@1.0.1

## 1.2.1

### Patch Changes

- Updated dependencies [[`59743d9`](https://github.com/justeattakeaway/pie/commit/59743d9cdfca179d6322c6806402491fc1fe3788), [`59743d9`](https://github.com/justeattakeaway/pie/commit/59743d9cdfca179d6322c6806402491fc1fe3788)]:
  - @justeattakeaway/pie-button@1.1.0
  - @justeattakeaway/pie-modal@1.0.1

## 1.2.0

### Minor Changes

- [Update] Set the default language for Begium to Dutch ([#2073](https://github.com/justeattakeaway/pie/pull/2073)) by [@oliversweb](https://github.com/oliversweb)

## 1.1.0

### Minor Changes

- [Updated] - refactored the locale fallback logic so we can cater for more combinations ([#2043](https://github.com/justeattakeaway/pie/pull/2043)) by [@oliversweb](https://github.com/oliversweb)

## 1.0.4

### Patch Changes

- Updated dependencies [[`7df4bd2ff`](https://github.com/justeattakeaway/pie/commit/7df4bd2ffd332dcd8c01f1825beb22bd316ec13f)]:
  - @justeattakeaway/pie-icon-button@1.0.0
  - @justeattakeaway/pie-divider@1.0.0
  - @justeattakeaway/pie-switch@1.0.0
  - @justeattakeaway/pie-button@1.0.0
  - @justeattakeaway/pie-modal@1.0.0
  - @justeattakeaway/pie-link@1.0.0

## 1.0.3

### Patch Changes

- Updated dependencies [[`8d03ebaae`](https://github.com/justeattakeaway/pie/commit/8d03ebaae477b6a68a7d2af53224c05e787c7f4f)]:
  - @justeattakeaway/pie-icon-button@0.29.2
  - @justeattakeaway/pie-switch@0.30.6
  - @justeattakeaway/pie-modal@0.49.4
  - @justeattakeaway/pie-link@0.18.3
  - @justeattakeaway/pie-button@0.49.4

## 1.0.2

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-icon-button@0.29.1
  - @justeattakeaway/pie-modal@0.49.3
  - @justeattakeaway/pie-switch@0.30.5

## 1.0.1

### Patch Changes

- Updated dependencies [[`3fdd13af4`](https://github.com/justeattakeaway/pie/commit/3fdd13af4a803d2fe0c7cb3eb7d5d2bb42a5c44d)]:
  - @justeattakeaway/pie-modal@0.49.2

## 1.0.0

### Major Changes

- [Added] - Replaced Locale with Tenant/Language props ([#1823](https://github.com/justeattakeaway/pie/pull/1823)) by [@oliversweb](https://github.com/oliversweb)

## 0.26.11

### Patch Changes

- Updated dependencies [[`c55581f90`](https://github.com/justeattakeaway/pie/commit/c55581f9033395645ba59947a76bfbe6f17cd904)]:
  - @justeattakeaway/pie-icon-button@0.29.0
  - @justeattakeaway/pie-modal@0.49.1
  - @justeattakeaway/pie-switch@0.30.4

## 0.26.10

### Patch Changes

- Updated dependencies [[`e921c5efa`](https://github.com/justeattakeaway/pie/commit/e921c5efadee57ac8f1eec326d317da42bf48db1), [`e921c5efa`](https://github.com/justeattakeaway/pie/commit/e921c5efadee57ac8f1eec326d317da42bf48db1)]:
  - @justeattakeaway/pie-modal@0.49.0

## 0.26.9

### Patch Changes

- Updated dependencies [[`efb35af66`](https://github.com/justeattakeaway/pie/commit/efb35af6604ca86d0b39ec01421a376050698edf)]:
  - @justeattakeaway/pie-button@0.49.3
  - @justeattakeaway/pie-icon-button@0.28.14
  - @justeattakeaway/pie-modal@0.48.1
  - @justeattakeaway/pie-switch@0.30.3
  - @justeattakeaway/pie-webc-core@0.24.2
  - @justeattakeaway/pie-divider@0.14.2
  - @justeattakeaway/pie-link@0.18.2

## 0.26.8

### Patch Changes

- Updated dependencies [[`41b5725be`](https://github.com/justeattakeaway/pie/commit/41b5725be16fde119c533b953c51db28f01c1706)]:
  - @justeattakeaway/pie-modal@0.48.0

## 0.26.7

### Patch Changes

- [Changed] - Small type/linting changes ([#1951](https://github.com/justeattakeaway/pie/pull/1951)) by [@xander-marjoram](https://github.com/xander-marjoram)

## 0.26.6

### Patch Changes

- Updated dependencies [[`b14535438`](https://github.com/justeattakeaway/pie/commit/b14535438da533aeb9a5520c2a239203dafb0c9a)]:
  - @justeattakeaway/pie-webc-core@0.24.1
  - @justeattakeaway/pie-button@0.49.2
  - @justeattakeaway/pie-divider@0.14.1
  - @justeattakeaway/pie-icon-button@0.28.13
  - @justeattakeaway/pie-link@0.18.1
  - @justeattakeaway/pie-modal@0.47.1
  - @justeattakeaway/pie-switch@0.30.2

## 0.26.5

### Patch Changes

- [Removed] - pie-design-tokens dependency. ([#1861](https://github.com/justeattakeaway/pie/pull/1861)) by [@dandel10n](https://github.com/dandel10n)

- Updated dependencies [[`77dea2fc1`](https://github.com/justeattakeaway/pie/commit/77dea2fc10942df226a33dbd3a8ac86a33955f5b)]:
  - @justeattakeaway/pie-modal@0.47.0

## 0.26.4

### Patch Changes

- - [Fixed] - TypeScript issue when reading JSON files ([#1814](https://github.com/justeattakeaway/pie/pull/1814)) by [@fernandofranca](https://github.com/fernandofranca)

- Updated dependencies [[`d2629cce7`](https://github.com/justeattakeaway/pie/commit/d2629cce769458e1eca0fcf68bca3215c93d6bd4)]:
  - @justeattakeaway/pie-link@0.18.0

## 0.26.3

### Patch Changes

- Updated dependencies [[`e99674628`](https://github.com/justeattakeaway/pie/commit/e99674628547f4603663e36634c8f04a4757bdc7)]:
  - @justeattakeaway/pie-button@0.49.1
  - @justeattakeaway/pie-icon-button@0.28.12
  - @justeattakeaway/pie-modal@0.46.2

## 0.26.2

### Patch Changes

- Updated dependencies [[`8566e9062`](https://github.com/justeattakeaway/pie/commit/8566e9062b3fbf1d7283ce7663a377acea4be8cc)]:
  - @justeattakeaway/pie-divider@0.14.0

## 0.26.1

### Patch Changes

- Updated dependencies [[`7de240b2d`](https://github.com/justeattakeaway/pie/commit/7de240b2d00df37493f4d29d9a7baac10ebc90ee)]:
  - @justeattakeaway/pie-button@0.49.0
  - @justeattakeaway/pie-modal@0.46.1
  - @justeattakeaway/pie-icon-button@0.28.11
  - @justeattakeaway/pie-switch@0.30.1

## 0.26.0

### Minor Changes

- [Added] - Catalan locale ([#1731](https://github.com/justeattakeaway/pie/pull/1731)) by [@xander-marjoram](https://github.com/xander-marjoram)

## 0.25.1

### Patch Changes

- Updated dependencies [[`95fbc5e5f`](https://github.com/justeattakeaway/pie/commit/95fbc5e5f71a1eb9af08ef6689eeabf3360c5254)]:
  - @justeattakeaway/pie-switch@0.30.0

## 0.25.0

### Minor Changes

- [Updated] - Cookie banner component and a11y tests updated to remove @sand4rt/experimental-ct-web and replace with load function within page object modal ([#1702](https://github.com/justeattakeaway/pie/pull/1702)) by [@JoshuaNg2332](https://github.com/JoshuaNg2332)

### Patch Changes

- Updated dependencies [[`4472c2445`](https://github.com/justeattakeaway/pie/commit/4472c2445aaf5b8a2a11f83f94c5268b791227f0)]:
  - @justeattakeaway/pie-divider@0.13.9

## 0.24.1

### Patch Changes

- Updated dependencies [[`ccb4ced90`](https://github.com/justeattakeaway/pie/commit/ccb4ced90fb719567b9e2f0e5c89535108d662d1), [`ccb4ced90`](https://github.com/justeattakeaway/pie/commit/ccb4ced90fb719567b9e2f0e5c89535108d662d1)]:
  - @justeattakeaway/pie-modal@0.46.0

## 0.24.0

### Minor Changes

- [Changed] - Recombine modal's leading and supporting action props ([#1685](https://github.com/justeattakeaway/pie/pull/1685)) by [@xander-marjoram](https://github.com/xander-marjoram)

### Patch Changes

- [Changed] - moved defaultProps and JSON locale import to defs.ts ([#1472](https://github.com/justeattakeaway/pie/pull/1472)) by [@fernandofranca](https://github.com/fernandofranca)

- [Added] - pie-css as a dev dependency ([#1667](https://github.com/justeattakeaway/pie/pull/1667)) by [@xander-marjoram](https://github.com/xander-marjoram)

  [Changed] - updated component generator

- Updated dependencies [[`651222101`](https://github.com/justeattakeaway/pie/commit/651222101b349b3c537d1f09c2d33a49851f9d8b), [`1801e656a`](https://github.com/justeattakeaway/pie/commit/1801e656a4c7c4c7859a9260821ae10a05f92f8f), [`b32bf5d25`](https://github.com/justeattakeaway/pie/commit/b32bf5d257bb87da130194a9fe2ddf3ec93bced9)]:
  - @justeattakeaway/pie-modal@0.45.0
  - @justeattakeaway/pie-icon-button@0.28.10
  - @justeattakeaway/pie-divider@0.13.8
  - @justeattakeaway/pie-button@0.48.1
  - @justeattakeaway/pie-switch@0.29.12
  - @justeattakeaway/pie-link@0.17.8

## 0.23.0

### Minor Changes

- [Changed] - Split leadingAction and supportingAction props into several new props ([#1626](https://github.com/justeattakeaway/pie/pull/1626)) by [@xander-marjoram](https://github.com/xander-marjoram)

### Patch Changes

- Updated dependencies [[`61fadf0f2`](https://github.com/justeattakeaway/pie/commit/61fadf0f2e56efcf583a8268e30c442c92e3b075)]:
  - @justeattakeaway/pie-modal@0.44.0

## 0.22.1

### Patch Changes

- Updated dependencies [[`d3d974c76`](https://github.com/justeattakeaway/pie/commit/d3d974c76a5ee1e800c30b59e81002d089b5a26d), [`927b800ed`](https://github.com/justeattakeaway/pie/commit/927b800ed2456c6db299694fbf850dea4aed34bd)]:
  - @justeattakeaway/pie-button@0.48.0
  - @justeattakeaway/pie-switch@0.29.11
  - @justeattakeaway/pie-modal@0.43.5

## 0.22.0

### Minor Changes

- [Added] - An entrance animation to the cookie banner that makes it slide into the viewport from below. ([#1579](https://github.com/justeattakeaway/pie/pull/1579)) by [@xander-marjoram](https://github.com/xander-marjoram)

- [Changed] - wording for en-FR and fr-FR to align with cookie policy page ([#1615](https://github.com/justeattakeaway/pie/pull/1615)) by [@xander-marjoram](https://github.com/xander-marjoram)

## 0.21.0

### Minor Changes

- [Added] Mapping to correct DA translation instance while keeping the older one, fixed fr translation at the same time ([#1583](https://github.com/justeattakeaway/pie/pull/1583)) by [@kevinrodrigues](https://github.com/kevinrodrigues)

### Patch Changes

- [Changed] - Update default props generic helper type to include all props by default ([#1582](https://github.com/justeattakeaway/pie/pull/1582)) by [@xander-marjoram](https://github.com/xander-marjoram)

  [Changed] - Naming of generic type
  [Added] - JSDoc comment

- Updated dependencies [[`ff65968f6`](https://github.com/justeattakeaway/pie/commit/ff65968f61ef9c998662416f72c1b9999567d9f7)]:
  - @justeattakeaway/pie-webc-core@0.24.0
  - @justeattakeaway/pie-icon-button@0.28.9
  - @justeattakeaway/pie-divider@0.13.7
  - @justeattakeaway/pie-button@0.47.8
  - @justeattakeaway/pie-switch@0.29.10
  - @justeattakeaway/pie-modal@0.43.4
  - @justeattakeaway/pie-link@0.17.7

## 0.20.5

### Patch Changes

- Updated dependencies [[`86c3764c2`](https://github.com/justeattakeaway/pie/commit/86c3764c28ab7431a5aaff1e0e439a5e440f963b)]:
  - @justeattakeaway/pie-icon-button@0.28.8
  - @justeattakeaway/pie-divider@0.13.6
  - @justeattakeaway/pie-button@0.47.7
  - @justeattakeaway/pie-switch@0.29.9
  - @justeattakeaway/pie-modal@0.43.3
  - @justeattakeaway/pie-link@0.17.6

## 0.20.4

### Patch Changes

- [Updated] - pie-design-tokens version bump to 6.3.1 ([#1546](https://github.com/justeattakeaway/pie/pull/1546)) by [@dandel10n](https://github.com/dandel10n)

- Updated dependencies [[`ddd2dca0f`](https://github.com/justeattakeaway/pie/commit/ddd2dca0f44724e7308011c6e63733e172b091bc)]:
  - @justeattakeaway/pie-modal@0.43.2

## 0.20.3

### Patch Changes

- Updated dependencies [[`6df12416d`](https://github.com/justeattakeaway/pie/commit/6df12416dc3623d607babda8a5d74d738dd8ae42)]:
  - @justeattakeaway/pie-modal@0.43.1

## 0.20.2

### Patch Changes

- Updated dependencies [[`4922de534`](https://github.com/justeattakeaway/pie/commit/4922de534027e6f6373e32efead3042f95d87753)]:
  - @justeattakeaway/pie-modal@0.43.0

## 0.20.1

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-icon-button@0.28.7
  - @justeattakeaway/pie-modal@0.42.8
  - @justeattakeaway/pie-switch@0.29.8

## 0.20.0

### Minor Changes

- [Changed] - Set cookie-banner status to beta to match what was previously on docs site (alpha in package.json was incorrect) ([#1479](https://github.com/justeattakeaway/pie/pull/1479)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.19.9

### Patch Changes

- Updated dependencies [[`ccea27bfb`](https://github.com/justeattakeaway/pie/commit/ccea27bfbd5ed3e9112f251b1c7549885982bc06)]:
  - @justeattakeaway/pie-switch@0.29.7

## 0.19.8

### Patch Changes

- Updated dependencies [[`ac9e2a837`](https://github.com/justeattakeaway/pie/commit/ac9e2a837675026b62931a1e9531655bc581659d)]:
  - @justeattakeaway/pie-button@0.47.6
  - @justeattakeaway/pie-switch@0.29.6
  - @justeattakeaway/pie-modal@0.42.7

## 0.19.7

### Patch Changes

- [Changed] - components to use a single source of truth for props default values ([#1451](https://github.com/justeattakeaway/pie/pull/1451)) by [@fernandofranca](https://github.com/fernandofranca)

- Updated dependencies [[`bfb142f84`](https://github.com/justeattakeaway/pie/commit/bfb142f848a06a8ac6662b300289e34eb22bb6bd), [`bfb142f84`](https://github.com/justeattakeaway/pie/commit/bfb142f848a06a8ac6662b300289e34eb22bb6bd)]:
  - @justeattakeaway/pie-webc-core@0.23.0
  - @justeattakeaway/pie-icon-button@0.28.6
  - @justeattakeaway/pie-divider@0.13.5
  - @justeattakeaway/pie-button@0.47.5
  - @justeattakeaway/pie-switch@0.29.5
  - @justeattakeaway/pie-modal@0.42.6
  - @justeattakeaway/pie-link@0.17.5

## 0.19.6

### Patch Changes

- Updated dependencies [[`ab5cad99b`](https://github.com/justeattakeaway/pie/commit/ab5cad99bd66e4bd37804b6173bedc37217592d8)]:
  - @justeattakeaway/pie-webc-core@0.22.0
  - @justeattakeaway/pie-button@0.47.4
  - @justeattakeaway/pie-divider@0.13.4
  - @justeattakeaway/pie-icon-button@0.28.5
  - @justeattakeaway/pie-link@0.17.4
  - @justeattakeaway/pie-modal@0.42.5
  - @justeattakeaway/pie-switch@0.29.4

## 0.19.5

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-icon-button@0.28.4
  - @justeattakeaway/pie-modal@0.42.4
  - @justeattakeaway/pie-switch@0.29.3

## 0.19.4

### Patch Changes

- [Removed] - Unneeded `bundledJetDeps` array (patch versions are required because pie-components-config is a dev dependency) ([#1378](https://github.com/justeattakeaway/pie/pull/1378)) by [@xander-marjoram](https://github.com/xander-marjoram)

- Updated dependencies [[`9bdd9c947`](https://github.com/justeattakeaway/pie/commit/9bdd9c947110688f509140bfa480dbe8d7770ff9), [`9bdd9c947`](https://github.com/justeattakeaway/pie/commit/9bdd9c947110688f509140bfa480dbe8d7770ff9), [`9bdd9c947`](https://github.com/justeattakeaway/pie/commit/9bdd9c947110688f509140bfa480dbe8d7770ff9)]:
  - @justeattakeaway/pie-icon-button@0.28.3
  - @justeattakeaway/pie-button@0.47.3
  - @justeattakeaway/pie-divider@0.13.3
  - @justeattakeaway/pie-link@0.17.3
  - @justeattakeaway/pie-modal@0.42.3
  - @justeattakeaway/pie-switch@0.29.2
  - @justeattakeaway/pie-webc-core@0.21.1

## 0.19.3

### Patch Changes

- Updated dependencies [[`1086464e8`](https://github.com/justeattakeaway/pie/commit/1086464e86fbce635f4a30783b0c145b7f5854e3)]:
  - @justeattakeaway/pie-webc-core@0.21.0
  - @justeattakeaway/pie-button@0.47.2
  - @justeattakeaway/pie-divider@0.13.2
  - @justeattakeaway/pie-icon-button@0.28.2
  - @justeattakeaway/pie-link@0.17.2
  - @justeattakeaway/pie-modal@0.42.2
  - @justeattakeaway/pie-switch@0.29.1

## 0.19.2

### Patch Changes

- Updated dependencies [[`9bfffe6a5`](https://github.com/justeattakeaway/pie/commit/9bfffe6a5ccb0c03190e6086712941275df60e8b)]:
  - @justeattakeaway/pie-switch@0.29.0

## 0.19.1

### Patch Changes

- [Added] - pieMetadata object to component package.json files with a componentStatus property to query when needing the current component status ([#1361](https://github.com/justeattakeaway/pie/pull/1361)) by [@jamieomaguire](https://github.com/jamieomaguire)

- Updated dependencies [[`a7495cba5`](https://github.com/justeattakeaway/pie/commit/a7495cba55203b5dea71e9c51d50cb04fe4bb759)]:
  - @justeattakeaway/pie-icon-button@0.28.1
  - @justeattakeaway/pie-divider@0.13.1
  - @justeattakeaway/pie-button@0.47.1
  - @justeattakeaway/pie-switch@0.28.1
  - @justeattakeaway/pie-modal@0.42.1
  - @justeattakeaway/pie-link@0.17.1

## 0.19.0

### Minor Changes

- [Changed] - Update tsconfig target to es2021 ([#1341](https://github.com/justeattakeaway/pie/pull/1341)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`130f1aaa3`](https://github.com/justeattakeaway/pie/commit/130f1aaa32ccd464b213febf75dd147e6b8aecc3)]:
  - @justeattakeaway/pie-button@0.47.0
  - @justeattakeaway/pie-divider@0.13.0
  - @justeattakeaway/pie-icon-button@0.28.0
  - @justeattakeaway/pie-link@0.17.0
  - @justeattakeaway/pie-modal@0.42.0
  - @justeattakeaway/pie-switch@0.28.0
  - @justeattakeaway/pie-webc-core@0.20.0

## 0.18.0

### Minor Changes

- [Changed] - Use pie-design-tokens v6 ([#1335](https://github.com/justeattakeaway/pie/pull/1335)) by [@xander-marjoram](https://github.com/xander-marjoram)

  [Changed] - Replace uses of `font-interactive-m` with `font-interactive-l`

### Patch Changes

- Updated dependencies [[`e71ede482`](https://github.com/justeattakeaway/pie/commit/e71ede482c2257e95ba2844029bff00fd54e20ac)]:
  - @justeattakeaway/pie-button@0.46.0
  - @justeattakeaway/pie-modal@0.41.0
  - @justeattakeaway/pie-link@0.16.0

## 0.17.6

### Patch Changes

- [Added] - Events table to readme ([#1329](https://github.com/justeattakeaway/pie/pull/1329)) by [@kevinrodrigues](https://github.com/kevinrodrigues)

- Updated dependencies [[`a400bc394`](https://github.com/justeattakeaway/pie/commit/a400bc39491660a1ef04e29eeb15553b80714c44)]:
  - @justeattakeaway/pie-modal@0.40.0

## 0.17.5

### Patch Changes

- [Added] - pie-css import to playwright/index.html ([#1281](https://github.com/justeattakeaway/pie/pull/1281)) by [@xander-marjoram](https://github.com/xander-marjoram)

- Updated dependencies [[`b91297ea3`](https://github.com/justeattakeaway/pie/commit/b91297ea312cb668301b6fa01790371dcf63d830), [`2c85aecb9`](https://github.com/justeattakeaway/pie/commit/2c85aecb9da3989c5a3111a140a87be33d441094), [`a3305634e`](https://github.com/justeattakeaway/pie/commit/a3305634e069e32415bc8fb89e03a85a384560ea), [`2c85aecb9`](https://github.com/justeattakeaway/pie/commit/2c85aecb9da3989c5a3111a140a87be33d441094)]:
  - @justeattakeaway/pie-webc-core@0.19.1
  - @justeattakeaway/pie-button@0.45.6
  - @justeattakeaway/pie-switch@0.27.3
  - @justeattakeaway/pie-modal@0.39.0
  - @justeattakeaway/pie-icon-button@0.27.7
  - @justeattakeaway/pie-divider@0.12.4
  - @justeattakeaway/pie-link@0.15.4

## 0.17.4

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-icon-button@0.27.6
  - @justeattakeaway/pie-modal@0.38.8
  - @justeattakeaway/pie-switch@0.27.2

## 0.17.3

### Patch Changes

- [Changed] - local dispatchCustomEvent function replaced with a helper from `pie-webc-core` package ([#1272](https://github.com/justeattakeaway/pie/pull/1272)) by [@dandel10n](https://github.com/dandel10n)

- Updated dependencies [[`4f89146dc`](https://github.com/justeattakeaway/pie/commit/4f89146dc83c7eb72cecc0b83be6d718aa395ae1), [`4f89146dc`](https://github.com/justeattakeaway/pie/commit/4f89146dc83c7eb72cecc0b83be6d718aa395ae1)]:
  - @justeattakeaway/pie-modal@0.38.7
  - @justeattakeaway/pie-webc-core@0.19.0
  - @justeattakeaway/pie-icon-button@0.27.5
  - @justeattakeaway/pie-link@0.15.3
  - @justeattakeaway/pie-switch@0.27.1
  - @justeattakeaway/pie-button@0.45.5
  - @justeattakeaway/pie-divider@0.12.3

## 0.17.2

### Patch Changes

- Updated dependencies [[`86791bd11`](https://github.com/justeattakeaway/pie/commit/86791bd11b7b5e53f171b212699831a79ec4e2d2), [`86791bd11`](https://github.com/justeattakeaway/pie/commit/86791bd11b7b5e53f171b212699831a79ec4e2d2)]:
  - @justeattakeaway/pie-switch@0.27.0
  - @justeattakeaway/pie-webc-core@0.18.0
  - @justeattakeaway/pie-button@0.45.4
  - @justeattakeaway/pie-divider@0.12.2
  - @justeattakeaway/pie-icon-button@0.27.4
  - @justeattakeaway/pie-link@0.15.2
  - @justeattakeaway/pie-modal@0.38.6

## 0.17.1

### Patch Changes

- Updated dependencies [[`e3da38b60`](https://github.com/justeattakeaway/pie/commit/e3da38b60c5074da5422115ad16116a7413227f1), [`721e7550e`](https://github.com/justeattakeaway/pie/commit/721e7550e399332e675f23afb259e725dc7d63be)]:
  - @justeattakeaway/pie-modal@0.38.5
  - @justeattakeaway/pie-icon-button@0.27.3
  - @justeattakeaway/pie-button@0.45.3
  - @justeattakeaway/pie-link@0.15.1

## 0.17.0

### Minor Changes

- [Added] - default preferences prop ([#1233](https://github.com/justeattakeaway/pie/pull/1233)) by [@kevinrodrigues](https://github.com/kevinrodrigues)

### Patch Changes

- Updated dependencies [[`839e19e4d`](https://github.com/justeattakeaway/pie/commit/839e19e4d926a6386aae988b6e9231c03296de5a)]:
  - @justeattakeaway/pie-modal@0.38.4

## 0.16.1

### Patch Changes

- [Changed] - Updated CSS logical props values from shorthand to regular form ([#1203](https://github.com/justeattakeaway/pie/pull/1203)) by [@fernandofranca](https://github.com/fernandofranca)

- Updated dependencies [[`2c70ae48d`](https://github.com/justeattakeaway/pie/commit/2c70ae48d97d9bfce3f704a1912c4343dfebe004), [`782c49d84`](https://github.com/justeattakeaway/pie/commit/782c49d847adde2bcc387ad7c040ebb1ad5fc625)]:
  - @justeattakeaway/pie-modal@0.38.3
  - @justeattakeaway/pie-switch@0.26.0

## 0.16.0

### Minor Changes

- [Added] - Adds two props to allow urls to be passed to cookie statement and technology list ([#1184](https://github.com/justeattakeaway/pie/pull/1184)) by [@kevinrodrigues](https://github.com/kevinrodrigues)

### Patch Changes

- Updated dependencies [[`365681462`](https://github.com/justeattakeaway/pie/commit/3656814623c74dbe49a25c894292d4621697ec7c), [`bc6aaae52`](https://github.com/justeattakeaway/pie/commit/bc6aaae5211328192879737134fac5c0bc3c22c2)]:
  - @justeattakeaway/pie-icon-button@0.27.2
  - @justeattakeaway/pie-switch@0.25.0
  - @justeattakeaway/pie-link@0.15.0
  - @justeattakeaway/pie-modal@0.38.2
  - @justeattakeaway/pie-button@0.45.2

## 0.15.1

### Patch Changes

- [Removed] - custom-elements.json not needed in source control ([#1181](https://github.com/justeattakeaway/pie/pull/1181)) by [@ashleynolan](https://github.com/ashleynolan)

- Updated dependencies [[`378bcea7d`](https://github.com/justeattakeaway/pie/commit/378bcea7d009d864d2c7983183cdcb4000eb3e23), [`378bcea7d`](https://github.com/justeattakeaway/pie/commit/378bcea7d009d864d2c7983183cdcb4000eb3e23), [`2763c522a`](https://github.com/justeattakeaway/pie/commit/2763c522a9d8df376c0353c3ba8db5dbf9410c08), [`515438272`](https://github.com/justeattakeaway/pie/commit/5154382729aee39ce38fe98a8b65791ba2f79187)]:
  - @justeattakeaway/pie-button@0.45.1
  - @justeattakeaway/pie-switch@0.24.1
  - @justeattakeaway/pie-webc-core@0.17.1
  - @justeattakeaway/pie-icon-button@0.27.1
  - @justeattakeaway/pie-divider@0.12.1
  - @justeattakeaway/pie-modal@0.38.1
  - @justeattakeaway/pie-link@0.14.1

## 0.15.0

### Minor Changes

- [Added] - React base TypeScript types ([#1164](https://github.com/justeattakeaway/pie/pull/1164)) by [@fernandofranca](https://github.com/fernandofranca)

  [Changed] - set optional props as optional

### Patch Changes

- Updated dependencies [[`918593afd`](https://github.com/justeattakeaway/pie/commit/918593afd939e8c911542235a5d861680ceba2d0), [`918593afd`](https://github.com/justeattakeaway/pie/commit/918593afd939e8c911542235a5d861680ceba2d0), [`24be8ac1a`](https://github.com/justeattakeaway/pie/commit/24be8ac1a5b5113b94c1971b9a59713fbaf86be5)]:
  - @justeattakeaway/pie-switch@0.24.0
  - @justeattakeaway/pie-webc-core@0.17.0
  - @justeattakeaway/pie-icon-button@0.27.0
  - @justeattakeaway/pie-divider@0.12.0
  - @justeattakeaway/pie-button@0.45.0
  - @justeattakeaway/pie-modal@0.38.0
  - @justeattakeaway/pie-link@0.14.0

## 0.14.0

### Minor Changes

- [Changed] - Added `@justeattakeaway/pie-wrapper-react` as a devDependency as `build` now relies on the publish `add-react-wrapper` executable ([#1144](https://github.com/justeattakeaway/pie/pull/1144)) by [@siggerzz](https://github.com/siggerzz)

- [Added] - Add new `create:manifest` script to create `custom-elements.json` in the components root directory. ([#1144](https://github.com/justeattakeaway/pie/pull/1144)) by [@siggerzz](https://github.com/siggerzz)

  [Added] - `custom-elements-manifest.config.mjs`.
  [Changed] - `package.json` to correctly export the produced `custom-elements.json`.

### Patch Changes

- Updated dependencies [[`320ee9d4b`](https://github.com/justeattakeaway/pie/commit/320ee9d4b53df60d2e69256c5a64c7abfbfbae16), [`320ee9d4b`](https://github.com/justeattakeaway/pie/commit/320ee9d4b53df60d2e69256c5a64c7abfbfbae16), [`4c65a8176`](https://github.com/justeattakeaway/pie/commit/4c65a8176273f3883dc2be2d0c8a33aef56f8993), [`4c65a8176`](https://github.com/justeattakeaway/pie/commit/4c65a8176273f3883dc2be2d0c8a33aef56f8993), [`320ee9d4b`](https://github.com/justeattakeaway/pie/commit/320ee9d4b53df60d2e69256c5a64c7abfbfbae16)]:
  - @justeattakeaway/pie-webc-core@0.16.0
  - @justeattakeaway/pie-switch@0.23.0
  - @justeattakeaway/pie-icon-button@0.26.0
  - @justeattakeaway/pie-divider@0.11.0
  - @justeattakeaway/pie-button@0.44.0
  - @justeattakeaway/pie-modal@0.37.0
  - @justeattakeaway/pie-link@0.13.0

## 0.13.4

### Patch Changes

- Updated dependencies [[`687bdd904`](https://github.com/justeattakeaway/pie/commit/687bdd90475fef58a492c980a7f7d9261ee94eb9), [`687bdd904`](https://github.com/justeattakeaway/pie/commit/687bdd90475fef58a492c980a7f7d9261ee94eb9), [`0bd834d59`](https://github.com/justeattakeaway/pie/commit/0bd834d5952a1c3833793d0b228162dc83cedcea)]:
  - @justeattakeaway/pie-webc-core@0.15.0
  - @justeattakeaway/pie-button@0.43.0
  - @justeattakeaway/pie-divider@0.10.2
  - @justeattakeaway/pie-icon-button@0.25.2
  - @justeattakeaway/pie-link@0.12.2
  - @justeattakeaway/pie-modal@0.36.2
  - @justeattakeaway/pie-switch@0.22.2

## 0.13.3

### Patch Changes

- Updated dependencies [[`c4b78bf9a`](https://github.com/justeattakeaway/pie/commit/c4b78bf9a42e165c8feed20197fbe7d5875a9dd4), [`c4b78bf9a`](https://github.com/justeattakeaway/pie/commit/c4b78bf9a42e165c8feed20197fbe7d5875a9dd4), [`03cd71ffa`](https://github.com/justeattakeaway/pie/commit/03cd71ffa072f6cfe3f1114e20ec2990a728daba)]:
  - @justeattakeaway/pie-webc-core@0.14.0
  - @justeattakeaway/pie-button@0.42.1
  - @justeattakeaway/pie-divider@0.10.1
  - @justeattakeaway/pie-icon-button@0.25.1
  - @justeattakeaway/pie-link@0.12.1
  - @justeattakeaway/pie-modal@0.36.1
  - @justeattakeaway/pie-switch@0.22.1

## 0.13.2

### Patch Changes

- Updated dependencies [[`e27452b22`](https://github.com/justeattakeaway/pie/commit/e27452b228e2a09ded5a2bd88a6d3c567a94f03e), [`e27452b22`](https://github.com/justeattakeaway/pie/commit/e27452b228e2a09ded5a2bd88a6d3c567a94f03e), [`99160e0c3`](https://github.com/justeattakeaway/pie/commit/99160e0c3fa6d4ef566fefdbea7850e469e502b9), [`5541a6b1d`](https://github.com/justeattakeaway/pie/commit/5541a6b1d6f7fb9dff75e16c28087bd853564426)]:
  - @justeattakeaway/pie-icon-button@0.25.0
  - @justeattakeaway/pie-button@0.42.0
  - @justeattakeaway/pie-divider@0.10.0
  - @justeattakeaway/pie-switch@0.22.0
  - @justeattakeaway/pie-modal@0.36.0
  - @justeattakeaway/pie-link@0.12.0

## 0.13.1

### Patch Changes

- [Changed] - Rename `isDisabled` pie-switch prop to `disabled` to align with native attribute ([#1115](https://github.com/justeattakeaway/pie/pull/1115)) by [@xander-marjoram](https://github.com/xander-marjoram)

- Updated dependencies [[`fb13fd337`](https://github.com/justeattakeaway/pie/commit/fb13fd337127f9f9220c3ff273caa34fd2845aee), [`99a9bf153`](https://github.com/justeattakeaway/pie/commit/99a9bf153ad142a0584bb915cec22b16279bc923)]:
  - @justeattakeaway/pie-switch@0.21.0
  - @justeattakeaway/pie-button@0.41.1
  - @justeattakeaway/pie-modal@0.35.6

## 0.13.0

### Minor Changes

- [Changed] - Replace isChecked property references to pie-switch with checked ([#1103](https://github.com/justeattakeaway/pie/pull/1103)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`cbbce8eef`](https://github.com/justeattakeaway/pie/commit/cbbce8eef2fcc2123bed4538c2ab865f2521660c)]:
  - @justeattakeaway/pie-switch@0.20.0

## 0.12.0

### Minor Changes

- [Changed] - URLs for the cookie statement and tech list ([#1086](https://github.com/justeattakeaway/pie/pull/1086)) by [@ashleynolan](https://github.com/ashleynolan)

## 0.11.13

### Patch Changes

- [Changed] - Rename `pie-switch-changed` event to `change`. ([#1084](https://github.com/justeattakeaway/pie/pull/1084)) by [@xander-marjoram](https://github.com/xander-marjoram)

  [Changed] - Add native `event.target.checked` behaviour for `pie-switch` `change` event.

- Updated dependencies [[`6af87a9e1`](https://github.com/justeattakeaway/pie/commit/6af87a9e1da042c3a581133b32b81cfe4abcb3ce)]:
  - @justeattakeaway/pie-switch@0.19.0

## 0.11.12

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-icon-button@0.24.3
  - @justeattakeaway/pie-modal@0.35.5
  - @justeattakeaway/pie-switch@0.18.4

## 0.11.11

### Patch Changes

- Updated dependencies [[`eeab3c0d6`](https://github.com/justeattakeaway/pie/commit/eeab3c0d6db1204f8c42620f9bd3167252609f5c)]:
  - @justeattakeaway/pie-modal@0.35.4
  - @justeattakeaway/pie-icon-button@0.24.2
  - @justeattakeaway/pie-switch@0.18.3

## 0.11.10

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-icon-button@0.24.1
  - @justeattakeaway/pie-modal@0.35.3
  - @justeattakeaway/pie-switch@0.18.2

## 0.11.9

### Patch Changes

- Updated dependencies [[`232990b65`](https://github.com/justeattakeaway/pie/commit/232990b650adb96af8a9dea8d66acc31c47bd5d8)]:
  - @justeattakeaway/pie-button@0.41.0
  - @justeattakeaway/pie-modal@0.35.2

## 0.11.8

### Patch Changes

- Updated dependencies [[`15c218bfd`](https://github.com/justeattakeaway/pie/commit/15c218bfd1df4a11de2a9e29d914c1642fb7b7e3)]:
  - @justeattakeaway/pie-button@0.40.2
  - @justeattakeaway/pie-modal@0.35.1

## 0.11.7

### Patch Changes

- Updated dependencies [[`0d7ebcd20`](https://github.com/justeattakeaway/pie/commit/0d7ebcd2084ccd716d9d09772a1a78abe069c11e), [`ee8720cfd`](https://github.com/justeattakeaway/pie/commit/ee8720cfd477fcee139c8fcdf2cbe177a7efdd24)]:
  - @justeattakeaway/pie-icon-button@0.24.0
  - @justeattakeaway/pie-modal@0.35.0

## 0.11.6

### Patch Changes

- Updated dependencies [[`9a3a1db82`](https://github.com/justeattakeaway/pie/commit/9a3a1db82ffd69e9583721b703cd85ac1d34e1f3), [`9a3a1db82`](https://github.com/justeattakeaway/pie/commit/9a3a1db82ffd69e9583721b703cd85ac1d34e1f3), [`905e78762`](https://github.com/justeattakeaway/pie/commit/905e78762512739c7b103f4ac5e876062ae2ab7f)]:
  - @justeattakeaway/pie-webc-core@0.13.0
  - @justeattakeaway/pie-icon-button@0.23.0
  - @justeattakeaway/pie-modal@0.34.1
  - @justeattakeaway/pie-switch@0.18.1
  - @justeattakeaway/pie-button@0.40.1
  - @justeattakeaway/pie-divider@0.9.3
  - @justeattakeaway/pie-link@0.11.3

## 0.11.5

### Patch Changes

- Updated dependencies [[`10cf54269`](https://github.com/justeattakeaway/pie/commit/10cf542691f18bc4a93e84e2045985e14efc6330), [`10cf54269`](https://github.com/justeattakeaway/pie/commit/10cf542691f18bc4a93e84e2045985e14efc6330)]:
  - @justeattakeaway/pie-icon-button@0.22.0
  - @justeattakeaway/pie-button@0.40.0
  - @justeattakeaway/pie-modal@0.34.0
  - @justeattakeaway/pie-switch@0.18.0

## 0.11.4

### Patch Changes

- Updated dependencies [[`afb4b53b9`](https://github.com/justeattakeaway/pie/commit/afb4b53b94c016116155f81054778df3b856b8f4)]:
  - @justeattakeaway/pie-webc-core@0.12.0
  - @justeattakeaway/pie-button@0.39.1
  - @justeattakeaway/pie-divider@0.9.2
  - @justeattakeaway/pie-icon-button@0.21.3
  - @justeattakeaway/pie-link@0.11.2
  - @justeattakeaway/pie-modal@0.33.1

## 0.11.4-next.0

### Patch Changes

- Updated dependencies [[`fdd981eb7`](https://github.com/justeattakeaway/pie/commit/fdd981eb739db0ff1eda27f56f3a4eca97f34652)]:
  - @justeattakeaway/pie-webc-core@0.12.0-next.0
  - @justeattakeaway/pie-button@0.39.1-next.0
  - @justeattakeaway/pie-divider@0.9.2-next.0
  - @justeattakeaway/pie-icon-button@0.21.3-next.0
  - @justeattakeaway/pie-link@0.11.2-next.0
  - @justeattakeaway/pie-modal@0.33.1-next.0

## 0.11.3

### Patch Changes

- [Fixed] - Changed personalised to UK rather the US spelling ([#1015](https://github.com/justeattakeaway/pie/pull/1015)) by [@ashleynolan](https://github.com/ashleynolan)

- Updated dependencies [[`22336ec6f`](https://github.com/justeattakeaway/pie/commit/22336ec6fe042a64a6631a2350d0c95aeac20014)]:
  - @justeattakeaway/pie-modal@0.33.0

## 0.11.2

### Patch Changes

- Updated dependencies [[`49f7365a9`](https://github.com/justeattakeaway/pie/commit/49f7365a9252eed71d7e2a36f3a48b0452a483f7), [`29fb689d2`](https://github.com/justeattakeaway/pie/commit/29fb689d2ad3c4be035553cdd61c15edb3f603fc)]:
  - @justeattakeaway/pie-button@0.39.0
  - @justeattakeaway/pie-modal@0.32.3

## 0.11.1

### Patch Changes

- Updated dependencies [[`d65cb79aa`](https://github.com/justeattakeaway/pie/commit/d65cb79aaf308309b39d5b25a65962e35a2ed3f5), [`212f4db03`](https://github.com/justeattakeaway/pie/commit/212f4db030c68b7d32c622c54fe3e037dbfae679)]:
  - @justeattakeaway/pie-switch@0.17.2
  - @justeattakeaway/pie-button@0.38.0
  - @justeattakeaway/pie-modal@0.32.2

## 0.11.0

### Minor Changes

- [Added] Remaining translations to cookie banner ([#981](https://github.com/justeattakeaway/pie/pull/981)) by [@kevinrodrigues](https://github.com/kevinrodrigues)

### Patch Changes

- [Changed] - Allow more specific overrides in vite config ([#980](https://github.com/justeattakeaway/pie/pull/980)) by [@xander-marjoram](https://github.com/xander-marjoram)

  [Changed] - Component dependencies are the only JET packages that should be marked as external

- Updated dependencies [[`bad610889`](https://github.com/justeattakeaway/pie/commit/bad610889be57c2115b8e3abe8504679df44b275)]:
  - @justeattakeaway/pie-button@0.37.1
  - @justeattakeaway/pie-icon-button@0.21.2
  - @justeattakeaway/pie-modal@0.32.1

## 0.10.2

### Patch Changes

- [Changed] - Use latest pie-design-tokens ([#979](https://github.com/justeattakeaway/pie/pull/979)) by [@xander-marjoram](https://github.com/xander-marjoram)

- Updated dependencies [[`8bf261090`](https://github.com/justeattakeaway/pie/commit/8bf2610903a3ac05c51e9c1d2444d09f64feeeba), [`65f4525cd`](https://github.com/justeattakeaway/pie/commit/65f4525cd5eec7d301312c636e662e97099b4835), [`fbe8a5822`](https://github.com/justeattakeaway/pie/commit/fbe8a58222f62cfda191014f83169d8e44007034)]:
  - @justeattakeaway/pie-button@0.37.0
  - @justeattakeaway/pie-modal@0.32.0

## 0.10.1

### Patch Changes

- [Fixed] - Correct mistake in merge conflict resolution ([#968](https://github.com/justeattakeaway/pie/pull/968)) by [@xander-marjoram](https://github.com/xander-marjoram)

## 0.10.0

### Minor Changes

- [Changed] - Move pie component deps from devDependencies to dependencies ([#949](https://github.com/justeattakeaway/pie/pull/949)) by [@xander-marjoram](https://github.com/xander-marjoram)

- [Changed] - Add missing imports for dependent components ([#949](https://github.com/justeattakeaway/pie/pull/949)) by [@xander-marjoram](https://github.com/xander-marjoram)

  [Changed] - Update component import section of READMEs

- [Added] - 'locale' prop and implemented the localisation feature ([#936](https://github.com/justeattakeaway/pie/pull/936)) by [@fernandofranca](https://github.com/fernandofranca)

  [Fixed] - Added imports to ensure web components dependencies are defined in runtime

### Patch Changes

- [Fixed] - TS build errors ([#964](https://github.com/justeattakeaway/pie/pull/964)) by [@fernandofranca](https://github.com/fernandofranca)

- Updated dependencies [[`c75405299`](https://github.com/justeattakeaway/pie/commit/c75405299b867d5a0214584b5172e4598a56ba4d), [`c75405299`](https://github.com/justeattakeaway/pie/commit/c75405299b867d5a0214584b5172e4598a56ba4d)]:
  - @justeattakeaway/pie-modal@0.31.0
  - @justeattakeaway/pie-icon-button@0.21.1
  - @justeattakeaway/pie-divider@0.9.1
  - @justeattakeaway/pie-button@0.36.1
  - @justeattakeaway/pie-switch@0.17.1
  - @justeattakeaway/pie-link@0.11.1

## 0.9.0

### Minor Changes

- [Removed] - pie-monorepo specific content from Web Component READMES ([#904](https://github.com/justeattakeaway/pie/pull/904)) by [@LTurns](https://github.com/LTurns)

### Patch Changes

- [Changed] - `hasPrimaryActionsOnly` prop description to be less tied to the copy ([#929](https://github.com/justeattakeaway/pie/pull/929)) by [@xander-marjoram](https://github.com/xander-marjoram)

  [Removed] - explicit dependencies on the storybook actions and docs addons because these come through the essentials package

## 0.8.0

### Minor Changes

- [Added] - `hasPrimaryActionsOnly` prop to cookie-banner ([#927](https://github.com/justeattakeaway/pie/pull/927)) by [@xander-marjoram](https://github.com/xander-marjoram)

## 0.7.0

### Minor Changes

- [Added] - @tagname jsdoc comment to top of component class and use new defineCustomElement function to define the components ([#905](https://github.com/justeattakeaway/pie/pull/905)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`4cab049d1`](https://github.com/justeattakeaway/pie/commit/4cab049d1e78196bcd4411efba8d82d86f7a4f06)]:
  - @justeattakeaway/pie-webc-core@0.11.0

## 0.6.0

### Minor Changes

- [Added] - z-index tokens to the pie-css package ([#862](https://github.com/justeattakeaway/pie/pull/862)) by [@raoufswe](https://github.com/raoufswe)

  [Fixed] - Ensure the cookie banner has a correct stacking order

- [Fixed] - License removed from packages ([#869](https://github.com/justeattakeaway/pie/pull/869)) by [@kevinrodrigues](https://github.com/kevinrodrigues)

### Patch Changes

- Updated dependencies [[`e50b0fe60`](https://github.com/justeattakeaway/pie/commit/e50b0fe60d1be37ac48923316bef8e5c181c7d9e)]:
  - @justeattakeaway/pie-webc-core@0.10.0

## 0.5.0

### Minor Changes

- [Added] - set sideEffects package.json property to correctly communicate to bundlers such as webpack that js files in the component dist folders contain side effects and should therefore not be treeshaken when the entire library is imported. [Reference](https://cube.dev/blog/how-to-build-tree-shakeable-javascript-libraries) ([#854](https://github.com/justeattakeaway/pie/pull/854)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- [Changed] - Align author field for all packages ([#852](https://github.com/justeattakeaway/pie/pull/852)) by [@xander-marjoram](https://github.com/xander-marjoram)

- Updated dependencies [[`8c03d23f3`](https://github.com/justeattakeaway/pie/commit/8c03d23f3790744be56ed4a5b87da885108a26ab)]:
  - @justeattakeaway/pie-webc-core@0.9.1

## 0.4.1

### Patch Changes

- Updated dependencies [[`9d689eb08`](https://github.com/justeattakeaway/pie/commit/9d689eb0818c4d686d93b5cdd9d708115a066c1e), [`9d689eb08`](https://github.com/justeattakeaway/pie/commit/9d689eb0818c4d686d93b5cdd9d708115a066c1e)]:
  - @justeattakeaway/pie-webc-core@0.9.0

## 0.4.0

### Minor Changes

- [Added] - hook up text links to button actions ([#799](https://github.com/justeattakeaway/pie/pull/799)) by [@raoufswe](https://github.com/raoufswe)

## 0.3.1

### Patch Changes

- [Changed] - add missing peer dependencies ([#784](https://github.com/justeattakeaway/pie/pull/784)) by [@siggerzz](https://github.com/siggerzz)

  [Changed] - update packages, including `@babel/core` and `@justeat/pie-design-tokens`

## 0.3.0

### Minor Changes

- [Added] add modal content and toggles ([#772](https://github.com/justeattakeaway/pie/pull/772)) by [@raoufswe](https://github.com/raoufswe)

## 0.2.0

### Minor Changes

- [Changed] - Use button tag for manage preferences link and update test naming to start with 'should' ([#759](https://github.com/justeattakeaway/pie/pull/759)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - Add a manage preferences modal to the cookie banner and event emitters to notify consumers of user interactions ([#753](https://github.com/justeattakeaway/pie/pull/753)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.1.0

### Minor Changes

- [Added] - Basic styling and hardcoded markup for the cookie banner ([#750](https://github.com/justeattakeaway/pie/pull/750)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - New pie-cookie-banner component (just generated files) ([#746](https://github.com/justeattakeaway/pie/pull/746)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`ebd324485`](https://github.com/justeattakeaway/pie/commit/ebd3244852a76339d49f50d413197dbc683aef83)]:
  - @justeattakeaway/pie-webc-core@0.8.0
