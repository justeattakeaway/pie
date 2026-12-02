---
"@justeattakeaway/pie-skeleton": patch
---

[Fixed] - Apply the `width` declaratively on the inner element and make the host fill via CSS. This fixes the flash where a skeleton rendered at full width before snapping to its `width` when mounted.
[Changed] - Reflect the `variant` prop to the host so `circle` and `star` can be sized to their shape in CSS
