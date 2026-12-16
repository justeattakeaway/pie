---
eleventyNavigation:
    key: Web
    parent: Notification Badge
    order: 2
shouldShowContents: true
---

## Dos and Don’ts

{% usage {
    do: {
        type: usageTypes.text,
        items: [
            "Use the notification badge when users only need to know that something is new, updated or active.",
            "Give the anchor element an accessible name that describes the status, for example “Filters, active”, so the notification badge isn’t the only cue."
        ]
    },
    dont: {
        type: usageTypes.text,
        items: [
            "Don’t add text, numbers or icons to the notification badge. Use the Badge when a count is needed.",
            "Don’t place more than one notification badge on an element.",
            "Don’t combine it with the badge component."
        ]
    }
} %}

---

## Anatomy

{% contentPageImage {
src: "../../../assets/img/components/notification-badge/anatomy.svg",
alt: "Example of the notification badge anatomy: a filled circle attached to the top-right corner of an icon button.",
variant: "secondary",
width: 308
} %}

{% list {
    type: listTypes.ordered,
    items: [
        "**Notification badge:** A 10px filled circle. It has no text, number or icon.",
        "**Anchor element (not part of the component):** The element the notification badge is attached to, such as an icon button. Review the pattern documentation for component pairing guidance."
    ]
} %}

---

## Variants

### Brand

Use by default on light surfaces and on anchor elements that aren’t brand-coloured. It has the highest emphasis.

{% contentPageImage {
src: "../../../assets/img/components/notification-badge/variants-brand.svg",
alt: "Example of the notification badge in the brand variant.",
width: 200
} %}

### Primary

Use on light surfaces and on brand-coloured anchor elements, where the default variant would clash.

{% contentPageImage {
src: "../../../assets/img/components/notification-badge/variants-primary.svg",
alt: "Example of the notification badge in the primary variant.",
width: 200
} %}

### Alternative

Use when the brand isn’t tied to the interaction or needed for context. Its red colour is a recognisable pattern.

{% contentPageImage {
src: "../../../assets/img/components/notification-badge/variants-alternative.svg",
alt: "Example of the notification badge in the alternative variant.",
width: 200
} %}

### Inverse

Use when accessibility is at risk, for example dark backgrounds or other colour pairings within the anchor element.

{% contentPageImage {
src: "../../../assets/img/components/notification-badge/variants-inverse.svg",
alt: "Example of the notification badge in the inverse variant.",
variant: "inverse",
width: 200
} %}

### Size

#### Single size

The notification badge component size is as small as possible in terms of accessibility.

Consider the size ratio and placement between the anchored element and the notification badge in order to avoid obfuscating information.

{% contentPageImage {
src: "../../../assets/img/components/notification-badge/size.svg",
alt: "The notification badge shown at its single size next to the anchor element.",
width: 321
} %}

---

## Placement

### Anchor element

Anchor the notification badge to the interactive container, not the touch target. The notification badge should always be paired with interactive components.

{% notification {
  type: "information",
  iconName: "info-circle",
  message: "For further information on ideal component pairing, review the [Badges documentation](/patterns/badges/)."
} %}

#### Overlap

{% contentPageImage {
src: "../../../assets/img/components/notification-badge/placement-overlap.svg",
alt: "Notification badge overlapping the top-right corner of an icon button.",
width: 200
} %}

It should always sit on or close to the top right corner when used with predominantly iconographic components.

#### Leading or trailing

{% contentPageImage {
src: "../../../assets/img/components/notification-badge/placement-leading-or-trailing.svg",
alt: "Notification badge placed leading or trailing next to alphanumeric content.",
width: 360
} %}

Trailing or leading placement is ideal when used in conjunction with alphanumeric elements.

---

## Behaviour

Notification badges can be added or removed whenever there is a status update to an element or section of the UI.

{% notification {
  type: "warning",
  iconName: "alert-triangle",
  message: "Don’t use the notification badge with the Bottom navigation component. Read the [Bottom navigation documentation](/components/navigation/bottom-navigation/android/#notification-badge)."
} %}

### Adding a notification badge

A notification badge can be added when relevant information hidden behind an interaction has changed from its default state.

{% contentPageImage {
src: "../../../assets/img/components/notification-badge/behaviour-adding.svg",
alt: "The steps for adding a notification badge to an icon button once filters are applied.",
width: 989
} %}

{% list {
    type: listTypes.ordered,
    items: [
        "The icon button with the filter icon leads to the Filters screen.",
        "The Filters screen is in its default state, with no filters applied.",
        "The Filters screen is updated and filters are applied.",
        "A notification badge is added to the icon button to show that filters have been applied."
    ]
} %}

### Removing a notification badge

A notification badge can be removed when the user interacts directly with the element that displays it, or when they complete the required interaction on the secondary screen.

{% contentPageImage {
src: "../../../assets/img/components/notification-badge/behaviour-removing.svg",
alt: "The steps for removing a notification badge from an icon button once filters are reset.",
width: 989
} %}

{% list {
    type: listTypes.ordered,
    items: [
        "The icon button displays a notification badge.",
        "The Filters screen is showing a custom selection of filters.",
        "The filters are reset to their default state.",
        "The notification badge is removed from the icon button."
    ]
} %}

---

## Content

The notification badge has no content. It doesn’t hold text, numbers or icons, and its size stays the same. To show a numeric value, use the Badge instead.

---

## Examples

### LTR example

Notification badge in a left-to-right layout, positioned on the top-right corner of its anchor element.

{% contentPageImage {
src: "../../../assets/img/components/notification-badge/examples-ltr-fab.svg",
alt: "Notification badge on a floating action button in a left-to-right layout.",
width: 200
} %}

{% contentPageImage {
src: "../../../assets/img/components/notification-badge/examples-ltr-list.svg",
alt: "Notification badge on a list item in a left-to-right layout.",
width: 360
} %}

### RTL example

Notification badge in a right-to-left layout, mirrored to the top-left corner of its anchor element.

{% contentPageImage {
src: "../../../assets/img/components/notification-badge/examples-rtl-fab.svg",
alt: "Notification badge on a floating action button in a right-to-left layout.",
width: 200
} %}

{% contentPageImage {
src: "../../../assets/img/components/notification-badge/examples-rtl-list.svg",
alt: "Notification badge on a list item in a right-to-left layout.",
width: 360
} %}
