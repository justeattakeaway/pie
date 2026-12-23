# @justeattakeaway/pie-avatar

## 0.14.0

### Minor Changes

- [Added] - Consume the shared `parentDisabledContext` so an avatar slotted into a disabled container (such as a `pie-radio-group` or `pie-checkbox-group` inside a `pie-list`) is treated as disabled without the consumer setting `disabled` on it. Applies to the styling and to the interactive behaviour, so a disabled avatar is not clickable and does not navigate. ([#3418](https://github.com/justeattakeaway/pie/pull/3418)) by [@KatarinaNeskovic](https://github.com/KatarinaNeskovic)

- [Fixed] - Render each avatar initial in its own box so joining scripts (such as Arabic) do not shape adjacent initials into a single connected glyph. ([#3424](https://github.com/justeattakeaway/pie/pull/3424)) by [@KatarinaNeskovic](https://github.com/KatarinaNeskovic)

  [Fixed] - Resolve the initials' text direction from the name's script so Arabic and Latin initials read in the correct order in both LTR and RTL contexts.

### Patch Changes

- Updated dependencies [[`0410423`](https://github.com/justeattakeaway/pie/commit/0410423d2548474fa6551549d6a6df8caf30d359)]:
  - @justeattakeaway/pie-icons-webc@1.33.0

## 0.13.0

### Minor Changes

- [Added] - `disabled` prop. ([#3407](https://github.com/justeattakeaway/pie/pull/3407)) by [@KatarinaNeskovic](https://github.com/KatarinaNeskovic)

## 0.12.0

### Minor Changes

- [Added] - `isUnauthenticated` prop. ([#3404](https://github.com/justeattakeaway/pie/pull/3404)) by [@KatarinaNeskovic](https://github.com/KatarinaNeskovic)

## 0.11.0

### Minor Changes

- [Added] - Made the `link` variant interactive. ([#3383](https://github.com/justeattakeaway/pie/pull/3383)) by [@KatarinaNeskovic](https://github.com/KatarinaNeskovic)

  [Changed] - The default `size` is now `small` instead of `xsmall`.

- [Added] - `hasOutline` prop and exposed `--avatar-object-fit` CSS variable. ([#3399](https://github.com/justeattakeaway/pie/pull/3399)) by [@KatarinaNeskovic](https://github.com/KatarinaNeskovic)

- [Added] - New `variant` and `isSubtle` props on `pie-avatar`. ([#3395](https://github.com/justeattakeaway/pie/pull/3395)) by [@KatarinaNeskovic](https://github.com/KatarinaNeskovic)

### Patch Changes

- Updated dependencies [[`97ecc27`](https://github.com/justeattakeaway/pie/commit/97ecc27a747230d538266dd6434ad784b4c7dc14), [`c852b19`](https://github.com/justeattakeaway/pie/commit/c852b196e3ce21cac1b729ffbc864903661c7030)]:
  - @justeattakeaway/pie-webc-core@22.2.0
  - @justeattakeaway/pie-icons-webc@1.32.3

## 0.10.1

### Patch Changes

- [Changed] - Published to npm with trusted publishing, so each version on npm shows the commit and workflow run that built it. ([#3373](https://github.com/justeattakeaway/pie/pull/3373)) by [@siggerzz](https://github.com/siggerzz)

- Updated dependencies [[`cf43f53`](https://github.com/justeattakeaway/pie/commit/cf43f5376a3851bd2f76383d6df73ac7ed1c8bbf)]:
  - @justeattakeaway/pie-webc-core@22.1.2
  - @justeattakeaway/pie-icons-webc@1.32.2

## 0.10.0

### Minor Changes

- [Added] - New `size` prop on `pie-avatar`. ([#3372](https://github.com/justeattakeaway/pie/pull/3372)) by [@KatarinaNeskovic](https://github.com/KatarinaNeskovic)

## 0.9.1

### Patch Changes

- [Added] - Added the `repository` field to `package.json`, so npm links to the source code. ([#3370](https://github.com/justeattakeaway/pie/pull/3370)) by [@siggerzz](https://github.com/siggerzz)

- Updated dependencies [[`a87d3ed`](https://github.com/justeattakeaway/pie/commit/a87d3ed3127dd7a79389b1edd9fdffc9076f46c2), [`a87d3ed`](https://github.com/justeattakeaway/pie/commit/a87d3ed3127dd7a79389b1edd9fdffc9076f46c2)]:
  - @justeattakeaway/pie-webc-core@22.1.1
  - @justeattakeaway/pie-icons-webc@1.32.1

## 0.9.0

### Minor Changes

- [Added] - `isIcon` prop ([#3364](https://github.com/justeattakeaway/pie/pull/3364)) by [@KatarinaNeskovic](https://github.com/KatarinaNeskovic)

## 0.8.0

### Minor Changes

- [Added] - `aria` prop to `pie-avatar` ([#3354](https://github.com/justeattakeaway/pie/pull/3354)) by [@KatarinaNeskovic](https://github.com/KatarinaNeskovic)

### Patch Changes

- Updated dependencies [[`400f709`](https://github.com/justeattakeaway/pie/commit/400f7098cadc6632c0584ede5bfd0d27e025a854)]:
  - @justeattakeaway/pie-icons-webc@1.32.0

## 0.7.0

### Minor Changes

- [Added] - Made the `button` variant interactive, with hover, active and focus-visible states, focus delegation and a tint over image avatars ([#3343](https://github.com/justeattakeaway/pie/pull/3343)) by [@KatarinaNeskovic](https://github.com/KatarinaNeskovic)

## 0.6.2

### Patch Changes

- Updated dependencies [[`7dff68c`](https://github.com/justeattakeaway/pie/commit/7dff68ca731b7ad07387aa2da23ac51a8d030fb7)]:
  - @justeattakeaway/pie-webc-core@22.1.0
  - @justeattakeaway/pie-icons-webc@1.31.1

## 0.6.1

### Patch Changes

- Updated dependencies [[`18d05e6`](https://github.com/justeattakeaway/pie/commit/18d05e6f87f8cde6ef8522266b5d1f98c38961f2)]:
  - @justeattakeaway/pie-icons-webc@1.31.0

## 0.6.0

### Minor Changes

- [Added] - image error fallback ([#3308](https://github.com/justeattakeaway/pie/pull/3308)) by [@KatarinaNeskovic](https://github.com/KatarinaNeskovic)

## 0.5.0

### Minor Changes

- [Changed] - initials rendering logic ([#3295](https://github.com/justeattakeaway/pie/pull/3295)) by [@KatarinaNeskovic](https://github.com/KatarinaNeskovic)

## 0.4.55

### Patch Changes

- Updated dependencies [[`2d33784`](https://github.com/justeattakeaway/pie/commit/2d33784c0fcd25b3cb1f6b6e381201e848376213)]:
  - @justeattakeaway/pie-icons-webc@1.30.0

## 0.4.54

### Patch Changes

- Updated dependencies [[`ed9fd36`](https://github.com/justeattakeaway/pie/commit/ed9fd3620fd4d43c672f8f8202bf3835683fb88e)]:
  - @justeattakeaway/pie-webc-core@22.0.1
  - @justeattakeaway/pie-icons-webc@1.29.5

## 0.4.53

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@22.0.0
  - @justeattakeaway/pie-icons-webc@1.29.4

## 0.4.52

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@21.0.0
  - @justeattakeaway/pie-icons-webc@1.29.3

## 0.4.51

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@20.0.0
  - @justeattakeaway/pie-icons-webc@1.29.2

## 0.4.50

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@19.0.0
  - @justeattakeaway/pie-icons-webc@1.29.1

## 0.4.49

### Patch Changes

- Updated dependencies [[`69ed425`](https://github.com/justeattakeaway/pie/commit/69ed4254b81db47e7dec69e6312b46af93e2325a)]:
  - @justeattakeaway/pie-icons-webc@1.29.0

## 0.4.48

### Patch Changes

- Updated dependencies [[`dbe46d3`](https://github.com/justeattakeaway/pie/commit/dbe46d396da315065477f4418cf07b9136c6b4d6)]:
  - @justeattakeaway/pie-webc-core@18.1.0
  - @justeattakeaway/pie-icons-webc@1.28.1

## 0.4.47

### Patch Changes

- Updated dependencies [[`2112542`](https://github.com/justeattakeaway/pie/commit/211254298feb069d4b59c34c04b7e9535e3c421f)]:
  - @justeattakeaway/pie-icons-webc@1.28.0
  - @justeattakeaway/pie-webc-core@18.0.0

## 0.4.46

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@17.0.0
  - @justeattakeaway/pie-icons-webc@1.27.3

## 0.4.45

### Patch Changes

- Updated dependencies [[`e9ef549`](https://github.com/justeattakeaway/pie/commit/e9ef54989cea1df4f77b9bb2923390318d00fa5e)]:
  - @justeattakeaway/pie-webc-core@16.1.1
  - @justeattakeaway/pie-icons-webc@1.27.2

## 0.4.44

### Patch Changes

- Updated dependencies [[`d7e5d5d`](https://github.com/justeattakeaway/pie/commit/d7e5d5d211be24a29cff33b077509d5cf4b6289b), [`d7e5d5d`](https://github.com/justeattakeaway/pie/commit/d7e5d5d211be24a29cff33b077509d5cf4b6289b)]:
  - @justeattakeaway/pie-webc-core@16.1.0
  - @justeattakeaway/pie-icons-webc@1.27.1

## 0.4.43

### Patch Changes

- Updated dependencies [[`abe8453`](https://github.com/justeattakeaway/pie/commit/abe8453d6973f69e96e6ed6914dad38be31364cd)]:
  - @justeattakeaway/pie-icons-webc@1.27.0

## 0.4.42

### Patch Changes

- Updated dependencies [[`263d435`](https://github.com/justeattakeaway/pie/commit/263d43519df6caa234ac8e6648d228bead1f29c6)]:
  - @justeattakeaway/pie-icons-webc@1.26.0

## 0.4.41

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@16.0.0
  - @justeattakeaway/pie-icons-webc@1.25.4

## 0.4.40

### Patch Changes

- Updated dependencies [[`1926dd6`](https://github.com/justeattakeaway/pie/commit/1926dd6a8e486dd8af9a532b8addb67a5c1cdc8b)]:
  - @justeattakeaway/pie-webc-core@15.1.0
  - @justeattakeaway/pie-icons-webc@1.25.3

## 0.4.39

### Patch Changes

- Updated dependencies [[`a320798`](https://github.com/justeattakeaway/pie/commit/a320798003252582e5c8360e8510a43cf74e3d36)]:
  - @justeattakeaway/pie-webc-core@15.0.1
  - @justeattakeaway/pie-icons-webc@1.25.2

## 0.4.38

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@15.0.0
  - @justeattakeaway/pie-icons-webc@1.25.1

## 0.4.37

### Patch Changes

- Updated dependencies [[`2dea535`](https://github.com/justeattakeaway/pie/commit/2dea535e7d9877684d01872684ad54238fb00914)]:
  - @justeattakeaway/pie-icons-webc@1.25.0

## 0.4.36

### Patch Changes

- Updated dependencies [[`de178ad`](https://github.com/justeattakeaway/pie/commit/de178ad7140252380280fd2c01ab2e16eb15175b)]:
  - @justeattakeaway/pie-icons-webc@1.24.3

## 0.4.35

### Patch Changes

- [Changed] - script invocation patterns, replacing npx with yarn ([#2891](https://github.com/justeattakeaway/pie/pull/2891)) by [@fernandofranca](https://github.com/fernandofranca)

- Updated dependencies [[`383b940`](https://github.com/justeattakeaway/pie/commit/383b9408d880e6fcd3576a80a9fd2c42cd75bb9d)]:
  - @justeattakeaway/pie-webc-core@14.0.2
  - @justeattakeaway/pie-icons-webc@1.24.2

## 0.4.34

### Patch Changes

- Updated dependencies [[`fc9adc8`](https://github.com/justeattakeaway/pie/commit/fc9adc8e1fe3b00e2f03c0f24d802ca34d8a8ea9)]:
  - @justeattakeaway/pie-icons-webc@1.24.1

## 0.4.33

### Patch Changes

- Updated dependencies [[`c272cb5`](https://github.com/justeattakeaway/pie/commit/c272cb59073e8864ed538228d35b7ade776732d2)]:
  - @justeattakeaway/pie-icons-webc@1.24.0

## 0.4.32

### Patch Changes

- [Updated] - `@custom-elements-manifest/analyzer` to version that fixes issue with new version of TS - https://github.com/open-wc/custom-elements-manifest/blob/master/packages/analyzer/CHANGELOG.md#release-094 ([#2850](https://github.com/justeattakeaway/pie/pull/2850)) by [@siggerzz](https://github.com/siggerzz)

## 0.4.31

### Patch Changes

- Updated dependencies [[`3f64f23`](https://github.com/justeattakeaway/pie/commit/3f64f23a59c0e3055bc56c9c9cd72f25b8129d18)]:
  - @justeattakeaway/pie-icons-webc@1.23.0

## 0.4.30

### Patch Changes

- [Updated] - custom-elements-manifest.config to use shared config from @justeattakeaway/pie-components-config ([#2826](https://github.com/justeattakeaway/pie/pull/2826)) by [@siggerzz](https://github.com/siggerzz)

## 0.4.29

### Patch Changes

- Updated dependencies [[`71f09eb`](https://github.com/justeattakeaway/pie/commit/71f09ebaa83ad17c2a23e93b131965f473a916c0)]:
  - @justeattakeaway/pie-icons-webc@1.22.0

## 0.4.28

### Patch Changes

- Updated dependencies [[`bd921bf`](https://github.com/justeattakeaway/pie/commit/bd921bf4d45e820c83b2085ced2541245c891bec)]:
  - @justeattakeaway/pie-icons-webc@1.21.5

## 0.4.27

### Patch Changes

- Updated dependencies [[`38e002f`](https://github.com/justeattakeaway/pie/commit/38e002fbf1be6f64c0937c93645adaf112bfeb77)]:
  - @justeattakeaway/pie-webc-core@14.0.1
  - @justeattakeaway/pie-icons-webc@1.21.4

## 0.4.26

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-icons-webc@1.21.3
  - @justeattakeaway/pie-webc-core@14.0.0

## 0.4.25

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-icons-webc@1.21.2
  - @justeattakeaway/pie-webc-core@13.0.0

## 0.4.24

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@12.0.0
  - @justeattakeaway/pie-icons-webc@1.21.1

## 0.4.23

### Patch Changes

- Updated dependencies [[`8547a78`](https://github.com/justeattakeaway/pie/commit/8547a789ffddbc950b98d24c1a683feee3a407d8)]:
  - @justeattakeaway/pie-icons-webc@1.21.0
  - @justeattakeaway/pie-webc-core@11.0.2

## 0.4.22

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@11.0.1
  - @justeattakeaway/pie-icons-webc@1.20.8

## 0.4.21

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@11.0.0
  - @justeattakeaway/pie-icons-webc@1.20.7

## 0.4.20

### Patch Changes

- [Fixed] - ensure components set a font-family ([#2713](https://github.com/justeattakeaway/pie/pull/2713)) by [@raoufswe](https://github.com/raoufswe)

## 0.4.19

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@10.0.0
  - @justeattakeaway/pie-icons-webc@1.20.6

## 0.4.18

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@9.0.0
  - @justeattakeaway/pie-icons-webc@1.20.5

## 0.4.17

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@8.0.1
  - @justeattakeaway/pie-icons-webc@1.20.4

## 0.4.16

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@8.0.0
  - @justeattakeaway/pie-icons-webc@1.20.3

## 0.4.15

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@7.0.0
  - @justeattakeaway/pie-icons-webc@1.20.2

## 0.4.14

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@6.0.2
  - @justeattakeaway/pie-icons-webc@1.20.1

## 0.4.13

### Patch Changes

- Updated dependencies [[`7bf9b2d`](https://github.com/justeattakeaway/pie/commit/7bf9b2dccde2f57e3e67ee3ee948905dae6deba4)]:
  - @justeattakeaway/pie-icons-webc@1.20.0

## 0.4.12

### Patch Changes

- Updated dependencies [[`b9bd6c8`](https://github.com/justeattakeaway/pie/commit/b9bd6c8bacdcb8e8e8fac69872bdf2a51ba8f5a6)]:
  - @justeattakeaway/pie-icons-webc@1.19.0

## 0.4.11

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@6.0.1
  - @justeattakeaway/pie-icons-webc@1.18.2

## 0.4.10

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@6.0.0
  - @justeattakeaway/pie-icons-webc@1.18.1

## 0.4.9

### Patch Changes

- Updated dependencies [[`1b3835c`](https://github.com/justeattakeaway/pie/commit/1b3835c25c019165b0e536897fa3ff4886aa5ebf), [`b95891b`](https://github.com/justeattakeaway/pie/commit/b95891b441a5136caab5a40788e0ca9e1f8ca950)]:
  - @justeattakeaway/pie-icons-webc@1.18.0

## 0.4.8

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@5.0.0
  - @justeattakeaway/pie-icons-webc@1.17.1

## 0.4.7

### Patch Changes

- Updated dependencies [[`e849f4a`](https://github.com/justeattakeaway/pie/commit/e849f4ac77ec44f3ee94bcbad2ce5fcd40fd6e23)]:
  - @justeattakeaway/pie-icons-webc@1.17.0

## 0.4.6

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@4.0.0
  - @justeattakeaway/pie-icons-webc@1.16.2

## 0.4.5

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@3.0.2
  - @justeattakeaway/pie-icons-webc@1.16.1

## 0.4.4

### Patch Changes

- Updated dependencies [[`6bda90d`](https://github.com/justeattakeaway/pie/commit/6bda90d2ca60d1b6d74fd93b46a9dc1cfda2bda9)]:
  - @justeattakeaway/pie-icons-webc@1.16.0

## 0.4.3

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@3.0.1
  - @justeattakeaway/pie-icons-webc@1.15.2

## 0.4.2

### Patch Changes

- Updated dependencies []:
  - @justeattakeaway/pie-webc-core@3.0.0
  - @justeattakeaway/pie-icons-webc@1.15.1

## 0.4.1

### Patch Changes

- Updated dependencies [[`6d7157b`](https://github.com/justeattakeaway/pie/commit/6d7157b6a2fb54f8136427c76220e5beaeee8575), [`e68681a`](https://github.com/justeattakeaway/pie/commit/e68681ac1b3242e88240a65446164522d048c26e), [`d060486`](https://github.com/justeattakeaway/pie/commit/d060486296ffcb85a69717785c1605f0062b4d66)]:
  - @justeattakeaway/pie-webc-core@2.0.0
  - @justeattakeaway/pie-icons-webc@1.15.0

## 0.4.0

### Minor Changes

- [Added] - static image variant for the avatar component ([#2535](https://github.com/justeattakeaway/pie/pull/2535)) by [@KatarinaNeskovic](https://github.com/KatarinaNeskovic)

## 0.3.0

### Minor Changes

- [Updated] - rendering of user icon when label is not provided ([#2529](https://github.com/justeattakeaway/pie/pull/2529)) by [@KatarinaNeskovic](https://github.com/KatarinaNeskovic)

## 0.2.0

### Minor Changes

- [Added] - Avatar Initials Static type for the pie-avatar component ([#2465](https://github.com/justeattakeaway/pie/pull/2465)) by [@KatarinaNeskovic](https://github.com/KatarinaNeskovic)

## 0.1.1

### Patch Changes

- Updated dependencies [[`afd39cf`](https://github.com/justeattakeaway/pie/commit/afd39cfd880f10fad92c2e2d8023dace26110229), [`afd39cf`](https://github.com/justeattakeaway/pie/commit/afd39cfd880f10fad92c2e2d8023dace26110229)]:
  - @justeattakeaway/pie-webc-core@1.1.0

## 0.1.0

### Minor Changes

- creating the pie-avatar web component ([#2449](https://github.com/justeattakeaway/pie/pull/2449)) by [@KatarinaNeskovic](https://github.com/KatarinaNeskovic)
