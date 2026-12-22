# @justeattakeaway/pie-popover
[Source Code](https://github.com/justeattakeaway/pie/tree/main/packages/components/pie-popover) | [Design Documentation](https://pie.design/components/popover) | [NPM](https://www.npmjs.com/package/@justeattakeaway/pie-popover)

<p>
  <a href="https://www.npmjs.com/@justeattakeaway/pie-popover">
    <img alt="Currently released NPM version" src="https://img.shields.io/npm/v/@justeattakeaway/pie-popover.svg">
  </a>
</p>

`@justeattakeaway/pie-popover` is an anchored surface for supplementary content and interactive controls. The component provides controlled visibility and dismissal requests; consumers provide the trigger, content and state updates.

## Table of Contents

- [Installation](#installation)
- [Documentation](#documentation)
  - [Properties](#properties)
  - [Slots](#slots)
  - [Events](#events)
  - [CSS Variables](#css-variables)
- [Usage Examples](#usage-examples)
- [Questions and Support](#questions-and-support)
- [Contributing](#contributing)

## Installation

> To install PIE Web Components in your application, follow the [getting started guide](https://webc.pie.design/?path=/docs/introduction-getting-started--docs).

The recommended package is **`@justeattakeaway/pie-webc`**, which contains the full component library. The popover can also be installed as an individual package.

## Documentation

### Properties

| Prop | Options | Description | Default |
|------|---------|-------------|---------|
| `id` | `string` | ID of this popover; used by its trigger's `aria-controls` relationship. Provide an ID when using a trigger. | `undefined` |
| `trigger` | `string` | ID of the interactive trigger in the same document or shadow root. Supports `pie-button`, `pie-icon-button` and native interactive elements. | `undefined` |
| `isOpen` | `true`, `false` | Controlled visibility. The consumer updates this in response to the open and close request events. | `false` |
| `focusManagement` | `"auto"`, `"manual"` | In `"auto"` mode, Escape returns focus to the trigger. `"manual"` leaves focus handling to the consumer. Opening does not move focus automatically. | `"auto"` |
| `position` | `"bottom-start"`, `"bottom-end"`, `"top-start"`, `"top-end"` | Places the surface above or below the trigger and aligns its start or end edge with the corresponding trigger edge. Start and end respect the popover's text direction. | `"bottom-start"` |

Place the trigger and popover inside a relatively positioned wrapper. By default the popover opens below the trigger, aligned to its inline-start edge. The popover does not automatically flip or escape clipping and scrolling containers: leave enough room for the selected placement. Use a keyboard-operable trigger with an accessible name. The popover does not impose menu, listbox or dialog semantics; choose semantics appropriate to the slotted content.

Each trigger can belong to only one popover. If multiple popovers reference the same trigger, the first retains ownership and a warning is logged. Waiting popovers can take ownership when it is released. Give each trigger a unique ID in its document or shadow root, and render the trigger before its popover.

### Slots

| Slot | Description |
|------|-------------|
| `default` | Popover content, including any controls or content-specific semantics. |

### Events

| Event | Type | Description |
|-------|------|-------------|
| `pie-popover-open` | `Event` | Bubbling, composed request to set `isOpen` to `true`. |
| `pie-popover-close` | `Event` | Bubbling, composed request to set `isOpen` to `false`. Requested by trigger activation while open, outside interaction or Escape. |

The component never changes `isOpen` itself. Internal control activation and focus moving away do not request closure. When focus is on the trigger or inside the open popover, Escape requests closure and restores focus to the trigger in automatic focus-management mode. Escape has no effect on a closed popover or when focus is outside the popover and its trigger. The trigger's `aria-expanded` is synchronised with the controlled state. When the popover has an `id`, native triggers use `aria-controls`; PIE triggers use an element reference to link across the shadow boundary in browsers that support `ariaControlsElements`. Browsers without that support omit the relationship rather than exposing an invalid ID reference.

Interacting with a popover or its trigger does not request closure of other popovers. A click outside all popovers and triggers requests closure of each open popover independently. Escape in nested popovers requests closure only of the innermost popover. Events bubble and are composed, so listeners on an ancestor popover should check `event.target` to identify which popover made the request.

### CSS Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `--popover-background-color` | Surface background. | `var(--dt-color-container-default)` |
| `--popover-padding-block` | Surface padding on the block axis. | `var(--dt-spacing-b)` |
| `--popover-padding-inline` | Surface padding on the inline axis. | `var(--dt-spacing-b)` |
| `--popover-border-radius` | Surface corner radius. | `var(--dt-radius-rounded-c)` |
| `--popover-box-shadow` | Surface elevation. | `var(--dt-elevation-below-10)` |
| `--popover-offset` | Gap from the trigger. | `var(--dt-spacing-b)` |
| `--popover-inline-size` | Surface width. | Content-sized |
| `--popover-min-inline-size` | Minimum surface width. | `160px` |
| `--popover-max-inline-size` | Maximum surface width. | `none` |
| `--popover-max-block-size` | Maximum surface height; overflowing content scrolls within the surface. | `none` |

Sizing includes surface padding. The padding variables also control the corresponding scroll padding, helping keep focused controls visible. To constrain a narrow layout, set `--popover-max-inline-size` and, if necessary, reduce `--popover-min-inline-size` as well. Keyboard focus follows normal tab order and focused controls scroll into view.

## Usage Examples

**For HTML and native JavaScript applications:**

```js
import '@justeattakeaway/pie-webc/components/button.js';
import '@justeattakeaway/pie-webc/components/popover.js';

const popover = document.querySelector('#filter-popover');
popover.addEventListener('pie-popover-open', (event) => {
    if (event.target === popover) popover.isOpen = true;
});
popover.addEventListener('pie-popover-close', (event) => {
    if (event.target === popover) popover.isOpen = false;
});
```

```html
<div style="position: relative">
    <pie-button id="filter-trigger" type="button">Filters</pie-button>
    <pie-popover id="filter-popover" trigger="filter-trigger" position="bottom-end"
        style="--popover-max-inline-size: 18rem; --popover-max-block-size: 15rem">
        <div style="display: flex; flex-direction: column; gap: var(--dt-spacing-b)">
            <pie-button type="button" size="xsmall">Vegetarian</pie-button>
            <pie-button type="button" size="xsmall">Under 30 minutes</pie-button>
        </div>
    </pie-popover>
</div>
```

**For React applications:**

```jsx
import { useState } from 'react';
import { PieButton } from '@justeattakeaway/pie-webc/react/button.js';
import { PiePopover } from '@justeattakeaway/pie-webc/react/popover.js';

function Filters() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div style={{ position: 'relative' }}>
            <PieButton id="filter-trigger" type="button">
                Filters
            </PieButton>
            <PiePopover
                id="filter-popover"
                trigger="filter-trigger"
                isOpen={isOpen}
                onPiePopoverOpen={(event) => { if (event.target === event.currentTarget) setIsOpen(true); }}
                onPiePopoverClose={(event) => { if (event.target === event.currentTarget) setIsOpen(false); }}>
                <PieButton type="button" size="xsmall">Vegetarian</PieButton>
            </PiePopover>
        </div>
    );
}
```

## Questions and Support

If you work at Just Eat Takeaway.com, please contact us on **#help-designsystem**. Otherwise, please raise an issue on [GitHub](https://github.com/justeattakeaway/pie/issues).

## Contributing

Check out our [contributing guide](https://github.com/justeattakeaway/pie/wiki/Contributing-Guide) for more information on [local development](https://github.com/justeattakeaway/pie/wiki/Contributing-Guide#local-development) and how to run specific [component tests](https://github.com/justeattakeaway/pie/wiki/Contributing-Guide#testing).
