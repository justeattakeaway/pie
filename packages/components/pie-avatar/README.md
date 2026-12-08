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
| `aria` | — | The ARIA attributes for the avatar. Offers `label`, which is rendered as an `aria-label` on the `button` and `link` variants. It is not rendered when `tag` is `div` (no role). | `{}` |
| `src` | — | The `src` attribute for the underlying image tag.  If the image fails to load, the user icon is rendered instead. Changing `src` retries the load, falling back to the icon again if the new image also fails. | `""` |
| `tag` | "button",  "a",  "div" | Which HTML element to use when rendering the avatar.| `div` |
| `label` | - | User or company name that is rendered as initials inside the avatar. Note that if both `label` and `src` are provided, the image is rendered; if the image fails to load, the user icon is rendered instead.  | `""` |
| `size` | "xxsmall", "xsmall", "small", "medium", "large" | The size of the avatar. Scales the container, font size and icon size together. | `xsmall` |
| `isIcon` | — | When `true`, always renders the user icon, even if `label` and `src` are provided. Suitable for representing an entity. | `false` |

### Slots
| Slot     | Description                                                                                                                                                                                                                                                                         |
|----------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
|  | |

### CSS Variables
| Variable | Description                                                                                                                                                                                                                 | Default |
|----------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|---------|
| | | |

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
