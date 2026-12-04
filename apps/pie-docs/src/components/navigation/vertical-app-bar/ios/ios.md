---
eleventyNavigation:
  key: iOS
  parent: 'Vertical app bar'
  order: 3
shouldShowContents: true
---

## Dos and Don'ts

{% usage {
    do: {
        type: usageTypes.text,
        items: [
            "Reserve the top of the vertical axis for primary navigation controls, such as Back or Close.",
            "Follow native iOS placement of the app bar and scrolling behaviours.",
            "Always use iOS app bar component relevant to the device you’re designing for.",
            "Keep controls in consistent relative positions across device poses, so users do not have to relearn where actions live."
        ]
    },
    dont: {
        type: usageTypes.text,
        items: [
            "Don't use text-only items in the vertical bar. These stay in the horizontal bar.",
            "Don't manually re-axis controls. Keep items associated with their containers and let the system handle placement.",
            "Never detach or break the app bar component - it is essential to the product architecture."
        ]
    }
} %}

---

## Anatomy

{% contentPageImage {
    src:"../../../../assets/img/components/navigation-vertical-app-bar/ios/anatomy.png",
    alt: "A vertical app bar with numbered annotations.",
    width: "419px"
} %}

{% list {
    type: listTypes.ordered,
    items: [
        "**Outer camera:** Native area of non-design that houses the camera in the outer screen in the portrait pose.",
        "**iOS Status bar (Native):** Native element that displays device current information.",
        "**Container:** Provides a background fill with Liquid Glass material.",
        "**Item controls:** Option to display the controls in the same container.",
        "**Notification badge:** Displays notifications, or counts on navigation items.",
        "**Item button controls**: Option to display the controls as individual items."
    ]
} %}

---

## Devices

As of November 2026, the vertical app bar is only available for iPhone Duo.

---

## Modifiers

### Type

Modifies the UI of the app bar controls.

#### Bar items

Vertical controls are grouped in the same container.

{% contentPageImage {
  src:"../../../../assets/img/components/navigation-vertical-app-bar/ios/modifiers-type-bar.png",
  alt: "A vertical app bar showing the outer camera placement, status and grouped controls.",
  width: "88px"
} %}

#### Button items

Vertical controls are displayed as individual items.

{% contentPageImage {
  src:"../../../../assets/img/components/navigation-vertical-app-bar/ios/modifiers-type-buttons.png",
  alt: "A vertical app bar showing the outer camera placement, status and item as individual controls.",
  width: "88px"
} %}

### Screen

Modifies the app bar component according to the screen pose.

#### Outer screen - portrait

App bar elements are displayed together with the outer camera.

{% contentPageImage {
  src:"../../../../assets/img/components/navigation-vertical-app-bar/ios/modifiers-screen-outer-portrait.png",
  alt: "A vertical app bar showing the outer camera placement, status and item as individual controls in the outer screen pose.",
  width: "88px"
} %}

#### Inner screen - landscape

App bar elements are displayed with top padding and no camera visuals.

{% contentPageImage {
  src:"../../../../assets/img/components/navigation-vertical-app-bar/ios/modifiers-screen-inner-landscape.png",
  alt: "A vertical app bar showing the status and item as individual controls.",
  width: "88px"
} %}

---

## Placement

The vertical app bar appears in the following display configurations:

### Outer display - portrait

{% contentPageImage {
    src:"../../../../assets/img/components/navigation-vertical-app-bar/ios/placement-outer-portrait.png",
    alt: "A vertical app bar positioned on the top right side of a mobile screen in the outer display in portrait pose.",
    width: "482px"
} %}

### Inner display - landscape

{% notification {
  type: "warning",
  message: "**Vertical controls are not used on the inner display when on portrait mode.** Use the Navigation - App bar with the Navigation - Bottom navigation components. This is the only pose where horizontal components are displayed in foldable iOS devices because there is plenty of vertical space for app content."
} %}

{% contentPageImage {
    src:"../../../../assets/img/components/navigation-vertical-app-bar/ios/placement-inner-landscape.png",
    alt: "A vertical app bar positioned on the top right side of a mobile screen in the inner display landscape pose.",
    width: "967px"
} %}

---

## Interactions

### Touch targets

Defines the touch targets of interactive elements across variants.

{% contentPageImage {
    src:"../../../../assets/img/components/navigation-vertical-app-bar/ios/interactions-touch-target.png",
    alt: "A vertical app bar showing the touch target areas for each tab.",
    width: "167px"
} %}

{% list {
    type: listTypes.ordered,
    items: [
        "**Active tab:** Touch target area."
    ]
} %}

---

## Examples

### LTR examples

Here are some examples of the [iOS] Navigation - Vertical app bar in left-to-right context:

{% contentPageImage {
    src:"../../../../assets/img/components/navigation-vertical-app-bar/ios/examples-ltr-1.png",
    alt: "An example of the iOS vertical app bar in a left-to-right layout.",
    width: "482px"
} %}

{% contentPageImage {
    src:"../../../../assets/img/components/navigation-vertical-app-bar/ios/examples-ltr-2.png",
    alt: "An example of the iOS vertical app bar in a left-to-right layout.",
    width: "482px"
} %}

### RTL examples

{% notification {
  type: "warning",
  message: "No changes in RTL. Same as LTR."
} %}
