# @justeattakeaway/pie-avatar
[Source Code](https://github.com/justeattakeaway/pie/tree/main/packages/components/pie-avatar) | [Design Documentation](https://pie.design/components/avatar) | [NPM](https://www.npmjs.com/package/@justeattakeaway/pie-avatar)

<p>
  <a href="https://www.npmjs.com/@justeattakeaway/pie-avatar">
    <img alt="GitHub Workflow Status" src="https://img.shields.io/npm/v/@justeattakeaway/pie-avatar.svg">
  </a>
</p>

`@justeattakeaway/pie-avatar` is a Web Component built using the Lit library. It offers a simple and accessible button component for web applications.

## Table of Contents

- [Installation](#installation)
- [Documentation](#documentation)
  - [Properties](#properties)
  - [Slots](#slots)
  - [CSS Variables](#css-variables)
  - [Events](#events)
- [Usage Examples](#usage-examples)
- [Questions and Support](#questions-and-support)
- [Contributing](#contributing)

## Installation

> To install any of our web components in your application, we would suggest following the [getting started guide](https://webc.pie.design/?path=/docs/introduction-getting-started--docs) to set up your project.

Ideally, you should install the component using the **`@justeattakeaway/pie-webc`** package, which includes all of the components. Or you can install the individual component package.

## Documentation

### Properties

| Prop | Options | Description | Default |
|------|---------|-------------|---------|
| `aria` | — | The ARIA attributes for the avatar. Offers `label` — use it when no visible text is associated with the avatar. Not applied when `tag` is `div`. The label variant already exposes the initials — set `aria.label` only to override (e.g. to announce the full name). `aria-label` on `pie-avatar` has no effect due to shadow DOM constraints — use the `aria` property instead (e.g. `aria={{ label: 'Example' }}`). | `{}` |
| `src` | — | The `src` attribute for the underlying image tag.  If the image fails to load, the user icon is rendered instead. Changing `src` retries the load, falling back to the icon again if the new image also fails. The image is decorative (`alt=""`), so an interactive avatar (`tag` of `a` or `button`) showing an image needs an accessible name via the `aria` prop. | `""` |
| `tag` | "button",  "a",  "div" | Which HTML element to use when rendering the avatar.| `div` |
| `href` | — | The URL the avatar links to. Only applied when `tag` is `a`. | `""` |
| `target` | — | Where to display the linked URL, such as `_self`, `_blank`, `_parent` or `_top`. Only applied when `tag` is `a`. | `""` |
| `rel` | — | The relationship of the linked URL. Only applied when `tag` is `a`. | `""` |
| `label` | - | User or company name that is rendered as initials inside the avatar.  Note that if both `label` and `src` are provided, the image is rendered; if the image fails to load, the user icon is rendered instead. Each initial is rendered in its own box so joining scripts (such as Arabic) do not connect them, and the initials' direction follows the name's script so initials read in the correct order in both LTR and RTL contexts. | `""` |
| `size` | "xxsmall", "xsmall", "small", "medium", "large" | The size of the avatar. Scales the container, font size and icon size together. | `small` |
| `isIcon` | — | When `true`, always renders the user icon, even if `label` and `src` are provided. Suitable for representing an entity. | `false` |
| `variant` | "neutral", "brand-01", "brand-03", "brand-04", "brand-05", "brand-06", "brand-08" | The colour variant of the avatar. | `neutral` |
| `isSubtle` | — | When `true`, applies subtle styling. | `false` |
| `isUnauthenticated` | — | When `true`, renders the user icon using the unauthenticated styling. The colour variant and `isSubtle` are ignored and the avatar renders without a background, other than the hover and active tints on interactive avatars. | `false` |
| `disabled` | — | When `true`, applies disabled styling. Interactive avatars (`tag` of `a` or `button`) cannot be activated and are skipped by Tab. Disabled links omit `href`, `target` and `rel` and are exposed as disabled links. Also applied automatically when the avatar is inside a disabled `pie-radio-group` or `pie-checkbox-group`. | `false` |
| `hasOutline` | — | When `true`, applies a border around the image variant of the avatar. | `false` |

### Slots
| Slot     | Description                                                                                                                                                                                                                                                                         |
|----------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
|  | |

### CSS Variables
| Variable | Description                                                                                                                                                                                                                 | Default |
|----------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|---------|
| `--avatar-object-fit` | Controls how the avatar image fits its container (sets the CSS `object-fit` of the underlying image). | `cover` |

### Events
| Event | Type                                                                                                                                                                                                                 | Description |
|------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------|
| | | |

## Usage Examples

**For HTML:**

```js
// import as module into a js file e.g. main.js
import '@justeattakeaway/pie-webc/components/avatar.js'
```

```html
<!-- pass js file into <script> tag -->

<script type="module" src="/main.js"></script>
```

**For Native JS Applications, Vue, Angular, Svelte etc.:**

```js
// Vue templates (using Nuxt 3)
import '@justeattakeaway/pie-webc/components/avatar.js'

```

**For React Applications:**

```jsx
import { PieAvatar } from '@justeattakeaway/pie-webc/react/avatar.js';

```

## Questions and Support

If you work at Just Eat Takeaway.com, please contact us on **#help-designsystem**. Otherwise, please raise an issue on [Github](https://github.com/justeattakeaway/pie/issues).

## Contributing

Check out our [contributing guide](https://github.com/justeattakeaway/pie/wiki/Contributing-Guide) for more information on [local development](https://github.com/justeattakeaway/pie/wiki/Contributing-Guide#local-development) and how to run specific [component tests](https://github.com/justeattakeaway/pie/wiki/Contributing-Guide#testing).
