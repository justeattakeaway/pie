# @justeattakeaway/pie-icon-button

## 2.9.1

### Patch Changes

- Updated dependencies [[`0410423`](https://github.com/justeattakeaway/pie/commit/0410423d2548474fa6551549d6a6df8caf30d359)]:
  - @justeattakeaway/pie-icons-webc@1.33.0

## 2.9.0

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
  - @justeattakeaway/pie-icons-webc@1.32.3

## 2.8.7

### Patch Changes

- [Changed] - Published to npm with trusted publishing, so each version on npm shows the commit and workflow run that built it. ([#3373](https://github.com/justeattakeaway/pie/pull/3373)) by [@siggerzz](https://github.com/siggerzz)

- Updated dependencies [[`cf43f53`](https://github.com/justeattakeaway/pie/commit/cf43f5376a3851bd2f76383d6df73ac7ed1c8bbf)]:
  - @justeattakeaway/pie-spinner@1.5.14
  - @justeattakeaway/pie-webc-core@22.1.2
  - @justeattakeaway/pie-icons-webc@1.32.2

## 2.8.6

### Patch Changes

- Updated dependencies [[`a87d3ed`](https://github.com/justeattakeaway/pie/commit/a87d3ed3127dd7a79389b1edd9fdffc9076f46c2), [`a87d3ed`](https://github.com/justeattakeaway/pie/commit/a87d3ed3127dd7a79389b1edd9fdffc9076f46c2)]:
  - @justeattakeaway/pie-webc-core@22.1.1
  - @justeattakeaway/pie-icons-webc@1.32.1
  - @justeattakeaway/pie-spinner@1.5.13

## 2.8.5

### Patch Changes

- Updated dependencies [[`400f709`](https://github.com/justeattakeaway/pie/commit/400f7098cadc6632c0584ede5bfd0d27e025a854)]:
  - @justeattakeaway/pie-icons-webc@1.32.0

## 2.8.4

### Patch Changes

- Updated dependencies [[`7dff68c`](https://github.com/justeattakeaway/pie/commit/7dff68ca731b7ad07387aa2da23ac51a8d030fb7)]:
  - @justeattakeaway/pie-webc-core@22.1.0
  - @justeattakeaway/pie-spinner@1.5.12
  - @justeattakeaway/pie-icons-webc@1.31.1

## 2.8.3

### Patch Changes

- Updated dependencies [[`18d05e6`](https://github.com/justeattakeaway/pie/commit/18d05e6f87f8cde6ef8522266b5d1f98c38961f2)]:
  - @justeattakeaway/pie-icons-webc@1.31.0

## 2.8.2

### Patch Changes

- Updated dependencies [[`2d33784`](https://github.com/justeattakeaway/pie/commit/2d33784c0fcd25b3cb1f6b6e381201e848376213)]:
  - @justeattakeaway/pie-icons-webc@1.30.0

## 2.8.1

### Patch Changes

- Updated dependencies [[`ed9fd36`](https://github.com/justeattakeaway/pie/commit/ed9fd3620fd4d43c672f8f8202bf3835683fb88e)]:
  - @justeattakeaway/pie-webc-core@22.0.1
  - @justeattakeaway/pie-spinner@1.5.11
  - @justeattakeaway/pie-icons-webc@1.29.5

## 2.8.0

### Minor Changes

- [Added] - New `description` field on the `aria` property of `pie-button` and `pie-icon-button`, rendered as an `aria-description` attribute on the internal button or anchor element. The text travels as a string, so it reaches assistive technologies even when an `aria-describedby` IDREF cannot cross the component's shadow boundary, the intended route for describing a PIE component trigger from a `pie-tooltip` panel in tooltip mode. ([#3225](https://github.com/justeattakeaway/pie/pull/3225)) by [@jamieomaguire](https://github.com/jamieomaguire)

  [Added] - New `haspopup` and `expanded` fields on the `aria` property of `pie-button`, rendered as `aria-haspopup` and `aria-expanded` attributes on the internal button or anchor element, so the button can announce that it opens a popup such as a dialog, and track whether that popup is open.

## 2.7.35

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.5.10
  - @justeattakeaway/pie-webc-core@22.0.0
  - @justeattakeaway/pie-icons-webc@1.29.4

## 2.7.34

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.5.9
  - @justeattakeaway/pie-webc-core@21.0.0
  - @justeattakeaway/pie-icons-webc@1.29.3

## 2.7.33

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.5.8
  - @justeattakeaway/pie-webc-core@20.0.0
  - @justeattakeaway/pie-icons-webc@1.29.2

## 2.7.32

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.5.7
  - @justeattakeaway/pie-webc-core@19.0.0
  - @justeattakeaway/pie-icons-webc@1.29.1

## 2.7.31

### Patch Changes

- [Fixed] - Rogue back tick broke readme formatting in storybook ([#3138](https://github.com/justeattakeaway/pie/pull/3138)) by [@jamieomaguire](https://github.com/jamieomaguire)

- Updated dependencies [[`69ed425`](https://github.com/justeattakeaway/pie/commit/69ed4254b81db47e7dec69e6312b46af93e2325a)]:
  - @justeattakeaway/pie-icons-webc@1.29.0

## 2.7.30

### Patch Changes

- Updated dependencies [[`dbe46d3`](https://github.com/justeattakeaway/pie/commit/dbe46d396da315065477f4418cf07b9136c6b4d6)]:
  - @justeattakeaway/pie-webc-core@18.1.0
  - @justeattakeaway/pie-spinner@1.5.6
  - @justeattakeaway/pie-icons-webc@1.28.1

## 2.7.29

### Patch Changes

- Updated dependencies [[`2112542`](https://github.com/justeattakeaway/pie/commit/211254298feb069d4b59c34c04b7e9535e3c421f)]:
  - @justeattakeaway/pie-icons-webc@1.28.0
  - @justeattakeaway/pie-spinner@1.5.5
  - @justeattakeaway/pie-webc-core@18.0.0

## 2.7.28

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.5.4
  - @justeattakeaway/pie-webc-core@17.0.0
  - @justeattakeaway/pie-icons-webc@1.27.3

## 2.7.27

### Patch Changes

- Updated dependencies [[`e9ef549`](https://github.com/justeattakeaway/pie/commit/e9ef54989cea1df4f77b9bb2923390318d00fa5e)]:
  - @justeattakeaway/pie-webc-core@16.1.1
  - @justeattakeaway/pie-spinner@1.5.3
  - @justeattakeaway/pie-icons-webc@1.27.2

## 2.7.26

### Patch Changes

- Updated dependencies [[`d7e5d5d`](https://github.com/justeattakeaway/pie/commit/d7e5d5d211be24a29cff33b077509d5cf4b6289b), [`d7e5d5d`](https://github.com/justeattakeaway/pie/commit/d7e5d5d211be24a29cff33b077509d5cf4b6289b)]:
  - @justeattakeaway/pie-webc-core@16.1.0
  - @justeattakeaway/pie-spinner@1.5.2
  - @justeattakeaway/pie-icons-webc@1.27.1

## 2.7.25

### Patch Changes

- Updated dependencies [[`abe8453`](https://github.com/justeattakeaway/pie/commit/abe8453d6973f69e96e6ed6914dad38be31364cd)]:
  - @justeattakeaway/pie-icons-webc@1.27.0

## 2.7.24

### Patch Changes

- Updated dependencies [[`263d435`](https://github.com/justeattakeaway/pie/commit/263d43519df6caa234ac8e6648d228bead1f29c6)]:
  - @justeattakeaway/pie-icons-webc@1.26.0

## 2.7.23

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.5.1
  - @justeattakeaway/pie-webc-core@16.0.0
  - @justeattakeaway/pie-icons-webc@1.25.4

## 2.7.22

### Patch Changes

- Updated dependencies [[`3f3e72b`](https://github.com/justeattakeaway/pie/commit/3f3e72bd9264df646f057adeae985c87867330b4)]:
  - @justeattakeaway/pie-spinner@1.5.0

## 2.7.21

### Patch Changes

- Updated dependencies [[`1926dd6`](https://github.com/justeattakeaway/pie/commit/1926dd6a8e486dd8af9a532b8addb67a5c1cdc8b)]:
  - @justeattakeaway/pie-webc-core@15.1.0
  - @justeattakeaway/pie-spinner@1.4.19
  - @justeattakeaway/pie-icons-webc@1.25.3

## 2.7.20

### Patch Changes

- Updated dependencies [[`a320798`](https://github.com/justeattakeaway/pie/commit/a320798003252582e5c8360e8510a43cf74e3d36)]:
  - @justeattakeaway/pie-webc-core@15.0.1
  - @justeattakeaway/pie-spinner@1.4.18
  - @justeattakeaway/pie-icons-webc@1.25.2

## 2.7.19

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.4.17
  - @justeattakeaway/pie-webc-core@15.0.0
  - @justeattakeaway/pie-icons-webc@1.25.1

## 2.7.18

### Patch Changes

- [Fixed] - enable hover only for devices that support it ([#2929](https://github.com/justeattakeaway/pie/pull/2929)) by [@fernandofranca](https://github.com/fernandofranca)

## 2.7.17

### Patch Changes

- Updated dependencies [[`2dea535`](https://github.com/justeattakeaway/pie/commit/2dea535e7d9877684d01872684ad54238fb00914)]:
  - @justeattakeaway/pie-icons-webc@1.25.0

## 2.7.16

### Patch Changes

- Updated dependencies [[`de178ad`](https://github.com/justeattakeaway/pie/commit/de178ad7140252380280fd2c01ab2e16eb15175b)]:
  - @justeattakeaway/pie-icons-webc@1.24.3

## 2.7.15

### Patch Changes

- [Changed] - script invocation patterns, replacing npx with yarn ([#2891](https://github.com/justeattakeaway/pie/pull/2891)) by [@fernandofranca](https://github.com/fernandofranca)

- Updated dependencies [[`383b940`](https://github.com/justeattakeaway/pie/commit/383b9408d880e6fcd3576a80a9fd2c42cd75bb9d)]:
  - @justeattakeaway/pie-webc-core@14.0.2
  - @justeattakeaway/pie-spinner@1.4.16
  - @justeattakeaway/pie-icons-webc@1.24.2

## 2.7.14

### Patch Changes

- Updated dependencies [[`fc9adc8`](https://github.com/justeattakeaway/pie/commit/fc9adc8e1fe3b00e2f03c0f24d802ca34d8a8ea9)]:
  - @justeattakeaway/pie-icons-webc@1.24.1

## 2.7.13

### Patch Changes

- Updated dependencies [[`c272cb5`](https://github.com/justeattakeaway/pie/commit/c272cb59073e8864ed538228d35b7ade776732d2)]:
  - @justeattakeaway/pie-icons-webc@1.24.0

## 2.7.12

### Patch Changes

- [Updated] - `@custom-elements-manifest/analyzer` to version that fixes issue with new version of TS - https://github.com/open-wc/custom-elements-manifest/blob/master/packages/analyzer/CHANGELOG.md#release-094 ([#2850](https://github.com/justeattakeaway/pie/pull/2850)) by [@siggerzz](https://github.com/siggerzz)

- Updated dependencies [[`65bccca`](https://github.com/justeattakeaway/pie/commit/65bccca98915636b68b630d8e5e57ecc45ba6f15)]:
  - @justeattakeaway/pie-spinner@1.4.15

## 2.7.11

### Patch Changes

- Updated dependencies [[`3f64f23`](https://github.com/justeattakeaway/pie/commit/3f64f23a59c0e3055bc56c9c9cd72f25b8129d18)]:
  - @justeattakeaway/pie-icons-webc@1.23.0

## 2.7.10

### Patch Changes

- [Updated] - custom-elements-manifest.config to use shared config from @justeattakeaway/pie-components-config ([#2826](https://github.com/justeattakeaway/pie/pull/2826)) by [@siggerzz](https://github.com/siggerzz)

- Updated dependencies [[`c5428be`](https://github.com/justeattakeaway/pie/commit/c5428be201dd7b55ded2928f7308a56ca7fa1da9)]:
  - @justeattakeaway/pie-spinner@1.4.14

## 2.7.9

### Patch Changes

- Updated dependencies [[`71f09eb`](https://github.com/justeattakeaway/pie/commit/71f09ebaa83ad17c2a23e93b131965f473a916c0)]:
  - @justeattakeaway/pie-icons-webc@1.22.0

## 2.7.8

### Patch Changes

- Updated dependencies [[`bd921bf`](https://github.com/justeattakeaway/pie/commit/bd921bf4d45e820c83b2085ced2541245c891bec)]:
  - @justeattakeaway/pie-icons-webc@1.21.5

## 2.7.7

### Patch Changes

- Updated dependencies [[`38e002f`](https://github.com/justeattakeaway/pie/commit/38e002fbf1be6f64c0937c93645adaf112bfeb77)]:
  - @justeattakeaway/pie-webc-core@14.0.1
  - @justeattakeaway/pie-spinner@1.4.13
  - @justeattakeaway/pie-icons-webc@1.21.4

## 2.7.6

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.4.12
  - @justeattakeaway/pie-icons-webc@1.21.3
  - @justeattakeaway/pie-webc-core@14.0.0

## 2.7.5

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.4.11
  - @justeattakeaway/pie-icons-webc@1.21.2
  - @justeattakeaway/pie-webc-core@13.0.0

## 2.7.4

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.4.10
  - @justeattakeaway/pie-webc-core@12.0.0
  - @justeattakeaway/pie-icons-webc@1.21.1

## 2.7.3

### Patch Changes

- Updated dependencies [[`8547a78`](https://github.com/justeattakeaway/pie/commit/8547a789ffddbc950b98d24c1a683feee3a407d8)]:
  - @justeattakeaway/pie-icons-webc@1.21.0
  - @justeattakeaway/pie-spinner@1.4.9
  - @justeattakeaway/pie-webc-core@11.0.2

## 2.7.2

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.4.8
  - @justeattakeaway/pie-webc-core@11.0.1
  - @justeattakeaway/pie-icons-webc@1.20.8

## 2.7.1

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.4.7
  - @justeattakeaway/pie-webc-core@11.0.0
  - @justeattakeaway/pie-icons-webc@1.20.7

## 2.7.0

### Minor Changes

- [Added] - haspopup to AriaProps ([#2716](https://github.com/justeattakeaway/pie/pull/2716)) by [@renorram](https://github.com/renorram)

## 2.6.7

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.4.6
  - @justeattakeaway/pie-webc-core@10.0.0
  - @justeattakeaway/pie-icons-webc@1.20.6

## 2.6.6

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.4.5
  - @justeattakeaway/pie-webc-core@9.0.0
  - @justeattakeaway/pie-icons-webc@1.20.5

## 2.6.5

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.4.4
  - @justeattakeaway/pie-webc-core@8.0.1
  - @justeattakeaway/pie-icons-webc@1.20.4

## 2.6.4

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.4.3
  - @justeattakeaway/pie-webc-core@8.0.0
  - @justeattakeaway/pie-icons-webc@1.20.3

## 2.6.3

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.4.2
  - @justeattakeaway/pie-webc-core@7.0.0
  - @justeattakeaway/pie-icons-webc@1.20.2

## 2.6.2

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.4.1
  - @justeattakeaway/pie-webc-core@6.0.2
  - @justeattakeaway/pie-icons-webc@1.20.1

## 2.6.1

### Patch Changes

- Updated dependencies [[`7bf9b2d`](https://github.com/justeattakeaway/pie/commit/7bf9b2dccde2f57e3e67ee3ee948905dae6deba4)]:
  - @justeattakeaway/pie-icons-webc@1.20.0

## 2.6.0

### Minor Changes

- [Added] - "ghost-inverse-light", "inverse-outline", and "ghost-secondary-dark" variants ([#2681](https://github.com/justeattakeaway/pie/pull/2681)) by [@fernandofranca](https://github.com/fernandofranca)

### Patch Changes

- Updated dependencies [[`dda9b03`](https://github.com/justeattakeaway/pie/commit/dda9b0330125a36eddf1ad48add869aac801470b)]:
  - @justeattakeaway/pie-spinner@1.4.0

## 2.5.1

### Patch Changes

- Updated dependencies [[`b9bd6c8`](https://github.com/justeattakeaway/pie/commit/b9bd6c8bacdcb8e8e8fac69872bdf2a51ba8f5a6)]:
  - @justeattakeaway/pie-icons-webc@1.19.0

## 2.5.0

### Minor Changes

- [Added] - Icon button primary-alternative-dark variant ([#2674](https://github.com/justeattakeaway/pie/pull/2674)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 2.4.0

### Minor Changes

- [Added] - support primary-alternative ([#2658](https://github.com/justeattakeaway/pie/pull/2658)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.3.7
  - @justeattakeaway/pie-webc-core@6.0.1
  - @justeattakeaway/pie-icons-webc@1.18.2

## 2.3.5

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.3.6
  - @justeattakeaway/pie-webc-core@6.0.0
  - @justeattakeaway/pie-icons-webc@1.18.1

## 2.3.4

### Patch Changes

- Updated dependencies [[`1b3835c`](https://github.com/justeattakeaway/pie/commit/1b3835c25c019165b0e536897fa3ff4886aa5ebf), [`b95891b`](https://github.com/justeattakeaway/pie/commit/b95891b441a5136caab5a40788e0ca9e1f8ca950)]:
  - @justeattakeaway/pie-icons-webc@1.18.0

## 2.3.3

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.3.5
  - @justeattakeaway/pie-webc-core@5.0.0
  - @justeattakeaway/pie-icons-webc@1.17.1

## 2.3.2

### Patch Changes

- Updated dependencies [[`e849f4a`](https://github.com/justeattakeaway/pie/commit/e849f4ac77ec44f3ee94bcbad2ce5fcd40fd6e23)]:
  - @justeattakeaway/pie-icons-webc@1.17.0

## 2.3.1

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.3.4
  - @justeattakeaway/pie-webc-core@4.0.0
  - @justeattakeaway/pie-icons-webc@1.16.2

## 2.3.0

### Minor Changes

- [Added] - support a new translucent variant ([#2596](https://github.com/justeattakeaway/pie/pull/2596)) by [@raoufswe](https://github.com/raoufswe)

### Patch Changes

- [Updated] - remove unused css variable and tidy up styles ([#2596](https://github.com/justeattakeaway/pie/pull/2596)) by [@raoufswe](https://github.com/raoufswe)

## 2.2.4

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.3.3
  - @justeattakeaway/pie-webc-core@3.0.2
  - @justeattakeaway/pie-icons-webc@1.16.1

## 2.2.3

### Patch Changes

- Updated dependencies [[`6bda90d`](https://github.com/justeattakeaway/pie/commit/6bda90d2ca60d1b6d74fd93b46a9dc1cfda2bda9)]:
  - @justeattakeaway/pie-icons-webc@1.16.0

## 2.2.2

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.3.2
  - @justeattakeaway/pie-webc-core@3.0.1
  - @justeattakeaway/pie-icons-webc@1.15.2

## 2.2.1

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-spinner@1.3.1
  - @justeattakeaway/pie-webc-core@3.0.0
  - @justeattakeaway/pie-icons-webc@1.15.1

## 2.2.0

### Minor Changes

- [Changed] - Use new DelegatesFocusMixin to delegate focus to the nearest focusable element instead of directly configuring shadowroot options in class ([#2561](https://github.com/justeattakeaway/pie/pull/2561)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Changed] - Upgrade pie-design-tokens to v7.6.1 ([#2556](https://github.com/justeattakeaway/pie/pull/2556)) by [@raoufswe](https://github.com/raoufswe)

  [Changed] - Refactor several core component styles to use the new brand refresh content opacity tokens

### Patch Changes

- Updated dependencies [[`6d7157b`](https://github.com/justeattakeaway/pie/commit/6d7157b6a2fb54f8136427c76220e5beaeee8575), [`e68681a`](https://github.com/justeattakeaway/pie/commit/e68681ac1b3242e88240a65446164522d048c26e), [`e68681a`](https://github.com/justeattakeaway/pie/commit/e68681ac1b3242e88240a65446164522d048c26e), [`d060486`](https://github.com/justeattakeaway/pie/commit/d060486296ffcb85a69717785c1605f0062b4d66)]:
  - @justeattakeaway/pie-webc-core@2.0.0
  - @justeattakeaway/pie-spinner@1.3.0
  - @justeattakeaway/pie-icons-webc@1.15.0

## 2.1.0

### Minor Changes

- [Added] - Programmatic focus method that focuses the underlying button element. ([#2546](https://github.com/justeattakeaway/pie/pull/2546)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 2.0.6

### Patch Changes

- Updated dependencies [[`afd39cf`](https://github.com/justeattakeaway/pie/commit/afd39cfd880f10fad92c2e2d8023dace26110229), [`afd39cf`](https://github.com/justeattakeaway/pie/commit/afd39cfd880f10fad92c2e2d8023dace26110229)]:
  - @justeattakeaway/pie-webc-core@1.1.0
  - @justeattakeaway/pie-spinner@1.2.5
  - @justeattakeaway/pie-icons-webc@1.14.2

## 2.0.5

### Patch Changes

- Updated dependencies [[`55c94d6`](https://github.com/justeattakeaway/pie/commit/55c94d610fa1b027d4b435640eeeb38fff0c5a1a)]:
  - @justeattakeaway/pie-icons-webc@1.14.1

## 2.0.4

### Patch Changes

- Updated dependencies [[`f1b151b`](https://github.com/justeattakeaway/pie/commit/f1b151b69db048aa6c0668351d5d0f4ad2cde40c), [`9396c3c`](https://github.com/justeattakeaway/pie/commit/9396c3c07fa3d08f3432524c2de5c182fe9a9604), [`f1b151b`](https://github.com/justeattakeaway/pie/commit/f1b151b69db048aa6c0668351d5d0f4ad2cde40c)]:
  - @justeattakeaway/pie-icons-webc@1.14.0

## 2.0.3

### Patch Changes

- Updated dependencies [[`e118da0`](https://github.com/justeattakeaway/pie/commit/e118da0ff66420635f3b5e3cad1cff5884f47632)]:
  - @justeattakeaway/pie-icons-webc@1.13.0

## 2.0.2

### Patch Changes

- [Changed] - Add consistent git info and storybook url to package.json file ([#2443](https://github.com/justeattakeaway/pie/pull/2443)) by [@jamieomaguire](https://github.com/jamieomaguire)

- Updated dependencies [[`d63ca7c`](https://github.com/justeattakeaway/pie/commit/d63ca7ccb1a40619f0118bc436550c6c02f70309)]:
  - @justeattakeaway/pie-spinner@1.2.4

## 2.0.1

### Patch Changes

- Updated dependencies [[`0bdcf37`](https://github.com/justeattakeaway/pie/commit/0bdcf37d2f1327bf309ffc002c48a8bbe8295769)]:
  - @justeattakeaway/pie-icons-webc@1.12.0

## 2.0.0

### Major Changes

- [Fixed] changed the host `display` property from `block` to `inline-block` for consistency ([#2403](https://github.com/justeattakeaway/pie/pull/2403)) by [@fernandofranca](https://github.com/fernandofranca)

### Patch Changes

- Updated dependencies [[`c8df2cd`](https://github.com/justeattakeaway/pie/commit/c8df2cdcd5a19296321b008d9a1284176d6c8855)]:
  - @justeattakeaway/pie-spinner@1.2.3

## 1.5.3

### Patch Changes

- Updated dependencies [[`352c6df`](https://github.com/justeattakeaway/pie/commit/352c6df0bfdc98c00aca084791b100950c8ce27a), [`ab8d2e0`](https://github.com/justeattakeaway/pie/commit/ab8d2e08305131ec6f8dfe9c4a1228dd91703254)]:
  - @justeattakeaway/pie-icons-webc@1.11.1
  - @justeattakeaway/pie-spinner@1.2.2

## 1.5.2

### Patch Changes

- Updated dependencies [[`89b96e1`](https://github.com/justeattakeaway/pie/commit/89b96e150ff851450581a1a4a86e2c307b3afbe4)]:
  - @justeattakeaway/pie-icons-webc@1.11.0

## 1.5.1

### Patch Changes

- [Changed] - Updated Readme content and format ([#2383](https://github.com/justeattakeaway/pie/pull/2383)) by [@jamieomaguire](https://github.com/jamieomaguire)

- Updated dependencies [[`8866307`](https://github.com/justeattakeaway/pie/commit/8866307deed67e698088e731bb87e5e6db45f0e3)]:
  - @justeattakeaway/pie-webc-core@1.0.0
  - @justeattakeaway/pie-spinner@1.2.1
  - @justeattakeaway/pie-icons-webc@1.10.1

## 1.5.0

### Minor Changes

- [Changed] - Use lit customElement decorator ([#2286](https://github.com/justeattakeaway/pie/pull/2286)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`07b8fca`](https://github.com/justeattakeaway/pie/commit/07b8fca26662f794e8e5f6137b1ee7c7f755f6b0), [`07b8fca`](https://github.com/justeattakeaway/pie/commit/07b8fca26662f794e8e5f6137b1ee7c7f755f6b0), [`07b8fca`](https://github.com/justeattakeaway/pie/commit/07b8fca26662f794e8e5f6137b1ee7c7f755f6b0), [`07b8fca`](https://github.com/justeattakeaway/pie/commit/07b8fca26662f794e8e5f6137b1ee7c7f755f6b0)]:
  - @justeattakeaway/pie-webc-core@0.26.0
  - @justeattakeaway/pie-icons-webc@1.10.0
  - @justeattakeaway/pie-spinner@1.2.0

## 1.4.4

### Patch Changes

- Updated dependencies [[`fb37abe`](https://github.com/justeattakeaway/pie/commit/fb37abe8a4d3f9fda467476bef0be2c427a1b600)]:
  - @justeattakeaway/pie-icons-webc@1.9.0

## 1.4.3

### Patch Changes

- Updated dependencies [[`39422e1`](https://github.com/justeattakeaway/pie/commit/39422e1f7f537c48a20e20a727b46c975c6ecba1)]:
  - @justeattakeaway/pie-icons-webc@1.8.0

## 1.4.2

### Patch Changes

- Updated dependencies [[`d797c8b`](https://github.com/justeattakeaway/pie/commit/d797c8b628484cfd9649e7811b8e8ee878a82349), [`3bd4b43`](https://github.com/justeattakeaway/pie/commit/3bd4b436c118eea4202e863798711af07fa64bb4)]:
  - @justeattakeaway/pie-icons-webc@1.7.0

## 1.4.1

### Patch Changes

- [Changed] - use a centralised TS declaration file for common duplicated declares ([#2303](https://github.com/justeattakeaway/pie/pull/2303)) by [@jamieomaguire](https://github.com/jamieomaguire)

- Updated dependencies [[`edb0490`](https://github.com/justeattakeaway/pie/commit/edb049031b49a1d8a752c93db4cb164aa90eed3e)]:
  - @justeattakeaway/pie-webc-core@0.25.1
  - @justeattakeaway/pie-spinner@1.1.1
  - @justeattakeaway/pie-icons-webc@1.6.2

## 1.4.0

### Minor Changes

- [Changed] - Add a v property to all components using vite to bake the version number into the code ([#2301](https://github.com/justeattakeaway/pie/pull/2301)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`87e902f`](https://github.com/justeattakeaway/pie/commit/87e902f4995af214770200e430eaec2bad7d21b3)]:
  - @justeattakeaway/pie-webc-core@0.25.0
  - @justeattakeaway/pie-spinner@1.1.0
  - @justeattakeaway/pie-icons-webc@1.6.1

## 1.3.2

### Patch Changes

- Updated dependencies [[`e05f3e3`](https://github.com/justeattakeaway/pie/commit/e05f3e31838856fed581adefd87db42691153ee6)]:
  - @justeattakeaway/pie-icons-webc@1.6.0

## 1.3.1

### Patch Changes

- [Added] - repository and homepage references to packages ([#2246](https://github.com/justeattakeaway/pie/pull/2246)) by [@ashleynolan](https://github.com/ashleynolan)

- Updated dependencies [[`46ebcee`](https://github.com/justeattakeaway/pie/commit/46ebceec9e0a16f9b4663daa72091abf687e839f)]:
  - @justeattakeaway/pie-spinner@1.0.1

## 1.3.0

### Minor Changes

- [Changed] - active and hover styles to support dark mode ([#2230](https://github.com/justeattakeaway/pie/pull/2230)) by [@dandel10n](https://github.com/dandel10n)

## 1.2.2

### Patch Changes

- Updated dependencies [[`e3f89be`](https://github.com/justeattakeaway/pie/commit/e3f89be94893177ec1ad4e38af8f996729c2caad)]:
  - @justeattakeaway/pie-icons-webc@1.5.0

## 1.2.1

### Patch Changes

- Updated dependencies [[`084bb04`](https://github.com/justeattakeaway/pie/commit/084bb04cb9547d2cce3d7d54f2364a25545703fe)]:
  - @justeattakeaway/pie-icons-webc@1.4.0

## 1.2.0

### Minor Changes

- [Changed] - Update styling for dark mode ([#2182](https://github.com/justeattakeaway/pie/pull/2182)) by [@xander-marjoram](https://github.com/xander-marjoram)

## 1.1.1

### Patch Changes

- Updated dependencies [[`a643b87`](https://github.com/justeattakeaway/pie/commit/a643b876e66d86effc318d0f0bb98b06508ee003)]:
  - @justeattakeaway/pie-icons-webc@1.3.0

## 1.1.0

### Minor Changes

- [Changed] - Updated styles to use classmap ([#2106](https://github.com/justeattakeaway/pie/pull/2106)) by [@ashleynolan](https://github.com/ashleynolan)

### Patch Changes

- Updated dependencies [[`78d17bb`](https://github.com/justeattakeaway/pie/commit/78d17bbdb36993c1e158d14aa6f7a6448fe34028)]:
  - @justeattakeaway/pie-icons-webc@1.2.0

## 1.0.0

### Major Changes

- [Changed] - Set package version to stable/first major version ([#2030](https://github.com/justeattakeaway/pie/pull/2030)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`7df4bd2ff`](https://github.com/justeattakeaway/pie/commit/7df4bd2ffd332dcd8c01f1825beb22bd316ec13f)]:
  - @justeattakeaway/pie-spinner@1.0.0

## 0.29.2

### Patch Changes

- [Changed] - Update prop definitions to align with conventions ([#2000](https://github.com/justeattakeaway/pie/pull/2000)) by [@xander-marjoram](https://github.com/xander-marjoram)

  - Use component props interface for all prop type definitions (e.g., `CardProps['href']` instead of just `string`).
    - Don't use `?` when declaring props, this comes from the interface anyway.
  - If the prop has a default value, use that from `defaultProps`, and let TS infer the type.
  - Make sure all uses of `@property()` have a `type`.
  - `@state` properties should be private and prefixed with an underscore.
  - Use `!` when a `@query` property is guaranteed to exist, reducing the complexity of the code.

- Updated dependencies [[`8d03ebaae`](https://github.com/justeattakeaway/pie/commit/8d03ebaae477b6a68a7d2af53224c05e787c7f4f)]:
  - @justeattakeaway/pie-spinner@0.7.3

## 0.29.1

### Patch Changes

- Updated dependencies [[`88d9d42ff`](https://github.com/justeattakeaway/pie/commit/88d9d42ff5652fb8de49c2fdffab0220f32b6f5a)]:
  - @justeattakeaway/pie-icons-webc@1.1.0

## 0.29.0

### Minor Changes

- [Added] - Aria property to icon button ([#1982](https://github.com/justeattakeaway/pie/pull/1982)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`8bfafc270`](https://github.com/justeattakeaway/pie/commit/8bfafc2707f7d01a64c313d23c1a4e490dc16d56), [`f46774b84`](https://github.com/justeattakeaway/pie/commit/f46774b84f05d04a7769d2ce1a0d52d2717c09c0), [`956afc8b9`](https://github.com/justeattakeaway/pie/commit/956afc8b9bfef9f4aff5070c44f6064da04b943d)]:
  - @justeattakeaway/pie-icons-webc@1.0.0

## 0.28.14

### Patch Changes

- [Fixed] - Imports to align with new linting rule ([#1622](https://github.com/justeattakeaway/pie/pull/1622)) by [@xander-marjoram](https://github.com/xander-marjoram)

  [Removed] - Empty lines at the start of some files

- Updated dependencies [[`efb35af66`](https://github.com/justeattakeaway/pie/commit/efb35af6604ca86d0b39ec01421a376050698edf)]:
  - @justeattakeaway/pie-webc-core@0.24.2
  - @justeattakeaway/pie-spinner@0.7.2
  - @justeattakeaway/pie-icons-webc@0.25.3

## 0.28.13

### Patch Changes

- Updated dependencies [[`b14535438`](https://github.com/justeattakeaway/pie/commit/b14535438da533aeb9a5520c2a239203dafb0c9a)]:
  - @justeattakeaway/pie-webc-core@0.24.1
  - @justeattakeaway/pie-spinner@0.7.1
  - @justeattakeaway/pie-icons-webc@0.25.2

## 0.28.12

### Patch Changes

- Updated dependencies [[`e99674628`](https://github.com/justeattakeaway/pie/commit/e99674628547f4603663e36634c8f04a4757bdc7)]:
  - @justeattakeaway/pie-spinner@0.7.0

## 0.28.11

### Patch Changes

- Updated dependencies [[`2f8c8be9d`](https://github.com/justeattakeaway/pie/commit/2f8c8be9d8c90a2e2be2e58d7d2bec99cbac9792)]:
  - @justeattakeaway/pie-icons-webc@0.25.1

## 0.28.10

### Patch Changes

- [Added] - pie-css as a dev dependency ([#1667](https://github.com/justeattakeaway/pie/pull/1667)) by [@xander-marjoram](https://github.com/xander-marjoram)

  [Changed] - updated component generator

- Updated dependencies [[`b32bf5d25`](https://github.com/justeattakeaway/pie/commit/b32bf5d257bb87da130194a9fe2ddf3ec93bced9), [`ccfe4583c`](https://github.com/justeattakeaway/pie/commit/ccfe4583c274531d879b9c877f4c5c08dc9418cd)]:
  - @justeattakeaway/pie-spinner@0.6.7
  - @justeattakeaway/pie-icons-webc@0.25.0

## 0.28.9

### Patch Changes

- [Changed] - Update default props generic helper type to include all props by default ([#1582](https://github.com/justeattakeaway/pie/pull/1582)) by [@xander-marjoram](https://github.com/xander-marjoram)

  [Changed] - Naming of generic type
  [Added] - JSDoc comment

- Updated dependencies [[`ff65968f6`](https://github.com/justeattakeaway/pie/commit/ff65968f61ef9c998662416f72c1b9999567d9f7)]:
  - @justeattakeaway/pie-webc-core@0.24.0
  - @justeattakeaway/pie-spinner@0.6.6
  - @justeattakeaway/pie-icons-webc@0.24.2

## 0.28.8

### Patch Changes

- [Changed] - Point to updated component page link in docs site from readme file ([#1548](https://github.com/justeattakeaway/pie/pull/1548)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.28.7

### Patch Changes

- Updated dependencies [[`17f9409d2`](https://github.com/justeattakeaway/pie/commit/17f9409d2a3bc66570694fb80e4d7501fd6e819e)]:
  - @justeattakeaway/pie-icons-webc@0.24.1

## 0.28.6

### Patch Changes

- [Changed] - components to use a single source of truth for props default values ([#1451](https://github.com/justeattakeaway/pie/pull/1451)) by [@fernandofranca](https://github.com/fernandofranca)

- Updated dependencies [[`bfb142f84`](https://github.com/justeattakeaway/pie/commit/bfb142f848a06a8ac6662b300289e34eb22bb6bd), [`bfb142f84`](https://github.com/justeattakeaway/pie/commit/bfb142f848a06a8ac6662b300289e34eb22bb6bd), [`abaadfddc`](https://github.com/justeattakeaway/pie/commit/abaadfddc651f9b2516e94449211bbd19a1bf651)]:
  - @justeattakeaway/pie-webc-core@0.23.0
  - @justeattakeaway/pie-spinner@0.6.5
  - @justeattakeaway/pie-icons-webc@0.24.0

## 0.28.5

### Patch Changes

- Updated dependencies [[`ab5cad99b`](https://github.com/justeattakeaway/pie/commit/ab5cad99bd66e4bd37804b6173bedc37217592d8)]:
  - @justeattakeaway/pie-webc-core@0.22.0
  - @justeattakeaway/pie-spinner@0.6.4
  - @justeattakeaway/pie-icons-webc@0.23.1

## 0.28.4

### Patch Changes

- Updated dependencies [[`9eb62f192`](https://github.com/justeattakeaway/pie/commit/9eb62f19282a96a6abaa7400ebf4188febda97b2), [`d325ed167`](https://github.com/justeattakeaway/pie/commit/d325ed167056d6d3e14f8b4535c9d3b2e8c16b90)]:
  - @justeattakeaway/pie-icons-webc@0.23.0

## 0.28.3

### Patch Changes

- [Fixed] - close tag correctly ([#1378](https://github.com/justeattakeaway/pie/pull/1378)) by [@xander-marjoram](https://github.com/xander-marjoram)

- [Removed] - Unneeded `bundledJetDeps` array (patch versions are required because pie-components-config is a dev dependency) ([#1378](https://github.com/justeattakeaway/pie/pull/1378)) by [@xander-marjoram](https://github.com/xander-marjoram)

- Updated dependencies [[`9bdd9c947`](https://github.com/justeattakeaway/pie/commit/9bdd9c947110688f509140bfa480dbe8d7770ff9), [`9bdd9c947`](https://github.com/justeattakeaway/pie/commit/9bdd9c947110688f509140bfa480dbe8d7770ff9)]:
  - @justeattakeaway/pie-icons-webc@0.22.0
  - @justeattakeaway/pie-spinner@0.6.3
  - @justeattakeaway/pie-webc-core@0.21.1

## 0.28.2

### Patch Changes

- Updated dependencies [[`1086464e8`](https://github.com/justeattakeaway/pie/commit/1086464e86fbce635f4a30783b0c145b7f5854e3)]:
  - @justeattakeaway/pie-webc-core@0.21.0
  - @justeattakeaway/pie-icons-webc@0.21.0
  - @justeattakeaway/pie-spinner@0.6.2

## 0.28.1

### Patch Changes

- [Added] - pieMetadata object to component package.json files with a componentStatus property to query when needing the current component status ([#1361](https://github.com/justeattakeaway/pie/pull/1361)) by [@jamieomaguire](https://github.com/jamieomaguire)

- Updated dependencies [[`a7495cba5`](https://github.com/justeattakeaway/pie/commit/a7495cba55203b5dea71e9c51d50cb04fe4bb759)]:
  - @justeattakeaway/pie-spinner@0.6.1

## 0.28.0

### Minor Changes

- [Changed] - Update tsconfig target to es2021 ([#1341](https://github.com/justeattakeaway/pie/pull/1341)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`130f1aaa3`](https://github.com/justeattakeaway/pie/commit/130f1aaa32ccd464b213febf75dd147e6b8aecc3)]:
  - @justeattakeaway/pie-spinner@0.6.0
  - @justeattakeaway/pie-webc-core@0.20.0
  - @justeattakeaway/pie-icons-webc@0.20.0

## 0.27.7

### Patch Changes

- [Added] - pie-css import to playwright/index.html ([#1281](https://github.com/justeattakeaway/pie/pull/1281)) by [@xander-marjoram](https://github.com/xander-marjoram)

- Updated dependencies [[`b91297ea3`](https://github.com/justeattakeaway/pie/commit/b91297ea312cb668301b6fa01790371dcf63d830), [`2c85aecb9`](https://github.com/justeattakeaway/pie/commit/2c85aecb9da3989c5a3111a140a87be33d441094), [`2c85aecb9`](https://github.com/justeattakeaway/pie/commit/2c85aecb9da3989c5a3111a140a87be33d441094)]:
  - @justeattakeaway/pie-webc-core@0.19.1
  - @justeattakeaway/pie-spinner@0.5.5
  - @justeattakeaway/pie-icons-webc@0.19.1

## 0.27.6

### Patch Changes

- Updated dependencies [[`473f57efc`](https://github.com/justeattakeaway/pie/commit/473f57efcef3b47d8641436015b1a3af7da8b6c4)]:
  - @justeattakeaway/pie-icons-webc@0.19.0

## 0.27.5

### Patch Changes

- Updated dependencies [[`ccb7640d9`](https://github.com/justeattakeaway/pie/commit/ccb7640d9908a4e154780541b8594e1ede1a22fd), [`4f89146dc`](https://github.com/justeattakeaway/pie/commit/4f89146dc83c7eb72cecc0b83be6d718aa395ae1)]:
  - @justeattakeaway/pie-icons-webc@0.18.0
  - @justeattakeaway/pie-webc-core@0.19.0
  - @justeattakeaway/pie-spinner@0.5.4

## 0.27.4

### Patch Changes

- Updated dependencies [[`86791bd11`](https://github.com/justeattakeaway/pie/commit/86791bd11b7b5e53f171b212699831a79ec4e2d2)]:
  - @justeattakeaway/pie-webc-core@0.18.0
  - @justeattakeaway/pie-spinner@0.5.3
  - @justeattakeaway/pie-icons-webc@0.17.3

## 0.27.3

### Patch Changes

- [Changed] - replaces inline icon in visual tests with pie-icon-webc ([#1149](https://github.com/justeattakeaway/pie/pull/1149)) by [@dandel10n](https://github.com/dandel10n)

## 0.27.2

### Patch Changes

- [Fixed] - Components props consistency issues ([#1141](https://github.com/justeattakeaway/pie/pull/1141)) by [@fernandofranca](https://github.com/fernandofranca)

- Updated dependencies [[`365681462`](https://github.com/justeattakeaway/pie/commit/3656814623c74dbe49a25c894292d4621697ec7c)]:
  - @justeattakeaway/pie-spinner@0.5.2

## 0.27.1

### Patch Changes

- [Removed] - custom-elements.json not needed in source control ([#1181](https://github.com/justeattakeaway/pie/pull/1181)) by [@ashleynolan](https://github.com/ashleynolan)

- Updated dependencies [[`2763c522a`](https://github.com/justeattakeaway/pie/commit/2763c522a9d8df376c0353c3ba8db5dbf9410c08), [`515438272`](https://github.com/justeattakeaway/pie/commit/5154382729aee39ce38fe98a8b65791ba2f79187)]:
  - @justeattakeaway/pie-webc-core@0.17.1
  - @justeattakeaway/pie-spinner@0.5.1
  - @justeattakeaway/pie-icons-webc@0.17.2

## 0.27.0

### Minor Changes

- [Added] - React base TypeScript types ([#1164](https://github.com/justeattakeaway/pie/pull/1164)) by [@fernandofranca](https://github.com/fernandofranca)

  [Changed] - set optional props as optional

### Patch Changes

- Updated dependencies [[`918593afd`](https://github.com/justeattakeaway/pie/commit/918593afd939e8c911542235a5d861680ceba2d0), [`24be8ac1a`](https://github.com/justeattakeaway/pie/commit/24be8ac1a5b5113b94c1971b9a59713fbaf86be5)]:
  - @justeattakeaway/pie-webc-core@0.17.0
  - @justeattakeaway/pie-spinner@0.5.0
  - @justeattakeaway/pie-icons-webc@0.17.1

## 0.26.0

### Minor Changes

- [Changed] - Added `@justeattakeaway/pie-wrapper-react` as a devDependency as `build` now relies on the publish `add-react-wrapper` executable ([#1144](https://github.com/justeattakeaway/pie/pull/1144)) by [@siggerzz](https://github.com/siggerzz)

- [Added] - Add new `create:manifest` script to create `custom-elements.json` in the components root directory. ([#1144](https://github.com/justeattakeaway/pie/pull/1144)) by [@siggerzz](https://github.com/siggerzz)

  [Added] - `custom-elements-manifest.config.mjs`.
  [Changed] - `package.json` to correctly export the produced `custom-elements.json`.

### Patch Changes

- Updated dependencies [[`320ee9d4b`](https://github.com/justeattakeaway/pie/commit/320ee9d4b53df60d2e69256c5a64c7abfbfbae16), [`4c65a8176`](https://github.com/justeattakeaway/pie/commit/4c65a8176273f3883dc2be2d0c8a33aef56f8993), [`4c65a8176`](https://github.com/justeattakeaway/pie/commit/4c65a8176273f3883dc2be2d0c8a33aef56f8993), [`320ee9d4b`](https://github.com/justeattakeaway/pie/commit/320ee9d4b53df60d2e69256c5a64c7abfbfbae16)]:
  - @justeattakeaway/pie-webc-core@0.16.0
  - @justeattakeaway/pie-spinner@0.4.0
  - @justeattakeaway/pie-icons-webc@0.17.0

## 0.25.2

### Patch Changes

- Updated dependencies [[`687bdd904`](https://github.com/justeattakeaway/pie/commit/687bdd90475fef58a492c980a7f7d9261ee94eb9)]:
  - @justeattakeaway/pie-webc-core@0.15.0
  - @justeattakeaway/pie-spinner@0.3.3
  - @justeattakeaway/pie-icons-webc@0.16.2

## 0.25.1

### Patch Changes

- Updated dependencies [[`c4b78bf9a`](https://github.com/justeattakeaway/pie/commit/c4b78bf9a42e165c8feed20197fbe7d5875a9dd4), [`c4b78bf9a`](https://github.com/justeattakeaway/pie/commit/c4b78bf9a42e165c8feed20197fbe7d5875a9dd4)]:
  - @justeattakeaway/pie-webc-core@0.14.0
  - @justeattakeaway/pie-spinner@0.3.2
  - @justeattakeaway/pie-icons-webc@0.16.1

## 0.25.0

### Minor Changes

- [Changed] - README to link directly to documentation site ([#1126](https://github.com/justeattakeaway/pie/pull/1126)) by [@LTurns](https://github.com/LTurns)

### Patch Changes

- [Changed] - `--btn-icon-display`, `--btn-icon-size` and `--btn-icon-size-default` to `--icon-display-override` and `--icon-size-override` variables ([#1127](https://github.com/justeattakeaway/pie/pull/1127)) by [@dandel10n](https://github.com/dandel10n)

- Updated dependencies [[`270b4679f`](https://github.com/justeattakeaway/pie/commit/270b4679f2ec553fad25baf16b775b6740e1150c), [`e27452b22`](https://github.com/justeattakeaway/pie/commit/e27452b228e2a09ded5a2bd88a6d3c567a94f03e)]:
  - @justeattakeaway/pie-icons-webc@0.16.0

## 0.24.3

### Patch Changes

- Updated dependencies [[`39158323c`](https://github.com/justeattakeaway/pie/commit/39158323c83ae7fe087b67781df6575b9c570c8c)]:
  - @justeattakeaway/pie-icons-webc@0.15.0

## 0.24.2

### Patch Changes

- Updated dependencies [[`e0516f18d`](https://github.com/justeattakeaway/pie/commit/e0516f18d6637c12a3efb5d692d3ca54e86f1a29)]:
  - @justeattakeaway/pie-icons-webc@0.14.0

## 0.24.1

### Patch Changes

- Updated dependencies [[`f9382cb6d`](https://github.com/justeattakeaway/pie/commit/f9382cb6d6503ed045d2d44c6624020a3a631d0d)]:
  - @justeattakeaway/pie-icons-webc@0.13.0

## 0.24.0

### Minor Changes

- [Fixed] - The spinner of the disabled primary variant should use the spinner brand variant. ([#1055](https://github.com/justeattakeaway/pie/pull/1055)) by [@raoufswe](https://github.com/raoufswe)

## 0.23.0

### Minor Changes

- [Changed] - the icon size of the xsmall icon-button should be 20px ([#1042](https://github.com/justeattakeaway/pie/pull/1042)) by [@raoufswe](https://github.com/raoufswe)

  [Changed] - rely on the padding prop to apply padding for the card stories

### Patch Changes

- Updated dependencies [[`9a3a1db82`](https://github.com/justeattakeaway/pie/commit/9a3a1db82ffd69e9583721b703cd85ac1d34e1f3), [`9a3a1db82`](https://github.com/justeattakeaway/pie/commit/9a3a1db82ffd69e9583721b703cd85ac1d34e1f3), [`9a3a1db82`](https://github.com/justeattakeaway/pie/commit/9a3a1db82ffd69e9583721b703cd85ac1d34e1f3)]:
  - @justeattakeaway/pie-icons-webc@0.12.0
  - @justeattakeaway/pie-webc-core@0.13.0
  - @justeattakeaway/pie-spinner@0.3.1

## 0.22.0

### Minor Changes

- [Changed] - spinner sizes should be fully spelt out such as large not l ([#1036](https://github.com/justeattakeaway/pie/pull/1036)) by [@siggerzz](https://github.com/siggerzz)

### Patch Changes

- Updated dependencies [[`10cf54269`](https://github.com/justeattakeaway/pie/commit/10cf542691f18bc4a93e84e2045985e14efc6330)]:
  - @justeattakeaway/pie-spinner@0.3.0

## 0.21.3

### Patch Changes

- Updated dependencies [[`afb4b53b9`](https://github.com/justeattakeaway/pie/commit/afb4b53b94c016116155f81054778df3b856b8f4)]:
  - @justeattakeaway/pie-webc-core@0.12.0
  - @justeattakeaway/pie-spinner@0.2.2

## 0.21.3-next.0

### Patch Changes

- Updated dependencies [[`fdd981eb7`](https://github.com/justeattakeaway/pie/commit/fdd981eb739db0ff1eda27f56f3a4eca97f34652)]:
  - @justeattakeaway/pie-webc-core@0.12.0-next.0
  - @justeattakeaway/pie-spinner@0.2.2-next.0

## 0.21.2

### Patch Changes

- [Changed] - Allow more specific overrides in vite config ([#980](https://github.com/justeattakeaway/pie/pull/980)) by [@xander-marjoram](https://github.com/xander-marjoram)

  [Changed] - Component dependencies are the only JET packages that should be marked as external

## 0.21.1

### Patch Changes

- [Changed] - Add missing imports for dependent components ([#949](https://github.com/justeattakeaway/pie/pull/949)) by [@xander-marjoram](https://github.com/xander-marjoram)

  [Changed] - Update component import section of READMEs

- Updated dependencies [[`c75405299`](https://github.com/justeattakeaway/pie/commit/c75405299b867d5a0214584b5172e4598a56ba4d)]:
  - @justeattakeaway/pie-spinner@0.2.1

## 0.21.0

### Minor Changes

- [Added] - `isLoading` prop to `pie-icon-button` ([#953](https://github.com/justeattakeaway/pie/pull/953)) by [@raoufswe](https://github.com/raoufswe)

  [Added] - `visually-hidden` mixin to `pie-css` and use it in components when needed
  [Added] - `button-interactive-states` mixin to use in `pie-icon-button` and `pie-button`

### Patch Changes

- Updated dependencies [[`b7bcd63d1`](https://github.com/justeattakeaway/pie/commit/b7bcd63d1d035f89a8b4db8ea5977b9420d6f9d5), [`72b21e8ad`](https://github.com/justeattakeaway/pie/commit/72b21e8ad03439655653edab01acbb1a78a94ecf)]:
  - @justeattakeaway/pie-spinner@0.2.0

## 0.20.0

### Minor Changes

- [Added] - `inverse` and `ghost-inverse` variants ([#941](https://github.com/justeattakeaway/pie/pull/941)) by [@raoufswe](https://github.com/raoufswe)

  [Fixed] - Icon sizes aren't correct

  [Fixed] - The `outline` variant border is missing

  [Fixed] - The inner ring of focus styles is missing

  [Fixed] - The background of `outline`, `ghost` and `ghost-secondary` variants should be transparent

  [Fixed] - The background of `outline`, `ghost` and `ghost-secondary` variants should be transparent

  [Fixed] - TH disabled state should use the `not-allowed` cursor

## 0.19.0

### Minor Changes

- [Removed] - pie-monorepo specific content from Web Component READMES ([#904](https://github.com/justeattakeaway/pie/pull/904)) by [@LTurns](https://github.com/LTurns)

## 0.18.0

### Minor Changes

- [Added] - @tagname jsdoc comment to top of component class and use new defineCustomElement function to define the components ([#905](https://github.com/justeattakeaway/pie/pull/905)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.17.0

### Minor Changes

- [Fixed] - License removed from packages ([#869](https://github.com/justeattakeaway/pie/pull/869)) by [@kevinrodrigues](https://github.com/kevinrodrigues)

## 0.16.0

### Minor Changes

- [Added] - set sideEffects package.json property to correctly communicate to bundlers such as webpack that js files in the component dist folders contain side effects and should therefore not be treeshaken when the entire library is imported. [Reference](https://cube.dev/blog/how-to-build-tree-shakeable-javascript-libraries) ([#854](https://github.com/justeattakeaway/pie/pull/854)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- [Changed] - Align author field for all packages ([#852](https://github.com/justeattakeaway/pie/pull/852)) by [@xander-marjoram](https://github.com/xander-marjoram)

## 0.15.0

### Minor Changes

- [Changed] - Use pie-css to handle focus styling ([#836](https://github.com/justeattakeaway/pie/pull/836)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.14.1

### Patch Changes

- [Changed] - add missing peer dependencies ([#784](https://github.com/justeattakeaway/pie/pull/784)) by [@siggerzz](https://github.com/siggerzz)

  [Changed] - update packages, including `@babel/core` and `@justeat/pie-design-tokens`

## 0.14.0

### Minor Changes

- [Updated] - Export all of `defs.ts` file from component `index.ts` files ([#722](https://github.com/justeattakeaway/pie/pull/722)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.13.2

### Patch Changes

- [Fixed] - Corrected the following peerDependency: ([#713](https://github.com/justeattakeaway/pie/pull/713)) by [@siggerzz](https://github.com/siggerzz)

  ```js
    "peerDependencies": {
      "@justeat/pie-design-tokens": "5.4.0"
    },
  ```

- [Changed] - use latest pie-design-tokens ([#716](https://github.com/justeattakeaway/pie/pull/716)) by [@xander-marjoram](https://github.com/xander-marjoram)

## 0.13.1

### Patch Changes

- [Changed] - use latest pie-design-tokens ([#694](https://github.com/justeattakeaway/pie/pull/694)) by [@xander-marjoram](https://github.com/xander-marjoram)

## 0.13.0

### Minor Changes

- [Added] - axe builder to be shared as a base instance across broswer accessibility tests ([#669](https://github.com/justeattakeaway/pie/pull/669)) by [@raoufswe](https://github.com/raoufswe)

## 0.12.0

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

## 0.11.0

### Minor Changes

- [Changed] - Add js/ts linting and fix errors ([#653](https://github.com/justeattakeaway/pie/pull/653)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.10.0

### Minor Changes

- [Changed] - expose icon-button size css variables for consumers ([#627](https://github.com/justeattakeaway/pie/pull/627)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 0.9.0

### Minor Changes

- [Changed] - Added slot info the the readme and peerDep added ([#604](https://github.com/justeattakeaway/pie/pull/604)) by [@ashleynolan](https://github.com/ashleynolan)

- [Changed] - Ensure component implements it's props interface ([#611](https://github.com/justeattakeaway/pie/pull/611)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Fixed] - Added IconClose to Visual tests and modal ([#604](https://github.com/justeattakeaway/pie/pull/604)) by [@ashleynolan](https://github.com/ashleynolan)

- [Added] - Slot added to pie-icon-button ([#604](https://github.com/justeattakeaway/pie/pull/604)) by [@ashleynolan](https://github.com/ashleynolan)

## 0.8.0

### Minor Changes

- [Changed] - Set all component props to public ([#597](https://github.com/justeattakeaway/pie/pull/597)) by [@jamieomaguire](https://github.com/jamieomaguire)

### Patch Changes

- Updated dependencies [[`816909e55`](https://github.com/justeattakeaway/pie/commit/816909e55f464fd191fa8a54e3407b8fbd0cdc29), [`816909e55`](https://github.com/justeattakeaway/pie/commit/816909e55f464fd191fa8a54e3407b8fbd0cdc29), [`816909e55`](https://github.com/justeattakeaway/pie/commit/816909e55f464fd191fa8a54e3407b8fbd0cdc29)]:
  - @justeattakeaway/pie-icons-webc@0.2.0

## 0.7.0

### Minor Changes

- [Changed] - ghost-tertiary renamed to ghost-secondary ([#583](https://github.com/justeattakeaway/pie/pull/583)) by [@ashleynolan](https://github.com/ashleynolan)

### Patch Changes

- Updated dependencies [[`4c3f9348a`](https://github.com/justeattakeaway/pie/commit/4c3f9348a2041494f640cfc35e4c321eee6e550b)]:
  - @justeattakeaway/pie-icons-webc@0.1.0

## 0.6.1

### Patch Changes

- [Changed] - Updated defs to use different array type syntax ([#566](https://github.com/justeattakeaway/pie/pull/566)) by [@ashleynolan](https://github.com/ashleynolan)

## 0.6.0

### Minor Changes

- [Added] - `size` prop added to pie-icon-button ([#557](https://github.com/justeattakeaway/pie/pull/557)) by [@ashleynolan](https://github.com/ashleynolan)

## 0.5.0

### Minor Changes

- [Updated] - enum types to string union types to string union types ([#508](https://github.com/justeattakeaway/pie/pull/508)) by [@FayeCarter](https://github.com/FayeCarter)

## 0.4.0

### Minor Changes

- [Changed] - Refactor visual tests to have labels showing props ([#519](https://github.com/justeattakeaway/pie/pull/519)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - component and a11y browser tests ([#499](https://github.com/justeattakeaway/pie/pull/499)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Changed] - moved pie-webc-core dependency to devDependencies in each component ([#499](https://github.com/justeattakeaway/pie/pull/499)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - percy visual tests ([#499](https://github.com/justeattakeaway/pie/pull/499)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] - Additional notes on visual tests and environment variables ([#525](https://github.com/justeattakeaway/pie/pull/525)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Added] Read me percy config examples ([#529](https://github.com/justeattakeaway/pie/pull/529)) by [@kevinrodrigues](https://github.com/kevinrodrigues)

### Patch Changes

- [Changed] - Use `componentSelector` to define the custom element ([#530](https://github.com/justeattakeaway/pie/pull/530)) by [@raoufswe](https://github.com/raoufswe)

## 0.3.0

### Minor Changes

- [Changed] - customElement.define parameter to string ([#507](https://github.com/justeattakeaway/pie/pull/507)) by [@LTurns](https://github.com/LTurns)

## 0.2.0

### Minor Changes

- [Added] - Variant and disabled props and styling ([#491](https://github.com/justeattakeaway/pie/pull/491)) by [@jamieomaguire](https://github.com/jamieomaguire)

- [Changed] - Build script to include generating react wrapper ([#426](https://github.com/justeattakeaway/pie/pull/426)) by [@LTurns](https://github.com/LTurns)

### Patch Changes

- [Added] - Missing `test:ci` scripts to package.json ([#492](https://github.com/justeattakeaway/pie/pull/492)) by [@siggerzz](https://github.com/siggerzz)

- [Fixed] - Resolved TS Build errors ([#482](https://github.com/justeattakeaway/pie/pull/482)) by [@ashleynolan](https://github.com/ashleynolan)

- [Updated] - components to use the shared configurations ([#487](https://github.com/justeattakeaway/pie/pull/487)) by [@fernandofranca](https://github.com/fernandofranca)

- Updated dependencies [[`090354733`](https://github.com/justeattakeaway/pie/commit/090354733f24f0aa52ce287db7f8d13648414150)]:
  - @justeattakeaway/pie-webc-core@0.2.0

## 0.1.0

### Minor Changes

- [Added] - base component shell ([#486](https://github.com/justeattakeaway/pie/pull/486)) by [@jamieomaguire](https://github.com/jamieomaguire)
