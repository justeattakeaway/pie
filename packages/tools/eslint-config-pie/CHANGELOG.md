# Changelog

## 0.5.4

### Patch Changes

- [Changed] - Published to npm with trusted publishing, so each version on npm shows the commit and workflow run that built it. ([#3373](https://github.com/justeattakeaway/pie/pull/3373)) by [@siggerzz](https://github.com/siggerzz)

## 0.5.3

### Patch Changes

- [Updated] - Internal dependencies ([#2913](https://github.com/justeattakeaway/pie/pull/2913)) by [@siggerzz](https://github.com/siggerzz)

## 0.5.2

### Patch Changes

- [Changed] - Updated README and homepage link ([#2292](https://github.com/justeattakeaway/pie/pull/2292)) by [@ashleynolan](https://github.com/ashleynolan)

## 0.5.1

### Patch Changes

- [Added] - repository and homepage references to packages ([#2246](https://github.com/justeattakeaway/pie/pull/2246)) by [@ashleynolan](https://github.com/ashleynolan)

## 0.5.0

### Minor Changes

- [Added] - `@typescript-eslint/consistent-type-imports` rule ([#1622](https://github.com/justeattakeaway/pie/pull/1622)) by [@xander-marjoram](https://github.com/xander-marjoram)

## 0.4.0

### Minor Changes

- [Added] - New eslint rules for Vitest ([#1215](https://github.com/justeattakeaway/pie/pull/1215)) by [@siggerzz](https://github.com/siggerzz)

## 0.3.1

### Patch Changes

- [Fixed] - updated snapshots after ESLint upgrade to 8.37.0 ([#1157](https://github.com/justeattakeaway/pie/pull/1157)) by [@fernandofranca](https://github.com/fernandofranca)

  [Changed] - replaced Jest with Vitest
  [Changed] - updated test snapshots to mirror `@typescript-eslint` rules
  [Fixed] - added missing `test:ci` script

## 0.3.0

### Minor Changes

- [Fixed] - License removed from packages ([#869](https://github.com/justeattakeaway/pie/pull/869)) by [@kevinrodrigues](https://github.com/kevinrodrigues)

## 0.2.2

### Patch Changes

- [Changed] - Align naming of LICENSE files ([#848](https://github.com/justeattakeaway/pie/pull/848)) by [@xander-marjoram](https://github.com/xander-marjoram)

- [Changed] - Align author field for all packages ([#852](https://github.com/justeattakeaway/pie/pull/852)) by [@xander-marjoram](https://github.com/xander-marjoram)

## 0.2.1

### Patch Changes

- [Removed] - CODE_OF_CONDUCT.md files in favour of the one at the monorepo root ([#841](https://github.com/justeattakeaway/pie/pull/841)) by [@xander-marjoram](https://github.com/xander-marjoram)

## 0.2.0

### Minor Changes

- [Fixed] - Package name changed to be correct extension format ([#460](https://github.com/justeattakeaway/pie/pull/460)) by [@ashleynolan](https://github.com/ashleynolan)
- [Fixed] Linting errors in pie-icons-vue. ([#413](https://github.com/justeattakeaway/pie/pull/413)) by [@xander-marjoram](https://github.com/xander-marjoram)

  [Changed] Allow pie-eslint-config to use itself as linting config.
  [Added] Typescript linting to pie-monorepo.

## 0.1.2

### Patch Changes

- Add missing Volta settings to package.json ([#322](https://github.com/justeattakeaway/pie/pull/322)) by [@fernandofranca](https://github.com/fernandofranca)

## 0.1.1

### Patch Changes

- [Added] - Setup `pie-eslint-config` package ([#262](https://github.com/justeattakeaway/pie/pull/262)) by [@fernandofranca](https://github.com/fernandofranca)

  [Added] - `pie-eslint-config` base and strict rules
  [Added] - `pie-eslint-config` tests
  [Changed] - Set the PIE monorepo to use the new `pie-eslint-config` strict rules
  [Removed] - Removed `eslint-config-fozzie` dependency

The format is based on [Keep a Changelog](http://keepachangelog.com/en/1.0.0/)
and this project adheres to [Semantic Versioning](http://semver.org/spec/v2.0.0.html).

## v0.1.0

_February 7, 2023_

### Added

- Initial version
