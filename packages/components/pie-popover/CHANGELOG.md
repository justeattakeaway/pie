# @justeattakeaway/pie-popover

## 0.3.0

### Minor Changes

- [Added] - Added popover placement and surface sizing options, including scrolling for constrained content. ([#3406](https://github.com/justeattakeaway/pie/pull/3406)) by [@jamieomaguire](https://github.com/jamieomaguire)

  [Changed] - Split popover surface padding into block and inline CSS variables.

## 0.2.0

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

## 0.1.1

### Patch Changes

- [Changed] - Published to npm with trusted publishing, so each version on npm shows the commit and workflow run that built it. ([#3373](https://github.com/justeattakeaway/pie/pull/3373)) by [@siggerzz](https://github.com/siggerzz)

- Updated dependencies [[`cf43f53`](https://github.com/justeattakeaway/pie/commit/cf43f5376a3851bd2f76383d6df73ac7ed1c8bbf)]:
  - @justeattakeaway/pie-webc-core@22.1.2

## 0.1.0

### Minor Changes

- [Added] - Popover scaffolding ([#3386](https://github.com/justeattakeaway/pie/pull/3386)) by [@jamieomaguire](https://github.com/jamieomaguire)
