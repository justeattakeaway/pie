---
eleventyNavigation:
  key: iOS
  parent: 'Vertical navigation'
  order: 3
shouldShowContents: true
---

## Dos and Don'ts

{% usage {
    do: {
        type: usageTypes.text,
        items: [
            "Use a minimum of 3 and a maximum of 5 tabs for navigation across the app.",
            "Make the navigation bar always visible. The exception is when an overlay is opened.",
            "Use a clear visual hierarchy to indicate the currently active destination.",
            "Prefer icon-only item representations in vertical bars, because the fixed width suits icons better than text."
        ]
    },
    dont: {
        type: usageTypes.text,
        items: [
            "Don't change the tabs for a specific user flow. The navigation bar should be consistent across app screens.",
            "Don't use complex icons. Ensure the icons are simple and universally understood to minimise confusion.",
            "Don't place text-only items, segmented controls, or items that switch between symbol and text into the vertical bar. These stay horizontal."
        ]
    }
} %}

---

## Anatomy

{% contentPageImage {
    src:"../../../../assets/img/components/navigation-vertical/ios/anatomy.png",
    alt: "A vertical navigation bar with numbered annotations.",
    width: "182px"
} %}

{% list {
    type: listTypes.ordered,
    items: [
        "**Container:** Provides a Liquid Glass background.",
        "**Tab (selected):** The icon is always filled and is visually distinguished from the inactive ones.",
        "**Selection indicator:** Provides a visual container around the selected tab. This becomes Liquid Glass when interacted with.",
        "**Icon (unselected):** The icon is always filled and is visually distinguished from the active tab.",
        "**Notification badge:** Displays notifications, or counts on navigation items.",
        "**Prominent tab (optional)**: A tab with prominent visual treatment displayed as a separate element in the navigation bar."
    ]
} %}

---

## Devices

As of November 2026, the vertical navigation is only available for iPhone Duo.

---

## Variants

The iOS 27 vertical navigation bar dynamically shifts between Bright and Dim when used above specific content, this is to increase legibility.

{% contentLayout %}
  {% contentItem %}
    <h3>Bright</h3>
    When used above bright or light content and images.
    {% contentPageImage {
        src:"../../../../assets/img/components/navigation-vertical/ios/variants-bright.png",
        alt: "A vertical navigation bar with four tabs in the bright variant.",
        width: "87px"
    } %}
  {% endcontentItem %}
  {% contentItem %}
    <h3>Dim</h3>
    When used above dim or darker content and images.
    {% contentPageImage {
        src:"../../../../assets/img/components/navigation-vertical/ios/variants-dim.png",
        alt: "A vertical navigation bar with four tabs in the dim variant.",
        variant: "inverse",
        width: "84px"
    } %}
  {% endcontentItem %}
{% endcontentLayout %}

---

## Modifiers

### Prominent tab

The prominent tab is an individual tab placed outside the tab group. Only one prominent tab can be displayed at a time.

The prominent tab should only use an icon rather than a text label so it maintains legibility within the constrained width of the vertical bar.

#### Position

In the vertical navigation bar, the prominent tab appears as a separate element detached from the main tab group. Its position follows the vertical bar's top-to-bottom hierarchy.

{% contentLayout %}
  {% contentItem %}
    {% contentPageImage {
        src:"../../../../assets/img/components/navigation-vertical/ios/modifiers-prominent-tab-bright.png",
        alt: "A vertical navigation bar with three tabs and a prominent tab in the bright variant.",
        width: "87px"
    } %}
  {% endcontentItem %}
  {% contentItem %}
    {% contentPageImage {
        src:"../../../../assets/img/components/navigation-vertical/ios/modifiers-prominent-tab-dim.png",
        alt: "A vertical navigation bar with three tabs and a prominent tab in the dim variant.",
        variant: "inverse",
        width: "84px"
    } %}
  {% endcontentItem %}
{% endcontentLayout %}

---

## Content

### Notification badge

Badges appear on top of the icon. They show the number of notifications in a specific tab. The badge will change size depending on the number of digits contained without changing position.

{% notification {
  type: "information",
  message: "There are no editable properties in iOS native badges."
} %}

#### Position

{% contentPageImage {
  src:"../../../../assets/img/components/navigation-vertical/ios/content-notification-position.png",
  alt: "A vertical navigation bar showing a notification badge on a tab and on a prominent tab.",
  width: "87px"
} %}

</br>

#### Character count

- Allow for a maximum of 2 digits.
- A plus (+) sign should be used if the number is higher than 2 digits.

{% notification {
  type: "information",
  message: "Each context and case might require different logic on when to remove the notification badge or the number of digits allowed to display."
} %}

{% contentPageImage {
    src:"../../../../assets/img/components/navigation-vertical/ios/content-notification-character-count.png",
    alt: "A vertical navigation bar showing notification badges with the maximum character count of two digits and a plus sign.",
    width: "87px"
} %}

### Icon

Always use solid icons to ensure the best possible legibility when used with Liquid Glass.

{% contentPageImage {
    src:"../../../../assets/img/components/navigation-vertical/ios/content-icon.png",
    alt: "A vertical navigation bar with legible icons in each tab.",
    width: "87px"
} %}

