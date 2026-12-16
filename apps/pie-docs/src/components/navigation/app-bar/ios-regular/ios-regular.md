---
eleventyNavigation:
  key: iOS-Regular
  parent: 'App bar'
  order: 4
draft: false
shouldShowContents: true
---

## Dos and Don'ts

{% usage {
    do: {
        type: usageTypes.text,
        items: [
            "Use to display page titles and additional functionality.",
            "Follow native iOS scrolling behaviours.",
            "Always use iOS app bar relevant to the device you're designing for."        ]
    },
    dont: {
        type: usageTypes.text,
        items: [
            "Do not use anywhere other than the top of the screen.",
            "Never break from the app bar component. It is essential to the product architecture."
        ]
    }
} %}

---

## Anatomy

{% contentPageImage {
    src:"../../../../assets/img/components/app-bar/ios-regular/anatomy.png",
    alt: "Anatomy of an app bar in the regular width.",
    width: "854px"
} %}

{% list {
    type: listTypes.ordered,
    items: [
    "**Container:** Provides a filled or transparent background.",
    "**iOS status (native):** Native area of non-design that houses device functionality.",
    "**Leading controls (optional):** Option icon button controls (for example: back, close) to aid navigation.",
    "**Title (optional):** Provides an optional heading for the page content.",
    "**Subtitle (optional):** Provides optional supplementary information.",
    "**Middle controls (optional):** Individual icon buttons or grouped controls to aid navigation.",
    "**Trailing controls (optional):** Up to two icon buttons, or one text button to support user navigation.",
    "**Grabber (only on sheet variant):** Allows users to dismiss or reduce the height of a sheet."
    ]
} %}

---

## Devices

As of November 2026, the App bar - regular is only available for iPhone Duo in the inner - portrait pose.

---

## Variants

### Default

{% contentPageImage {
    src:"../../../../assets/img/components/app-bar/ios-regular/variants-default.png",
    alt: "An app bar in the default variant.",
    width: "669px"
} %}

### Sheet

Blurred app bars can also be used as an option; these allow the background to be partly visible whilst keeping the text fully accessible. These app bars are best used over photos, illustrations, and other strong imagery.

{% contentPageImage {
    src:"../../../../assets/img/components/app-bar/ios-regular/variants-sheet.png",
    alt: "An app bar in the sheet variant.",
    width: "669px"
} %}

---

## Modifiers

### Title

#### Regular

Use as default to provide screen navigation. We must always have a title to ensure screen reading accessibility.

{% contentPageImage {
    src:"../../../../assets/img/components/app-bar/ios-regular/modifiers-title-regular.png",
    alt: "An app bar with a regular title.",
    width: "669px"
} %}

#### Prominent

Use when you need to make a title more prominent.

{% contentPageImage {
    src:"../../../../assets/img/components/app-bar/ios-regular/modifiers-title-prominent.png",
    alt: "An app bar with a prominent title.",
    width: "669px"
} %}

#### Prominent large

Use when you need to make a title with a longer text string more prominent.

{% contentPageImage {
    src:"../../../../assets/img/components/app-bar/ios-regular/modifiers-title-prominent-large.png",
    alt: "An app bar modifier to support a prominent title with a long string of text.",
    width: "600px"
} %}

### Subtitle

You can add subtitle text to the header to provide supplementary information for the user.

{% contentPageImage {
    src:"../../../../assets/img/components/app-bar/ios-regular/modifiers-subtitle.png",
    alt: "An app bar with a subtitle.",
    width: "669px"
} %}

### Leading controls

#### Back

Aligns with native behaviour, allowing users to navigate back to the screen before. We provide an optional label to assist with navigation, this can be turned on or off depending on pillar decisions.

{% contentPageImage {
    src:"../../../../assets/img/components/app-bar/ios-regular/modifiers-leading-controls-back.png",
    alt: "An app bar with a back button as a leading control.",
    width: "669px"
} %}

#### Close

Aligns with native behaviour, allowing users to close the application or view.

{% contentPageImage {
    src:"../../../../assets/img/components/app-bar/ios-regular/modifiers-leading-controls-close.png",
    alt: "An app bar with a close button as a leading control.",
    width: "669px"
} %}

### Middle controls (Default variant only)

#### Icon buttons

Aligns with native behaviour, allowing up to two icon buttons in the middle controls.

{% contentPageImage {
    src:"../../../../assets/img/components/app-bar/ios-regular/modifiers-middle-controls-icon-button.png",
    alt: "An app bar with icon buttons in the middle controls.",
    width: "669px"
} %}

#### Grouped buttons

Aligns with native behaviour, allowing up to three grouped buttons in the middle controls.

{% contentPageImage {
    src:"../../../../assets/img/components/app-bar/ios-regular/modifiers-middle-controls-grouped-buttons.png",
    alt: "An app bar with grouped buttons in the middle controls.",
    width: "669px"
} %}

#### Text buttons

Aligns with native behaviour, allowing a text button in the middle controls.

{% contentPageImage {
    src:"../../../../assets/img/components/app-bar/ios-regular/modifiers-middle-controls-text-buttons.png",
    alt: "An app bar with a text button in the middle controls.",
    width: "669px"
} %}

