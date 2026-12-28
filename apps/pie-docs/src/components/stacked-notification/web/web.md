---
eleventyNavigation:
  key: Web
  parent: Stacked Notification
  order: 3
shouldShowContents: true
---

## Overview

The purpose of the stacked notification is to signal added context in the container that it is attached to. It facilitates crucial information and helps manage users' expectations during key moments.

{% contentPageImage {
    src:"../../../assets/img/components/stacked-notification/web/overview.svg",
    alt: "A stacked notification attached to the top of a bottom sheet."
} %}

---

## Dos and Don'ts

{% usage {
    do: {
        type: usageTypes.text,
        items: [
            "Pair it with a container. For example [Bottom sheet](/components/bottom-sheet/) (only on mobile) or [Card](/components/card/).",
            "Use it for additional information that is contextual and related to the component attached to it."
        ]
    },
    dont: {
        type: usageTypes.text,
        items: [
            "Don't display information that requires more than 3 lines of text in Narrow.",
            "Don't display information that requires more than 2 lines of text in Wide.",
            "Don't use more than one stacked notification per element.",
            "Don't add interactive icons or CTAs."
        ]
    }
} %}

---

## Anatomy

{% contentPageImage {
    src:"../../../assets/img/components/stacked-notification/web/anatomy.svg",
    alt: "Anatomy of a stacked notification that contains a container, a leading icon, a title and primary text.",
    width: 1024
} %}

{% list {
    type: listTypes.ordered,
    items: [
        "**Container:** Background container that organises the information.",
        "**Leading icon (optional):** Non-interactive icon that can be used to visually support the primary text.",
        "**Title (optional):** Gives the users an overview of the content and is contained within one line.",
        "**Primary text:** Provides additional detail."
    ]
} %}

---

## Variants

The text size differs between both variants.

### Default

{% contentPageImage {
    src:"../../../assets/img/components/stacked-notification/web/variant-default.svg",
    alt: "The default variant of the stacked notification, with a leading icon and primary text.",
    width: 1024
} %}

---

## Modifiers

### Title

The title can be removed where it is not necessary and it truncates text after 1 line.

{% contentPageImage {
    src:"../../../assets/img/components/stacked-notification/web/modifiers-title.svg",
    alt: "A stacked notification with a title and primary text.",
    width: 1024
} %}

### Leading icon

Leading icons can be removed for all variants if not required.

{% contentPageImage {
    src:"../../../assets/img/components/stacked-notification/web/modifiers-leading-icon.svg",
    alt: "A stacked notification with a leading icon.",
    width: 1024
} %}

### Leading icon – Centred

The height of the stacked notification is reduced when removing the icon. Ideal for information-dense screens.

{% contentPageImage {
    src:"../../../assets/img/components/stacked-notification/web/modifiers-leading-icon-centred-with-icon.svg",
    alt: "A centre aligned stacked notification with a leading icon.",
    width: 1024
} %}

{% contentPageImage {
    src:"../../../assets/img/components/stacked-notification/web/modifiers-leading-icon-centred-no-icon.svg",
    alt: "A centre aligned stacked notification without a leading icon, with a reduced height.",
    width: 1024
} %}

### Emphasis

Depending on the level of visual prominence you want to give to the stacked notification, you can choose between strong or subtle emphasis.

#### Strong

{% contentPageImage {
    src:"../../../assets/img/components/stacked-notification/web/emphasis-strong.svg",
    alt: "A stacked notification with strong emphasis.",
    width: 1024
} %}

#### Subtle

{% contentPageImage {
    src:"../../../assets/img/components/stacked-notification/web/emphasis-subtle.svg",
    alt: "A stacked notification with subtle emphasis.",
    width: 1024,
    variant: "secondary"
} %}

### Colours

Select from a range of colour options across the two levels of emphasis.

#### Neutral

{% contentPageImage {
    src:"../../../assets/img/components/stacked-notification/web/colours-neutral.svg",
    alt: "The neutral colour options of the stacked notification for strong and subtle emphasis.",
    width: 1024,
    variant: "secondary"
} %}

