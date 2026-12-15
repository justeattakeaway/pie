---
"@justeattakeaway/pie-webc-core": minor
---

[Added] - Optional `cancelable` support and event return value in `dispatchCustomEvent`. Existing callers are unaffected: `cancelable` defaults to `false` and the returned event can be ignored.
