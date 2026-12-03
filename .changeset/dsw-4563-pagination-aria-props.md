---
"@justeattakeaway/pie-pagination": minor
---

[Added] - `aria.previousPage`, `aria.nextPage` and `aria.page` props so the pagination control labels can be localised
[Changed] - The previous, next and page-number controls no longer use hardcoded English aria labels; provide the labels via the `aria` props
[Changed] - `aria`, `aria.previousPage` and `aria.nextPage` are now required props, as the icon buttons have no visible text
[Changed] - Removed the hardcoded "Pagination" default for `aria.label`; the `<nav>` landmark has no accessible name unless provided