---

## Placement

{% notification {
  type: "warning",
  message: "**Accessibility consideration:** The Navigation - Vertical component is placed to the edge of the screen. Consider thumb reach when placing primary actions at the top of the vertical bar."
} %}

The vertical bar appears in the following display configurations:

### Outer display - portrait

Bars return to horizontal at the top and bottom.

{% contentPageImage {
    src:"../../../../assets/img/components/navigation-vertical/ios/placement-outer-display-portrait.png",
    alt: "A floating vertical navigation bar positioned on the bottom right side of a mobile screen in the outer display portrait pose.",
    width: "482px"
} %}

### Outer display - landscape

Controls move to the right side of the display. This maximises vertical content space and makes the controls easier to reach with your right thumb.

{% notification {
  type: "information",
  message: "Landscape mode in the outer display is currently disabled on the JET customer app. However, this mode is applied automatically when the user has the picture-in-picture enabled, for example, when the user has a video playing on one half of the screen and an app open on the other half."
} %}

{% contentPageImage {
    src:"../../../../assets/img/components/navigation-vertical/ios/placement-outer-display-landscape.png",
    alt: "A floating vertical navigation bar positioned on the bottom right side of a mobile screen in the outer display landscape pose.",
    width: "694px"
} %}

### Inner display - landscape

Bars remain vertical on the side edge.

{% notification {
  type: "warning",
  message: "**Inner display - portrait doesn’t use vertical controls.** Use the [App bar](/components/navigation/app-bar/) with the [Bottom navigation](/components/navigation/bottom-navigation/) components. This is the only pose where horizontal components are displayed in foldable iOS devices because there is plenty of vertical space for app content."
} %}

{% contentPageImage {
    src:"../../../../assets/img/components/navigation-vertical/ios/placement-inner-display-landscape.png",
    alt: "A floating vertical navigation bar positioned on the bottom right side of a mobile screen in the inner display landscape pose.",
    width: "967px"
} %}

### Split view

When iPhone Duo is open in landscape mode two apps can be opened at the same time. When an app sits on the left side of the display, its controls move to the left edge of the screen.

{% contentPageImage {
    src:"../../../../assets/img/components/navigation-vertical/ios/placement-split-view.png",
    alt: "Split screen mode showing two apps in the inner screen landscape mode. The left side app shows the vertical navigation bar positioned on the bottom left side of a mobile screen and the right side app shows the vertical navigation bar positioned on the bottom right side of a mobile screen.",
    width: "967px"
} %}

---

## Interactions

### Touch targets

Defines the touch targets of interactive elements across variants.

{% contentPageImage {
    src:"../../../../assets/img/components/navigation-vertical/ios/interactions-touch-target.png",
    alt: "A vertical navigation bar showing the touch target areas for each tab.",
    width: "178px"
} %}

{% list {
    type: listTypes.ordered,
    items: [
        "**Active tab:** Navigates to a section in the app."
    ]
} %}

### Selection indicator

The selection indicator lifts from the navigation bar and becomes Liquid Glass when interacted with.

{% contentPageImage {
    src:"../../../../assets/img/components/navigation-vertical/ios/interactions-selection-indicator.png",
    alt: "A vertical navigation bar showing the selection indicator in a tab.",
    width: "108px"
} %}

---

## Interactive states

{% contentLayout %}
  {% contentItem %}
    <h3>Default</h3>
    The colour of the filled icon is dark in a transparent background.
    {% contentPageImage {
        src:"../../../../assets/img/components/navigation-vertical/ios/interactive-states-default.svg",
        alt: "A vertical navigation bar in the default state with a filled icon.",
        width: "200"
    } %}
  {% endcontentItem %}
  {% contentItem %}
    <h3>Active</h3>
    The selection indicator is Liquid Glass with the filled icon using the brand orange colour.
    {% contentPageImage {
        src:"../../../../assets/img/components/navigation-vertical/ios/interactive-states-active.png",
        alt: "A vertical navigation bar showing a tab in the active state with Liquid Glass.",
        width: "108px"
    } %}
  {% endcontentItem %}
  {% contentItem %}
    <h3>Selected</h3>
    The colour of the icon changes and the selection indicator container becomes visible.
    {% contentPageImage {
        src:"../../../../assets/img/components/navigation-vertical/ios/interactive-states-selected.png",
        alt: "A vertical navigation bar showing a tab in the selected state with a filled icon and coloured background.",
        width: "48px"
    } %}
  {% endcontentItem %}
{% endcontentLayout %}

---

## Examples

### LTR examples

Here are some examples of the [iOS] Navigation - Vertical in left-to-right context:

{% contentPageImage {
    src:"../../../../assets/img/components/navigation-vertical/ios/examples-ltr-1.png",
    alt: "An example of the iOS vertical navigation in a left-to-right layout in light mode.",
    width: "482px"
} %}

{% contentPageImage {
    src:"../../../../assets/img/components/navigation-vertical/ios/examples-ltr-2.png",
    alt: "An example of the iOS vertical navigation in a left-to-right layout in dark mode.",
    width: "482px"
} %}

### RTL examples

{% notification {
  type: "warning",
  message: "No changes in RTL. Same as LTR."
} %}
