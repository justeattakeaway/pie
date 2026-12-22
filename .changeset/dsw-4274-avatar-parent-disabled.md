---
"@justeattakeaway/pie-avatar": minor
---

[Added] - Consume the shared `parentDisabledContext` so an avatar slotted into a disabled container (such as a `pie-radio-group` or `pie-checkbox-group` inside a `pie-list`) is treated as disabled without the consumer setting `disabled` on it. Applies to the styling and to the interactive behaviour, so a disabled avatar is not clickable and does not navigate.
