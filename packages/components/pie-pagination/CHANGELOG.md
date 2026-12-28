# @justeattakeaway/pie-pagination

## 0.3.4

### Patch Changes

- Updated dependencies [[`0410423`](https://github.com/justeattakeaway/pie/commit/0410423d2548474fa6551549d6a6df8caf30d359)]:
  - @justeattakeaway/pie-icons-webc@1.33.0
  - @justeattakeaway/pie-icon-button@2.9.1

## 0.3.3

### Patch Changes

- Updated dependencies [[`97ecc27`](https://github.com/justeattakeaway/pie/commit/97ecc27a747230d538266dd6434ad784b4c7dc14), [`c852b19`](https://github.com/justeattakeaway/pie/commit/c852b196e3ce21cac1b729ffbc864903661c7030)]:
  - @justeattakeaway/pie-button@1.17.0
  - @justeattakeaway/pie-icon-button@2.9.0
  - @justeattakeaway/pie-webc-core@22.2.0
  - @justeattakeaway/pie-icons-webc@1.32.3

## 0.3.2

### Patch Changes

- [Changed] - Published to npm with trusted publishing, so each version on npm shows the commit and workflow run that built it. ([#3373](https://github.com/justeattakeaway/pie/pull/3373)) by [@siggerzz](https://github.com/siggerzz)

- Updated dependencies [[`cf43f53`](https://github.com/justeattakeaway/pie/commit/cf43f5376a3851bd2f76383d6df73ac7ed1c8bbf)]:
  - @justeattakeaway/pie-button@1.16.4
  - @justeattakeaway/pie-icon-button@2.8.7
  - @justeattakeaway/pie-webc-core@22.1.2
  - @justeattakeaway/pie-icons-webc@1.32.2

## 0.3.1

### Patch Changes

- Updated dependencies [[`31ebe71`](https://github.com/justeattakeaway/pie/commit/31ebe715f3e5971b13cbf7cffb7aa7c2d42364c1)]:
  - @justeattakeaway/pie-button@1.16.3

## 0.3.0

### Minor Changes

- [Added] - `aria.previousPage`, `aria.nextPage` and `aria.page` props so the pagination control labels can be localised ([#3367](https://github.com/justeattakeaway/pie/pull/3367)) by [@nindyahapsari](https://github.com/nindyahapsari)

  [Changed] - The previous, next and page-number controls no longer use hardcoded English aria labels; provide the labels via the `aria` props
  [Changed] - `aria`, `aria.previousPage` and `aria.nextPage` are now required props, as the icon buttons have no visible text
  [Changed] - Removed the hardcoded "Pagination" default for `aria.label`; the `<nav>` landmark has no accessible name unless provided

### Patch Changes

- Updated dependencies [[`a87d3ed`](https://github.com/justeattakeaway/pie/commit/a87d3ed3127dd7a79389b1edd9fdffc9076f46c2), [`a87d3ed`](https://github.com/justeattakeaway/pie/commit/a87d3ed3127dd7a79389b1edd9fdffc9076f46c2)]:
  - @justeattakeaway/pie-webc-core@22.1.1
  - @justeattakeaway/pie-icons-webc@1.32.1
  - @justeattakeaway/pie-button@1.16.2
  - @justeattakeaway/pie-icon-button@2.8.6

## 0.2.1

### Patch Changes

- Updated dependencies [[`400f709`](https://github.com/justeattakeaway/pie/commit/400f7098cadc6632c0584ede5bfd0d27e025a854)]:
  - @justeattakeaway/pie-icons-webc@1.32.0
  - @justeattakeaway/pie-icon-button@2.8.5

## 0.2.0

### Minor Changes

- [Added] - Automatic ellipsis for large page ranges: pages outside the current page's window are collapsed behind a non-interactive `…` separator, with the first and last page always visible. Ellipsis items are skipped by keyboard focus and hidden from screen readers (`aria-hidden="true"`). ([#3281](https://github.com/justeattakeaway/pie/pull/3281)) by [@nindyahapsari](https://github.com/nindyahapsari)

  [Fixed] - `currentPage` and `totalPages` are now coerced and clamped: non-finite or non-numeric values render an empty, fully-disabled pagination instead of allowing navigation to an indefinite number of pages, and an out-of-range `currentPage` is clamped to the valid range.
  [Fixed] - Ellipsis separator now uses the disabled content colour when the pagination is disabled.
  [Changed] - Page number controls grow to fit multi-digit page numbers instead of clipping.

## 0.1.3

### Patch Changes

- Updated dependencies [[`7dff68c`](https://github.com/justeattakeaway/pie/commit/7dff68ca731b7ad07387aa2da23ac51a8d030fb7)]:
  - @justeattakeaway/pie-webc-core@22.1.0
  - @justeattakeaway/pie-button@1.16.1
  - @justeattakeaway/pie-icon-button@2.8.4
  - @justeattakeaway/pie-icons-webc@1.31.1

## 0.1.2

### Patch Changes

- Updated dependencies [[`5a5d2e5`](https://github.com/justeattakeaway/pie/commit/5a5d2e50b6d04dc7b02e71b89187fc2b48b5150c), [`18d05e6`](https://github.com/justeattakeaway/pie/commit/18d05e6f87f8cde6ef8522266b5d1f98c38961f2)]:
  - @justeattakeaway/pie-button@1.16.0
  - @justeattakeaway/pie-icons-webc@1.31.0
  - @justeattakeaway/pie-icon-button@2.8.3

## 0.1.1

### Patch Changes

- Updated dependencies [[`2d33784`](https://github.com/justeattakeaway/pie/commit/2d33784c0fcd25b3cb1f6b6e381201e848376213)]:
  - @justeattakeaway/pie-icons-webc@1.30.0
  - @justeattakeaway/pie-icon-button@2.8.2

## 0.1.0

### Minor Changes

- [Added] - `pie-pagination-prev` and `pie-pagination-next` events, dispatched when the previous/next controls are clicked. Both events contain `{ currentPage }` and fire in addition to the existing `pie-pagination-page-change` event. On the React wrapper they are exposed as `onPiePaginationPrev` and `onPiePaginationNext`. ([#3238](https://github.com/justeattakeaway/pie/pull/3238)) by [@nindyahapsari](https://github.com/nindyahapsari)

- [Added] - Created pie-pagination component with page numbers and previous/next controls. ([#3238](https://github.com/justeattakeaway/pie/pull/3238)) by [@nindyahapsari](https://github.com/nindyahapsari)
