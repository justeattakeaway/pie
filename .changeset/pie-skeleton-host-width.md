---
"@justeattakeaway/pie-skeleton": minor
---

[Removed] - The `width` prop. Set the width on the host element (a `style` or a class) instead, so it lives on the element that is the flex or grid item and resolves like a plain `<div>` in any parent `display` mode

[Changed] - The host is now a normal block element: it fills its container by default and sizes to its content as a flex or grid item, instead of always filling

[Fixed] - A `star` row now keeps at least the width its stars occupy, so a smaller host width no longer clips them
