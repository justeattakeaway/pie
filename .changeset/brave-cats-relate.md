---
"@justeattakeaway/pie-popover": minor
"@justeattakeaway/pie-webc": minor
"@justeattakeaway/pie-button": minor
"@justeattakeaway/pie-icon-button": minor
"@justeattakeaway/pie-webc-core": minor
"@justeattakeaway/pie-code-connect": minor
"@justeattakeaway/pie-storybook": minor
---

[Added] - Added a controlled popover with PIE trigger support, accessible dismissal behaviour and a token-based surface.
[Added] - Added `aria.controls` support to `pie-button`.
[Added] - Added `aria.controlsElement` to PIE button and icon button for cross-shadow ARIA relationships.
[Added] - Added a shared `syncAriaControls` utility for interactive elements.
[Fixed] - PIE button and icon-button hosts now forward programmatic focus to their internal interactive elements when shadow-root focus delegation is unavailable.
[Fixed] - Connected PIE popover triggers to their controlled surface without invalid cross-shadow ID references.
[Fixed] - Prevented closed or unrelated popovers from moving focus when Escape is pressed.
[Fixed] - Isolated popover interactions and protected shared trigger ownership.
[Changed] - Improved popover trigger lookup on pages with many elements.
