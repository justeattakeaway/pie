# @justeattakeaway/pie-skeleton

## 0.5.2

### Patch Changes

- Updated dependencies [[`97ecc27`](https://github.com/justeattakeaway/pie/commit/97ecc27a747230d538266dd6434ad784b4c7dc14), [`c852b19`](https://github.com/justeattakeaway/pie/commit/c852b196e3ce21cac1b729ffbc864903661c7030)]:
  - @justeattakeaway/pie-webc-core@22.2.0

## 0.5.1

### Patch Changes

- [Changed] - Published to npm with trusted publishing, so each version on npm shows the commit and workflow run that built it. ([#3373](https://github.com/justeattakeaway/pie/pull/3373)) by [@siggerzz](https://github.com/siggerzz)

- Updated dependencies [[`cf43f53`](https://github.com/justeattakeaway/pie/commit/cf43f5376a3851bd2f76383d6df73ac7ed1c8bbf)]:
  - @justeattakeaway/pie-webc-core@22.1.2

## 0.5.0

### Minor Changes

- [Changed] - Renamed the `variant` prop to `shape` and the `backgroundColor` prop to `variant` ([#3385](https://github.com/justeattakeaway/pie/pull/3385)) by [@fernandofranca](https://github.com/fernandofranca)

## 0.4.0

### Minor Changes

- [Removed] - The `width` prop. Set the width on the host element (a `style` or a class) instead, so it lives on the element that is the flex or grid item and resolves like a plain `<div>` in any parent `display` mode ([#3382](https://github.com/justeattakeaway/pie/pull/3382)) by [@fernandofranca](https://github.com/fernandofranca)

  [Changed] - The host is now a normal block element: it fills its container by default and sizes to its content as a flex or grid item, instead of always filling

  [Fixed] - A `star` row now keeps at least the width its stars occupy, so a smaller host width no longer clips them

## 0.3.3

### Patch Changes

- [Added] - Added the `repository` field to `package.json`, so npm links to the source code. ([#3370](https://github.com/justeattakeaway/pie/pull/3370)) by [@siggerzz](https://github.com/siggerzz)

- Updated dependencies [[`a87d3ed`](https://github.com/justeattakeaway/pie/commit/a87d3ed3127dd7a79389b1edd9fdffc9076f46c2)]:
  - @justeattakeaway/pie-webc-core@22.1.1

## 0.3.2

### Patch Changes

- [Fixed] - Apply the `width` declaratively on the inner element and make the host fill via CSS. This fixes the flash where a skeleton rendered at full width before snapping to its `width` when mounted. ([#3368](https://github.com/justeattakeaway/pie/pull/3368)) by [@fernandofranca](https://github.com/fernandofranca)

  [Changed] - Reflect the `variant` prop to the host so `circle` and `star` can be sized to their shape in CSS

## 0.3.1

### Patch Changes

- [Fixed] - Apply the `width` to the host element, so a percentage width always resolves against the skeleton's container, including flex containers that doesn't stretch its items (e.g. `align-items: flex-start`) ([#3361](https://github.com/justeattakeaway/pie/pull/3361)) by [@fernandofranca](https://github.com/fernandofranca)

## 0.3.0

### Minor Changes

- [Added] - Accessibility behaviour for `pie-skeleton`: every variant is hidden from assistive technology (`aria-hidden="true"`), skeletons are not focusable, pointer events are disabled, and skeletons stay visible in forced colours (high contrast) mode ([#3342](https://github.com/justeattakeaway/pie/pull/3342)) by [@fernandofranca](https://github.com/fernandofranca)

  [Added] - README guidance on accessible loading regions, with an example, and a Storybook story showing the pattern

## 0.2.1

### Patch Changes

- Updated dependencies [[`7dff68c`](https://github.com/justeattakeaway/pie/commit/7dff68ca731b7ad07387aa2da23ac51a8d030fb7)]:
  - @justeattakeaway/pie-webc-core@22.1.0

## 0.2.0

### Minor Changes

- [Added] - Added the shimmer animation to `pie-skeleton` variant and background colour ([#3320](https://github.com/justeattakeaway/pie/pull/3320)) by [@fernandofranca](https://github.com/fernandofranca)

## 0.1.0

### Minor Changes

- [Added] - Implemented the `pie-skeleton` variants (box, circle, pill, text and star), their props, behaviour and styles. ([#3313](https://github.com/justeattakeaway/pie/pull/3313)) by [@fernandofranca](https://github.com/fernandofranca)

## 0.0.1

### Patch Changes

- [Added] - Skeleton component scaffold ([#3299](https://github.com/justeattakeaway/pie/pull/3299)) by [@fernandofranca](https://github.com/fernandofranca)
