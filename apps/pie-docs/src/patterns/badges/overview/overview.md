---
eleventyNavigation:
  key: Overview
  parent: 'Badges'
  order: 1
shouldShowContents: true
permalink: patterns/badges/
llmsTxtDescription: When to use the badge and the notification badge, which components each can be paired with, and which colour pairings are ideal, acceptable or should be avoided.
---

## Overview

The badge and the notification badge both draw attention to something on their anchor element, but they have different purposes.

The badge shows how many. It displays a number, such as the items in a basket or the orders in progress, and updates as that number changes. Use it when the count helps users decide what to do.

The notification badge shows that something has changed. It has no text and signals that something is new, updated or active, such as unread notifications or applied filters. Use it when the user’s main goal is to verify status rather than count.

The anchor element gives them their meaning, and the actions users take on it decide when they appear and disappear.

{% contentPageImage {
src: "../../../assets/img/patterns/badges/overview.svg",
alt: "A badge showing a count and a notification badge showing a status, each attached to an icon button.",
width: 728
} %}

---

## Guidelines for usage

Each badge component can be used in different contexts.

The difference is whether the count is relevant to users.

If the number is known and meaningful, use the Badge. If the number isn’t relevant, or you only need to show that something needs attention, use the notification badge.

### Badge: numbered information

Displays a numeric value or count.

{% contentPageImage {
src: "../../../assets/img/patterns/badges/badge-numbered-information.svg",
alt: "Examples of the badge displaying a numeric value or count on its anchor element.",
width: 324
} %}

### Notification badge: updated information

Shows that something is new, updated or active.

{% contentPageImage {
src: "../../../assets/img/patterns/badges/notification-badge-updated-information.svg",
alt: "Examples of the notification badge showing that something is new, updated or active on its anchor element.",
width: 350
} %}

---

## Component pairings

These are the ideal component pairings for the Badge and the Notification badge.

### Notification badge

The notification badge always sits on, or next to, an interactive anchor element. Overlapping works for icon-based elements; inline (leading or trailing) works next to text.

#### Do

{% contentLayout { columns: 3 } %}
  {% contentItem %}
    **Icon button:** Overlapping. Place it on the top-trailing corner of the icon.

    {% usage {
        do: {
            type: usageTypes.image,
            items: [{
                src: "../../../assets/img/patterns/badges/notification-badge-do-icon-button.svg",
                alt: "Notification badge on a icon button.",
                width: 48
            }]
        }
    } %}
  {% endcontentItem %}
  {% contentItem %}
    **FAB:** Overlapping. Centre it on the edge of the button at 45°.

    {% usage {
        do: {
            type: usageTypes.image,
            items: [{
                src: "../../../assets/img/patterns/badges/notification-badge-do-fab.svg",
                alt: "Notification badge on a fab.",
                width: 76
            }]
        }
    } %}
  {% endcontentItem %}
  {% contentItem %}
    **List item:** Inline leading or trailing. Place it before or after the title, centred on the first line.

    {% usage {
        do: {
            type: usageTypes.image,
            items: [{
                src: "../../../assets/img/patterns/badges/notification-badge-do-list-item.svg",
                alt: "Notification badge on a list item.",
                width: 296
            }]
        }
    } %}
  {% endcontentItem %}
  {% contentItem %}
    **Tab:** Leading, trailing or overlapping. Place it on the top-trailing corner of the tab label.

    {% usage {
        do: {
            type: usageTypes.image,
            items: [{
                src: "../../../assets/img/patterns/badges/notification-badge-do-tab.svg",
                alt: "Notification badge on a tab.",
                width: 243
            }]
        }
    } %}
  {% endcontentItem %}
  {% contentItem %}
    **Avatar:** Overlapping. Centre it on the edge of the avatar at 45°.

    {% usage {
        do: {
            type: usageTypes.image,
            items: [{
                src: "../../../assets/img/patterns/badges/notification-badge-do-avatar.svg",
                alt: "Notification badge on a avatar.",
                width: 56
            }]
        }
    } %}
  {% endcontentItem %}
  {% contentItem %}
    **Filter chip:** Overlapping. Place it on the top-trailing corner of the chip.

    {% usage {
        do: {
            type: usageTypes.image,
            items: [{
                src: "../../../assets/img/patterns/badges/notification-badge-do-filter-chip.svg",
                alt: "Notification badge on a filter chip.",
                width: 95,
                variant: "inverse"
            }]
        }
    } %}
  {% endcontentItem %}
{% endcontentLayout %}