### Trailing controls (Sheet variant only)

You can use up to two icons in the trailing controls to aid user navigation and provide additional functionality.

{% contentPageImage {
    src:"../../../../assets/img/components/app-bar/ios-regular/modifiers-trailing-controls.png",
    alt: "An app bar with two icon buttons as trailing controls.",
    width: "669px"
} %}

---

## Placement

The [iOS] App bar - Regular appears in the following display configuration:

### Inner display - portrait

{% contentPageImage {
    src:"../../../../assets/img/components/app-bar/ios-regular/placement-inner-display-portrait.png",
    alt: "An example of the app bar placed at the top of the screen.",
    width: "685px"
} %}

---

## Content

### Title

Titles should be used as default, they should always be clear, succinct and provide the relevant content to aid a users navigation of the app.

{% contentPageImage {
    src:"../../../../assets/img/components/app-bar/ios-regular/content-title.png",
    alt: "An app bar with a succinct title.",
    width: "669px"
} %}

### Overflow

#### Title and subtitle text

Text should not go over one line, if it does it will truncate. You should avoid truncation from happening by keeping text succinct and testing any translations across devices. Use alternative titles if translations are too long.

{% contentPageImage {
    src:"../../../../assets/img/components/app-bar/ios-regular/content-overflow-title-subtitle-text.png",
    alt: "An app bar with a long title and secondary text that truncates.",
    width: "669px"
} %}

---

## Behaviours

### Sheet

Sheet is a native iOS navigation pattern that is characterised by a focused workflow appearing from the bottom of the screen, pushing the original view further back.

For more information and animated examples of iOS navigation patterns, please see [PIE's Mobile Design System Playbook](https://docs.google.com/presentation/d/1VY3K6aUHG2tX-EptRe-1Nc6iZoIvl1CB08uv14-QBrI/edit?usp=sharing).

Use sheet patterns when you need to show a multi-step workflow or full screen task.

Sheets are triggered from a clicked element in the default view. Leading icons can be used to navigate and dismiss a sheet view. You can also dismiss sheets by completing the action or task.

{% notification {
  type: "warning",
  message: "Sheet is a native pattern and is different from the Modal (Alert) component. See more information on the [Overlay patterns documentation](/patterns/overlay-patterns/ios-guidance)."
} %}

{% notification {
  type: "information",
  message: "Illustrative example only, not a PIE component."
} %}

{% contentPageImage {
    src:"../../../../assets/img/components/app-bar/ios-regular/behaviours-sheet.png",
    alt: "An example of a native iOS sheet on an iPhone Duo screen in the inner display portrait pose.",
    width: "723px"
} %}

{% usage {
    do: {
        type: usageTypes.text,
        items: [
            "Use sheets for multi-step workflows, full screen tasks, complex or prolonged flows."
         ]
    },
    dont: {
        type: usageTypes.text,
        items: [
            "Do not use sheets for small, focused tasks that closely relate to a specific element - use an iOS bottom sheet for this instead."
        ]
    }
} %}

### Scrolling

When scrolling through the page content the header remains sticky at the top of the screen.We allow the background variant to follow native patterns and use a background blur and opacity.

We also allow app bar headers with prominent text to change to non-prominent text upon scrolling to allow for more space on the screen.

{% notification {
  type: "information",
  message: "Currently only documented for engineering purposes; follows native iOS behaviours."
} %}

{% contentPageImage {
    src:"../../../../assets/img/components/app-bar/ios-regular/behaviour-scrolling.png",
    alt: "An app bar with blur background in the scrolling state and content visible underneath.",
    width: "685px"
} %}

### Overflow menu

Use the native iOS menu component to provide an overflow menu solution. The overflow menu can be activated using the overflow menu icon provided in the trailing controls.

{% contentPageImage {
    src:"../../../../assets/img/components/app-bar/ios-regular/behaviours-overflow-menu.png",
    alt: "An app bar with an overflow menu revealing more options.",
    width: "723px"
} %}

---

## Interactions

### Touch targets

Defines the touch targets of interactive elements across variants.

{% contentPageImage {
    src:"../../../../assets/img/components/app-bar/ios-regular/interactions-touch-targets.png",
    alt: "Anatomy of touch target interactions.",
    width: "790px"
} %}

{% list {
    type: listTypes.ordered,
    items: [
        "**Leading controls:** Navigates to the screen before, closes a sheet stack or opens a menu.",
        "**Middle controls:** Allow for selections within screen.",
        "**Trailing controls:** Closes a sheet stack, confirms an action or opens a menu."
    ]
} %}

---

## Examples

### LTR examples

Here are some examples of [iOS] App bar - Regular in left-to-right context:

{% contentPageImage {
    src:"../../../../assets/img/components/app-bar/ios-regular/examples-ltr.png",
    alt: "An app bar with a back button and regular title in left to right context.",
    width: "685px"
} %}

### RTL examples

Here are some examples of the [iOS] App bar - Regular in a right-to-left context.

{% contentPageImage {
    src:"../../../../assets/img/components/app-bar/ios-regular/examples-rtl.png",
    alt: "An app bar with a back button and regular title in right to left context.",
    width: "685px"
} %}