#### Positive

{% contentPageImage {
    src:"../../../assets/img/components/stacked-notification/web/colours-positive.svg",
    alt: "The positive colour options of the stacked notification for strong and subtle emphasis.",
    width: 1024
} %}

#### Warning

{% contentPageImage {
    src:"../../../assets/img/components/stacked-notification/web/colours-warning.svg",
    alt: "The warning colour options of the stacked notification for strong and subtle emphasis.",
    width: 1024
} %}

#### Info

{% contentPageImage {
    src:"../../../assets/img/components/stacked-notification/web/colours-info.svg",
    alt: "The info colour options of the stacked notification for strong and subtle emphasis.",
    width: 1024
} %}

#### Cupcake

{% contentPageImage {
    src:"../../../assets/img/components/stacked-notification/web/colours-cupcake.svg",
    alt: "The cupcake colour options of the stacked notification for strong and subtle emphasis.",
    width: 1024
} %}

#### Berry

{% contentPageImage {
    src:"../../../assets/img/components/stacked-notification/web/colours-berry.svg",
    alt: "The berry colour options of the stacked notification for strong and subtle emphasis.",
    width: 1024
} %}

#### Cupcake 2

{% contentPageImage {
    src:"../../../assets/img/components/stacked-notification/web/colours-cupcake-2.svg",
    alt: "The cupcake 2 colour options of the stacked notification for strong and subtle emphasis.",
    width: 1024
} %}

#### Aubergine

{% contentPageImage {
    src:"../../../assets/img/components/stacked-notification/web/colours-aubergine.svg",
    alt: "The aubergine colour options of the stacked notification for strong and subtle emphasis.",
    width: 1024
} %}

#### Latte

{% contentPageImage {
    src:"../../../assets/img/components/stacked-notification/web/colours-latte.svg",
    alt: "The latte colour options of the stacked notification for strong and subtle emphasis.",
    width: 1024
} %}

### Alignment

#### Left

{% contentPageImage {
    src:"../../../assets/img/components/stacked-notification/web/alignment-default.svg",
    alt: "A left aligned stacked notification with a warning icon and the text 'Some items were out of stock.'",
    width: 1024
} %}

#### Centre aligned

{% contentPageImage {
    src:"../../../assets/img/components/stacked-notification/web/alignment-centre.svg",
    alt: "A centre aligned stacked notification with a bike icon and the text 'Your order is on its way!'",
    width: 1024
} %}

---

## Sizes

### Narrow

{% contentPageImage {
    src:"../../../assets/img/components/stacked-notification/web/size-narrow.svg",
    alt: "A narrow stacked notification.",
    width: 1024
} %}

### Wide

{% contentPageImage {
    src:"../../../assets/img/components/stacked-notification/web/size-wide.svg",
    alt: "A wide stacked notification.",
    width: 1024
} %}

### Width

#### Fluid to container

The width should take 100% of the container the stacked notification is placed within.

{% contentPageImage {
    src:"../../../assets/img/components/stacked-notification/web/width-fluid.svg",
    alt: "A stacked notification that fills the full width of a narrow container.",
    width: 1024
} %}

{% contentPageImage {
    src:"../../../assets/img/components/stacked-notification/web/width-fluid-web.svg",
    alt: "A stacked notification that fills the full width of a wide container.",
    width: 1024
} %}

---

## Content

### Title

- The title should be short and descriptive; use it to explain why the stacked notification is being displayed.
- If the primary text supplies all the information, then using the title is optional.

### Primary text

- Be concise and avoid repeating or paraphrasing the content of the title.
- Limit content to one or two lines of text when paired with a title.

### Leading icon

- Use iconography related to the context and content.

{% contentPageImage {
    src:"../../../assets/img/components/stacked-notification/web/content-leading-icon.svg",
    alt: "A stacked notification with a leading icon, a title and primary text.",
    width: 1024
} %}

---

