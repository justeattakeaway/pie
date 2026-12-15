# @justeattakeaway/pie-code-connect

## 1.2.0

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

## 1.1.1

### Patch Changes

- [Changed] - Published to npm with trusted publishing, so each version on npm shows the commit and workflow run that built it. ([#3373](https://github.com/justeattakeaway/pie/pull/3373)) by [@siggerzz](https://github.com/siggerzz)

## 1.1.0

### Minor Changes

- [Added] - Popover scaffolding ([#3386](https://github.com/justeattakeaway/pie/pull/3386)) by [@jamieomaguire](https://github.com/jamieomaguire)

## 1.0.1

### Patch Changes

- [Added] - Added the `repository` field to `package.json`, so npm links to the source code. ([#3370](https://github.com/justeattakeaway/pie/pull/3370)) by [@siggerzz](https://github.com/siggerzz)
