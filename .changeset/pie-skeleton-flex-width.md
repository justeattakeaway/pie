---
"@justeattakeaway/pie-skeleton": patch
---

[Fixed] - Apply the `width` to the host element, so a percentage width always resolves against the skeleton's container, including flex containers that doesn't stretch its items (e.g. `align-items: flex-start`)
