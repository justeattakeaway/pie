# @justeattakeaway/pie-css
[Source Code](https://github.com/justeattakeaway/pie/tree/main/packages/tools/pie-css) | [NPM](https://www.npmjs.com/package/@justeattakeaway/pie-css)

<p>
  <a href="https://www.npmjs.com/@justeattakeaway/pie-css">
    <img alt="GitHub Workflow Status" src="https://img.shields.io/npm/v/@justeattakeaway/pie-css.svg">
  </a>
</p>

`@justeattakeaway/pie-css` is a styling library that provides two distinct features:

1. A minimal set of CSS styles to help PIE web components display as intended in web applications and providing our design tokens for applications to use.
2. A set of SCSS style helpers (mixins, functions and variables) to help with common styling tasks when authoring PIE web components.

The PIE design tokens (and HSL colour variants) are exposed as CSS variables, as these variables are used across the PIE component styles and therefore need to be imported when using the PIE Web Components.

# Table of Contents

1. [Installation](#installation)
2. [Using the `pie-css` CSS stylesheet in your web application](#using-the-pie-css-css-stylesheet-in-your-web-application)
    1. JS or Framework import (via bundler)
    2. Nuxt
    3. Sass /SCSS
    4. Native HTML
3. [What's included in the `pie-css` base stylesheet](#whats-included-in-the-pie-css-base-stylesheet)
    1. [PIE Design Tokens](#pie-design-tokens)
    2. [box-sizing](#box-sizing)
    3. [Typography](#typography)
    4. [z-index variables](#z-index-variables)
    5. [Reusable Animations](#reusable-animations)
4. [Component Visual Exports](#component-visual-exports)
    1. [Radio Buttons](#radio-buttons)
5. [Optional features and utilities](#optional-features-and-utilities)
    1. [Typography Utility Classes](#typography-utility-classes)
    2. [Spacing Utility Classes](#spacing-utility-classes)
    3. [RWD Utility Classes](#rwd-utility-classes)
    4. [Opt-in Normalise Stylesheet](#opt-in-normalise-stylesheet)
6. [Using the `pie-css` SCSS helpers (mixins & functions)](#using-the-pie-css-scss-helpers-mixins--functions)
    1. [Importing the `pie-css` SCSS helpers](#importing-the-pie-css-scss-helpers)
    2. [`pie-css` SCSS Helper Definitions](#pie-css-scss-helper-definitions)
        -  [`font-size()`](#font-size)
        - [`@include media()`](#include-media)
7. [Testing](#testing)
    - [CSS](#css)
    - [SCSS](#scss)


---

## Installation

To install `pie-css`, run the following on your command line:

```bash
# npm
npm i @justeattakeaway/pie-css

# yarn
yarn add @justeattakeaway/pie-css
```

## Using the `pie-css` CSS stylesheet in your web application

`pie-css` provides a base stylesheet that sets up some basic styles used by the PIE Web Components. It is essential that this stylesheet is included in any application that uses PIE Web Components. The stylesheet provides a minimal set of styles for ensuring typography displayed as intended, while also importing the PIE design tokens that are used by our components.

[Once installed](#installation), how you include these styles will largely depend on the type of application you are building (and your own preference), but here are a few examples.


### JS or Framework import (via bundler)

One common way of importing the styles would be through a regular JS import as part of your application bundle.

```js
import '@justeattakeaway/pie-css';
```


For example, in React (or NextJS), you could add the `pie-css` import to your `App.js` file:

```js
import '@justeattakeaway/pie-css';

function App () {
    return (
        …
    );
}

export default App;
```

Similarly, in Vue 3, you will likely include it as part of your `/src/main.ts` file:


```js
import { createApp } from 'vue';
import '@justeattakeaway/pie-css';
import App from './App.vue';

createApp(App).mount('#app');
```

### Nuxt

If you are using Nuxt, you can import `pie-css` in your `nuxt.config.js` file.


For Nuxt v3, this would look like this:

```js
// Nuxt v3
export default defineNuxtConfig({
    css: ['@justeattakeaway/pie-css'],
    …
});
 ```

For Nuxt v2, it is very similar, looking more like this:

```js
export default {
    css: [
        '@justeattakeaway/pie-css',
    ],
    …
}
```


### Sass / SCSS

If you are using Sass, you could import the CSS file as part of your styles directly.

```scss
@use 'node_modules/@justeattakeaway/pie-css/dist/index.css';
```


### Native HTML

Of course, you could include the styles straight inside your HTML document – most likely you'd want to link to the `/@justeattakeaway/pie-css/dist/index.css` CSS file in the head of your HTML.


## What's included in the `pie-css` base stylesheet

You can see the pre-compiled `pie-css` styles [in the `pie-css` repo](https://github.com/justeattakeaway/pie/blob/main/packages/tools/pie-css/css/input.css), but let's run through what's included.

### PIE Design Tokens

A core dependency of our PIE Web Components are the PIE design tokens. These are imported in the `pie-css` styles, as well as tokens for HSL colour variants (which are useful when needing to lighten/darken colours).

### box-sizing

We set `box-sizing: border-box` so that the CSS box model acts consistently when using PIE components.

### Typography

There are a number of typographic CSS rules that we specify to help with font rendering. These are:

```css
/*  These rules with smooth fonts. It makes fonts look crisp and clean on devices
that support it. */
text-rendering: optimizelegibility;
-webkit-font-smoothing: antialiased;
-moz-font-smoothing: antialiased;

/*  These are added to prevent text size adjustments in various browsers.
    In some browsers, such as iOS Safari, will try to increase the font-size
    when you rotate the screen. This can be jarring and break layouts.  */
-webkit-text-size-adjust: 100%;
text-size-adjust: 100%;
```

### z-index variables

Some PIE Web Components use a z-index value to control how they stack on a webpage. These values are defined as CSS variables and are utilized internally.

In most cases, a webpage should follow the DOM's natural stacking order and the default z-index order assigned for each component. However, if you're creating custom components, refer to the following table to make sure they don't conflict with other components.

| Token                      | Z-Index Value  |
| -------------------------- | ---------------|
| --dt-z-index-base: 1;      | 1              |
| --dt-z-index-dropdown      | 1000           |
| --dt-z-index-fab           | 1000           |
| --dt-z-index-tooltip       | 2000           |
| --dt-z-index-popover       | 3000           |
| --dt-z-index-bottom-sheet  | 4000           |
| --dt-z-index-side-sheet    | 4000           |
| --dt-z-index-modal         | 4000           |
| --dt-z-index-cookie-banner | 5000           |
| --dt-z-index-toast         | 6000           |

### Reusable Animations

`pie-css` also ships with a set of reusable animations that can be applied to elements by adding a CSS class.

#### Slide Animation

| Class                      | Description  |
| -------------------------- | ---------------|
| `.pie-animation--slide-in` | Slides an element in from the left. |
| `.pie-animation--slide-out`| Slides an element out to the left. |


**Customisation:**

The starting position of the slide animation can be customised by overriding the `--pie-animation-slide-translate-start` CSS variable. The default value is `-100%`.


---

## Component Visual Exports

In addition to typography utilities, pie-css provides ready-to-use CSS classes for some component patterns. These allow you to style native HTML elements with PIE design system styling.

Each component visual export will be found in the `dist` folder of `pie-css` as a separate CSS file, which you can import directly into your project like so: `@justeattakeaway/pie-css/dist/components/{component-name}.css`.

All available component visual exports will have a README file found at `/docs/components/{component-name}.md` in the `pie-css` package, which provides documentation on how to use the styles.

---

## Optional features and utilities

`pie-css` ships a number of optional features and utilities that are not included in the main `dist/index.css` stylesheet. Each must be imported separately, so that you only need to include what your project needs.

The currently available optional styles are:

- [Typography Utility Classes](#typography-utility-classes)
- [Spacing Utility Classes](#spacing-utility-classes)
- [RWD Utility Classes](#rwd-utility-classes)
- [Opt-in Normalise Stylesheet](#opt-in-normalise-stylesheet)

### Typography Utility Classes

`pie-css` includes a comprehensive set of typography utility classes that provide consistent typography styles across your application. These utility classes are built on top of PIE design tokens and automatically apply the correct font family, weight, size, and line height.

For paragraph utilty classes, paragraph spacing is also opt-in via the `.u-typographySpacing` utility class, which can be used alongside a typography class on the same element. For example, `<p class="u-font-body-l u-typographySpacing">...</p>`.

The typography utility classes follow a simple naming convention – `u-font-{token-name}` – where the token name matches the PIE design token name. For example, the `body-l-link` token becomes the `.u-font-body-l-link` utility class.

To use these classes, import the typography CSS file:

```js
// js import
import '@justeattakeaway/pie-css/dist/helpers/typography.css';
```

```scss
/* SCSS Import */
@use '@justeattakeaway/pie-css/dist/utilities/spacing.css';
```

For complete documentation on all available typography utility classes, including usage examples and best practices, see the [Typography Utilities documentation in Storybook](/docs/pie-css-typography-utility-classes--docs).


### Spacing Utility Classes

`pie-css` includes a set of spacing utility classes that apply margin values using the PIE design token spacing scale.

Classes use logical properties for RTL compatibility and include `!important` to ensure they win specificity battles as utility classes.

These utilities follow the naming convention `u-margin-{direction}--{scale}`, where directions use logical property names (`blockStart`, `blockEnd`, `inlineStart`, `inlineEnd`, `inline`, `block`) and the scale is one of: `none`, `a-small`, `a`, `b`, `c`, `d`, `e`, `f`, `g`, `h`, `i`, `j`.

> **Note:** Only use spacing utility classes when you always want the margin to be set to that size across ALL device breakpoints.
>
> These utilities override other style declarations, and are most useful when you only want to target margin on an HTML element, saving you writing a classname hook just to control the margin.

To use the spacing utilities, import the CSS file:

```js
// js import
import '@justeattakeaway/pie-css/dist/utilities/spacing.css';
```

```scss
/* SCSS Import */
@use '@justeattakeaway/pie-css/dist/utilities/spacing.css';
```

```html
<!-- Usage -->
<div class="u-margin-blockStart--e">Applies spacing-e design token to margin-block-start</div>
<div class="u-margin-blockEnd--b">Applies spacing-b design token to margin-block-end</div>
```

> **Note:** `dist/index.css` (or equivalent design token CSS variables) must already be loaded so the `--dt-spacing-*` token references resolve correctly.

For complete documentation on all available spacing utility classes, including usage examples and best practices, see the [Spacing Utilities documentation in Storybook](/docs/pie-css-spacing-utility-classes--docs).

---

### RWD Utility Classes

`pie-css` includes a set of responsive show/hide utility classes that use PIE design token breakpoints. These classes use `display: none !important` at the relevant breakpoint.

To use the RWD utilities, import the CSS file:

```js
import '@justeattakeaway/pie-css/dist/utilities/rwd.css';
```

```scss
@use '@justeattakeaway/pie-css/dist/utilities/rwd.css';
```

```html
<!-- Only visible at or above the md breakpoint (768px) -->
<div class="u-showAboveMid">Desktop navigation</div>

<!-- Only visible below the lg breakpoint (1024px) -->
<div class="u-showBelowLarge">Mobile-only content</div>
```

#### `showAbove` classes

Hidden below the named breakpoint, visible at it and above.

| Class | Hidden below | Breakpoint token |
| --- | --- | --- |
| `.u-showAboveSmall` | 600px | `--dt-breakpoint-sm` |
| `.u-showAboveMid` | 768px | `--dt-breakpoint-md` |
| `.u-showAboveLarge` | 1024px | `--dt-breakpoint-lg` |
| `.u-showAboveXLarge` | 1280px | `--dt-breakpoint-xl` |
| `.u-showAboveXXLarge` | 1440px | `--dt-breakpoint-xxl` |

#### `showBelow` classes

Hidden at the named breakpoint and above, visible below it.

| Class | Hidden from | Breakpoint token |
| --- | --- | --- |
| `.u-showBelowSmall` | 600px | `--dt-breakpoint-sm` |
| `.u-showBelowMid` | 768px | `--dt-breakpoint-md` |
| `.u-showBelowLarge` | 1024px | `--dt-breakpoint-lg` |
| `.u-showBelowXLarge` | 1280px | `--dt-breakpoint-xl` |
| `.u-showBelowXXLarge` | 1440px | `--dt-breakpoint-xxl` |

---

### Opt-in App Typography Base Styles

`pie-css` ships an optional base typography stylesheet that applies element-level styles to `html`, `body`, headings (`h1`–`h6`), `p`, `blockquote`, `hr`, `mark`, and more. Styles use PIE design tokens and follow the PIE type scale, including responsive heading sizes at the 768px breakpoint.

It is **not** included in the main `dist/index.css` and must be imported separately. It requires `dist/index.css` (or equivalent design token CSS variables) to already be loaded so the token references resolve correctly.

#### JS or Framework import (via bundler)

```js
import '@justeattakeaway/pie-css/dist/app/base/typography.css';
```

#### Sass / SCSS

```scss
@use '@justeattakeaway/pie-css/dist/app/base/typography.css';
```

---

### Opt-in Normalise Stylesheet

`pie-css` ships an optional browser normalise stylesheet backed by [`modern-normalize`](https://github.com/sindresorhus/modern-normalize). It is **not** included in the main `dist/index.css` and must be imported separately, giving you full control over whether to apply it to your application.

#### JS or Framework import (via bundler)

```js
import '@justeattakeaway/pie-css/dist/app/resets/normalize.css';
```

#### Sass / SCSS

```scss
@use '@justeattakeaway/pie-css/dist/app/resets/normalize.css';
```

---

## Using the `pie-css` SCSS helpers (mixins & functions)

PIE CSS provides an optional set of SCSS helpers that are used by the PIE Web Components. These can also be used by web applications using SCSS, by importing the helpers into their project.

These helpers are for carrying out common tasks when interacting with the PIE design tokens, such as setting font sizes and media-queries in a consistent way, and for sharing styles definitions via SCSS mixins and functions.

One common example is to add unit suffixes (such as `px`) to the end of `font-size` declarations, as these are imported as unit-less values from our design tokens.

### Importing the `pie-css` SCSS helpers

Ensure you have installed `pie-css` as set out in [the installation section](Installation).

Once you have done this, you can then import the helpers by writing the following in your SCSS:

```scss
@use '@justeattakeaway/pie-css/scss' as *;

// or to namespace the mixins and functions, to avoid collisions
// import the helpers while defining a namespace
@use '@justeattakeaway/pie-css/scss' as p;
```

You should now be able to use the `pie-scss` helpers in that SCSS scope.

Be aware that if you want to set this up globally across your application, you'll need to add this import to your application SCSS config, but it's recommended to `@use` the helpers only in the SCSS files that use them on your project.

### `pie-css` SCSS Helper Definitions

#### `font-size()`

Used to reference design token font variables to add `px` unit values.

`font-size` can be used as a mixin to output the full style declaration, or as a function when you would like to assign the design token to a CSS variable.

```scss
// Use the font-size() mixin
.c-label {
  @include font-size(--dt-font-body-s-size);
}
// Outputs:
.c-label {
  font-size: calc(var(--dt-font-body-s-size) * 1px);
}
```

```scss
// Use the font-size function
--body-font-size: #{font-size(--dt-font-body-s-size)};

.c-label {
  font-size: var(--body-font-size);
}

// Outputs:
--body-font-size: calc(var(--dt-font-body-s-size) * 1px);

.c-label {
  font-size: var(--dt-font-body-s-size);
}
```

#### `@include media()`

For media queries, we use an SCSS helper library called [include-media](https://eduardoboucas.github.io/include-media).

This library allows you to setup shortcut names for common breakpoints and provides a nicer syntax for working with media queries through the use of logical operators (such as `>=` and `<=`).

As part of the `pie-css` SCSS helpers, we setup the breakpoint shortcut names such that:

```scss
$breakpoints: (
    xs: 320px,
    sm: 600px,
    md: 768px,
    lg: 1024px,
    xl: 1280px,
    xxl: 1440px
);
```

You can then use these in your SCSS like so:

```scss
@use '@justeattakeaway/pie-css/scss' as *;

.c-formField {
  color: red;

  @include media('>=sm') {
    color: blue;
  }
}

// Outputs:
.c-formField {
  color: red;
}
@media (min-width: 600px) {
  .c-formField {
    color: blue;
  }
}
```

It also lets you write nice expressions like this:

```scss
.c-formField {
  // target between sm and md breakpoints on retina2x devices
  @include media('>=sm', '<=md', 'retina2x') {
    color: purple;
  }
}

```

To see the full list of features `include-media` provides, [check out their website](https://eduardoboucas.github.io/include-media).


### Other SCSS helpers

We will be writing more in-depth docs on all of our SCSS helpers shortly, but for now, feel free to browse the [SCSS code in the PIE mono-repo](https://github.com/justeattakeaway/pie/tree/main/packages/tools/pie-css/scss) – or reach out to one of the DS team who can take you through what's available.

---

## Testing

We strive to ensure all styles are appropriately tested. How we test the styles differs for CSS and SCSS. Below, we outline both approaches.

> **⚠️ Warning:** Any pull requests that fail to test newly added or altered styling will likely be rejected. Please do ensure that tests have been added before raising a pull request.

### CSS

For our raw CSS styles, we test two things:

1. Ensure that all our our CSS passes W3C CSS validation. This is done by reading the built CSS file and making a network request to the W3C validation service.

   > **Note:** This check is temporarily disabled. The W3C suspended its CSS Validator service following a [security incident](https://www.w3.org/blog/2026/security-incident-of-19-20-december-2026/). See DSW-4620 and follow-up DSW-4621.

2. Ensure that our CSS output is what we expect via snapshot testing. We use some tools such as PostCSS to generate the output, so we want to ensure that we catch any regressions before our consumers do!

> **Note:** Our CSS tests can be found under `/test/css`.

### SCSS

Our SCSS styles are tested in a number of ways:

1. Unit tests to ensure that our SCSS mixins and functions output the expected CSS. These unit tests are written using `vitest`. What we do is write out a string of SCSS that calls the SCSS code we want to test and then run it through a compiler function to generate CSS. We then compare the output CSS to what we expect. This is done for all SCSS. To make things easier, we strip whitespace from the compiled CSS we test.

2. Ensure that all of the compiled CSS passes W3C CSS validation. This is done by compiling the SCSS to CSS and then making a request to the W3C validation service. Because we do not want to spam network requests, we add all the SCSS to `./test/scss/validityTest.scss` and use that file to compile during the test.

   > **Note:** This check is temporarily disabled. The W3C suspended its CSS Validator service following a [security incident](https://www.w3.org/blog/2026/security-incident-of-19-20-december-2026/). See DSW-4620 and follow-up DSW-4621.

> **Note:** Our SCSS tests can be found under `/test/scss`.
