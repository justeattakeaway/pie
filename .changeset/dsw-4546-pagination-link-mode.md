---
"@justeattakeaway/pie-pagination": minor
---

[Added] - New `hrefTemplate` prop to render the pagination controls as links (`<a>`) instead of buttons. Supports a `{page}` placeholder, e.g. `"/results?page={page}"`
[Added] - Pagination events are now cancelable in both modes, so consumers can call `preventDefault()` to stop the browser navigation when using link mode