#### Avoid pairing with

{% contentLayout { columns: 3 } %}
  {% contentItem %}
    **Button with label:** Don’t add it to a button with a text label. Put the status in the label instead.

    {% usage {
        dont: {
            type: usageTypes.image,
            items: [{
                src: "../../../assets/img/patterns/badges/notification-badge-dont-button-with-label.svg",
                alt: "Notification badge incorrectly paired with button with label.",
                width: 157
            }]
        }
    } %}
  {% endcontentItem %}
  {% contentItem %}
    **Link:** Don’t pair it with links.

    {% usage {
        dont: {
            type: usageTypes.image,
            items: [{
                src: "../../../assets/img/patterns/badges/notification-badge-dont-link.svg",
                alt: "Notification badge incorrectly paired with link.",
                width: 109
            }]
        }
    } %}
  {% endcontentItem %}
  {% contentItem %}
    **Text input:** Don’t pair it with text inputs.

    {% usage {
        dont: {
            type: usageTypes.image,
            items: [{
                src: "../../../assets/img/patterns/badges/notification-badge-dont-text-input.svg",
                alt: "Notification badge incorrectly paired with text input.",
                width: 280
            }]
        }
    } %}
  {% endcontentItem %}
  {% contentItem %}
    **Non-interactive icon:** Don’t use it on icons or images that aren’t interactive.

    {% usage {
        dont: {
            type: usageTypes.image,
            items: [{
                src: "../../../assets/img/patterns/badges/notification-badge-dont-non-interactive-icon.svg",
                alt: "Notification badge incorrectly paired with non interactive icon.",
                width: 40
            }]
        }
    } %}
  {% endcontentItem %}
  {% contentItem %}
    **Both badges:** Don’t show a Badge and a notification badge on the same element.

    {% usage {
        dont: {
            type: usageTypes.image,
            items: [{
                src: "../../../assets/img/patterns/badges/notification-badge-dont-both-badges.svg",
                alt: "Notification badge incorrectly paired with both badges.",
                width: 48
            }]
        }
    } %}
  {% endcontentItem %}
{% endcontentLayout %}

### Badge

The Badge shows a count on, or next to, an interactive anchor element. Overlapping works for icon-based elements; inline trailing works next to text.

#### Do