## Overflow

Default aligned and centre aligned variants follow different rules of text truncation and text line limit.

### Default aligned

If the content exceeds the available width, the title and primary text wrap to a new line.

{% notification {
  type: "warning",
  message: "Having more than 3 lines of primary text is a signal to use a different component for your case."
} %}

{% contentPageImage {
    src:"../../../assets/img/components/stacked-notification/web/overflow-default.svg",
    alt: "Two default aligned stacked notifications where the text wraps onto multiple lines.",
    width: 1024
} %}

### Centre aligned

The amount of text can be as long as the width of the stacked notification. It won't truncate or do a line break.

{% notification {
  type: "warning",
  message: "The centre aligned variant is locked to a single line of text and doesn't use a title."
} %}

{% contentPageImage {
    src:"../../../assets/img/components/stacked-notification/web/overflow-centre.svg",
    alt: "Two centre aligned stacked notifications with a single line of text.",
    width: 1024
} %}

---

## Layout

The stacked notification is always attached to a container. Depending on the type of container, it will sit partially behind the container.

{% contentPageImage {
    src:"../../../assets/img/components/stacked-notification/web/layout-default-corners.svg",
    alt: "A stacked notification attached to a container with default corners.",
    width: 1024
} %}

### Rounder corners container

The stacked notification will need an overlap with the container so the corners are not left empty.

{% contentPageImage {
    src:"../../../assets/img/components/stacked-notification/web/layout-rounded-corners.svg",
    alt: "A stacked notification overlapping a container with rounder corners.",
    width: 1024
} %}

{% list {
    type: listTypes.ordered,
    items: [
        "**Primary text bottom margin:** Allow for a 12px bottom margin between the bottom of the text and the top of the container.",
        "**Container overlap:** Give at least 16px of overlap so the colour of the stacked notification shows around the rounded corners of the container."
    ]
} %}

---

## Placement

Always place it attached to the top of the element you need to expand context and information on.

### Cards

Always place it attached to the top of the element you need to expand context and information on.

{% contentPageImage {
    src:"../../../assets/img/components/stacked-notification/web/example-placement-cards.svg",
    alt: "A stacked notification attached to the top of a card.",
    width: 1024
} %}

{% contentPageImage {
    src:"../../../assets/img/components/stacked-notification/web/placement-2.svg",
    alt: "A stacked notification attached to the top of a container within a page layout.",
    width: 1024
} %}

---

## Behaviour

### Slide-in

The stacked notification slides from under the container it is attached to. It might affect the placement of the container but not its size.

{% contentPageImage {
    src:"../../../assets/img/components/stacked-notification/web/behaviour-popup.svg",
    alt: "A stacked notification sliding in from underneath the container it is attached to.",
    width: 1024
} %}

---

## Overrides

{% contentPageImage {
    src:"../../../assets/img/components/stacked-notification/web/overrides.svg",
    alt: "A stacked notification whose primary text contains a link.",
    width: 1024
} %}

{% list {
    type: listTypes.ordered,
    items: [
        "**Primary text:** The primary text can include a link, when the string is a complete sentence or more."
    ]
} %}

---

## Examples

### LTR example

{% contentPageImage {
    src:"../../../assets/img/components/stacked-notification/web/ltr-1.svg",
    alt: "A stacked notification attached to a card in a left-to-right layout.",
    width: 1024
} %}

{% contentPageImage {
    src:"../../../assets/img/components/stacked-notification/web/ltr-2.svg",
    alt: "A stacked notification attached to a container in a left-to-right layout.",
    width: 1024
} %}

### RTL example

{% contentPageImage {
    src:"../../../assets/img/components/stacked-notification/web/rtl-1.svg",
    alt: "A stacked notification attached to a card in a right-to-left layout.",
    width: 1024
} %}

{% contentPageImage {
    src:"../../../assets/img/components/stacked-notification/web/rtl-2.svg",
    alt: "A stacked notification attached to a container in a right-to-left layout.",
    width: 1024
} %}