{% contentLayout { columns: 3 } %}
  {% contentItem %}
    **Tab:** Inline trailing. Use the Tab’s Badge property to show the count after the label.

    {% usage {
        do: {
            type: usageTypes.image,
            items: [{
                src: "../../../assets/img/patterns/badges/badge-do-tab.svg",
                alt: "Badge on a tab.",
                width: 314
            }]
        }
    } %}
  {% endcontentItem %}
  {% contentItem %}
    **Icon button:** Overlapping. Place it on the top-trailing corner of the icon.

    {% usage {
        do: {
            type: usageTypes.image,
            items: [{
                src: "../../../assets/img/patterns/badges/badge-do-icon-button.svg",
                alt: "Badge on a icon button.",
                width: 48
            }]
        }
    } %}
  {% endcontentItem %}
  {% contentItem %}
    **Button with icon:** Overlapping. Place it on the top-trailing corner of the leading icon.

    {% usage {
        do: {
            type: usageTypes.image,
            items: [{
                src: "../../../assets/img/patterns/badges/badge-do-button-with-icon.svg",
                alt: "Badge on a button with icon.",
                width: 194
            }]
        }
    } %}
  {% endcontentItem %}
  {% contentItem %}
    **FAB:** Overlapping. Centre it on the edge of the button at 45°.

    {% usage {
        do: {
            type: usageTypes.image,
            items: [{
                src: "../../../assets/img/patterns/badges/badge-do-fab.svg",
                alt: "Badge on a fab.",
                width: 76
            }]
        }
    } %}
  {% endcontentItem %}
  {% contentItem %}
    **List item:** Inline trailing. Place it at the end of the row, centred vertically.

    {% usage {
        do: {
            type: usageTypes.image,
            items: [{
                src: "../../../assets/img/patterns/badges/badge-do-list-item.svg",
                alt: "Badge on a list item.",
                width: 296
            }]
        }
    } %}
  {% endcontentItem %}
  {% contentItem %}
    **Accordion:** Inline trailing. Place it after the title, centred on the first line.

    {% usage {
        do: {
            type: usageTypes.image,
            items: [{
                src: "../../../assets/img/patterns/badges/badge-do-accordion.svg",
                alt: "Badge on a accordion.",
                width: 296
            }]
        }
    } %}
  {% endcontentItem %}
{% endcontentLayout %}

#### Avoid pairing with

{% contentLayout { columns: 3 } %}
  {% contentItem %}
    **Link:** Don’t pair it with links.

    {% usage {
        dont: {
            type: usageTypes.image,
            items: [{
                src: "../../../assets/img/patterns/badges/badge-dont-link.svg",
                alt: "Badge incorrectly paired with link.",
                width: 115
            }]
        }
    } %}
  {% endcontentItem %}
  {% contentItem %}
    **Text input:** Don’t pair it with text inputs.

    {% usage {
        dont: {
            type: usageTypes.image,
            items: [{
                src: "../../../assets/img/patterns/badges/badge-dont-text-input.svg",
                alt: "Badge incorrectly paired with text input.",
                width: 285
            }]
        }
    } %}
  {% endcontentItem %}
  {% contentItem %}
    **Non-interactive icon:** Don’t use it on icons or images that aren’t interactive.

    {% usage {
        dont: {
            type: usageTypes.image,
            items: [{
                src: "../../../assets/img/patterns/badges/badge-dont-non-interactive-icon.svg",
                alt: "Badge incorrectly paired with non interactive icon.",
                width: 42
            }]
        }
    } %}
  {% endcontentItem %}
  {% contentItem %}
    **Both badges:** Don’t show a Badge and a notification badge on the same element.

    {% usage {
        dont: {
            type: usageTypes.image,
            items: [{
                src: "../../../assets/img/patterns/badges/badge-dont-both-badges.svg",
                alt: "Badge incorrectly paired with both badges.",
                width: 48
            }]
        }
    } %}
  {% endcontentItem %}
{% endcontentLayout %}

---

## Colour pairings

### Ideal colour pairings

The notification badge colour is not part of the palette of the anchor element. And placement is not essential for the notification badge to be distinguished.

{% contentPageImage {
src: "../../../assets/img/patterns/badges/ideal-colour-pairings.svg",
alt: "Examples of ideal colour pairings, where the notification badge colour is not part of the anchor element palette.",
width: 368
} %}

### Acceptable colour pairings

The notification badge colour matches with the anchor element palette. These examples work because of the placement of the notification badge.

{% contentPageImage {
src: "../../../assets/img/patterns/badges/acceptable-colour-pairings.svg",
alt: "Examples of acceptable colour pairings, where the notification badge colour matches the anchor element palette.",
width: 368
} %}

### Avoid these colour pairings

Always check badge and anchor colour contrast. Alternative on a dark background fails accessibility requirements, and the other types can blend into anchors of a similar colour.

{% contentPageImage {
src: "../../../assets/img/patterns/badges/avoid-colour-pairings.svg",
alt: "Examples of colour pairings to avoid, where the badge and anchor colour contrast is too low.",
width: 368
} %}
