---
eleventyNavigation:
    key: Android
    parent: Dropdown
    order: 3
shouldShowContents: true
---

## Dos and Don'ts

{% usage {
    do: {
        type: usageTypes.text,
        items: [
            "Use them mainly to perform actions, and for searching or filtering content.",
            "Use them when screen real estate is limited.",
            "Use clear labels."
        ]
    },
    dont: {
        type: usageTypes.text,
        items: [
            "If most of your experience is form-based or frequently used on mobile platforms, use [Select Input](/components/select-input/) instead.",
            "Don't use Dropdowns when there are fewer than three options. Use [Radio Buttons](/components/radio/) instead."
        ]
    }
} %}

---

## Anatomy

{% contentPageImage {
    src:"../../../assets/img/components/dropdown/android/anatomy.svg",
    alt: "Annotated diagram of a dropdown component showing its main parts: form label, dropdown field, leading icon, placeholder/selection, chevron icon, clear icon, and assistive text.",
    width: 480
} %}

{% list {
    type: listTypes.ordered,
    items: [
        "**Form label (Optional):** The [form label](/components/form-label/) provides a clear and concise information to describe the contents of the field.",
        "**Dropdown field:** Acts as the main interactive area of the component, where the user's selection and controls for the Dropdown live.",
        "**Leading icon:** Visually supports the options.",
        "**Placeholder/Selection:** Indicates the placeholder text or option selected by the user.",
        "**Chevron icon:** Used to indicate there is additional content revealed when interacting with the dropdown.",
        "**Clear icon (Optional):** Appears upon user selection, and clears the selection when clicked.",
        "**Assistive text (Optional):** The [assistive text](/components/assistive-text/) provides additional instructional information, as well as error and success messages."
    ]
} %}

{% contentPageImage {
    src:"../../../assets/img/components/dropdown/android/anatomy-2.svg",
    alt: "Annotated diagram showing a single select dropdown with a check icon on the selected option, and a multi select dropdown with a chip, checkboxes, and a scrollbar. Numbers 8 to 14 indicate the placeholder/selection, multi-select chip, dropdown popover, option, checkbox, check icon, and scrollbar.",
    width: 817
} %}

{% list {
    type: listTypes.ordered,
    start: 8,
    items: [
        "**Placeholder/Selection:** Indicates the placeholder text or option selected by the user.",
        "**Multi-select chip:** Used to indicate the number of selected items in all multiple selection variants.",
        "**Dropdown popover:** Contains a list of selectable options for the user to choose from.",
        "**Option:** These represent the available selections that the user can choose from.",
        "**Checkbox (Optional):** Allows users to select options in all multiple selection variants, and used to indicate that an option has been selected.",
        "**Check icon:** Used to indicate that an option has been selected for single selection variants.",
        "**Scrollbar (Optional):** Allows users to scroll through the content when there are more options than can be displayed in a single view."
    ]
} %}

---

## Variants

### Single select

The single select variant allows users to select a single option from a list.

{% contentPageImage {
    src:"../../../assets/img/components/dropdown/android/variants-single-select.svg",
    alt: "A single select dropdown with its popover open, showing Option 1 selected with a check icon.",
    width: 280
} %}

### Multi select

The multi select variant allows users to select one or more options from a list.

{% contentPageImage {
    src:"../../../assets/img/components/dropdown/android/variants-multi-select.svg",
    alt: "A multi select dropdown with its popover open, showing a chip reading '1 selected' and Option 1 checked.",
    width: 280
} %}

---

## Modifiers

### Field

#### Type

**Placeholder**

Placeholder text should not contain crucial information, and should only be displayed if beneficial to the user. Placeholder text disappears after the user has selected an option.

{% contentPageImage {
    src:"../../../assets/img/components/dropdown/android/modifiers-type-placeholder.svg",
    alt: "An expanded dropdown showing placeholder text in the field and a list of options in the popover.",
    width: 880
} %}

**Filled**

The user's selection is always displayed in the field for both single and multi select.

{% contentPageImage {
    src:"../../../assets/img/components/dropdown/android/modifiers-type-filled-1.svg",
    alt: "A single select dropdown with the selected option displayed in the field.",
    width: 580
} %}

{% contentPageImage {
    src:"../../../assets/img/components/dropdown/android/modifiers-type-filled-2.svg",
    alt: "A multi select dropdown with a chip reading '1 selected' in the field, alongside the same dropdown expanded with Option 1 checked.",
    width: 580
} %}

#### Form label

You can remove the label in situations where the dropdown's purpose is already clear and there are contextual clues.

{% notification {
    type: "warning",
    message: "The label of a Dropdown is an important piece of information that helps users understand its purpose. Please make sure you only remove the label when the component is set in a clear and obvious context."
} %}

{% contentPageImage {
    src:"../../../assets/img/components/dropdown/android/modifiers-field-form-label.svg",
    alt: "Two dropdown components side by side: one with a visible form label and one without.",
    width: 256
} %}

#### Assistive text

Use the assistive text modifier to provide additional information which can help the user figure out the option they need to select.

{% notification {
    type: "information",
    message: "The assistive text is always provided in the error state to inform the user how to fix the error."
} %}

{% contentPageImage {
    src:"../../../assets/img/components/dropdown/android/modifiers-field-assistive-text.svg",
    alt: "A dropdown component with assistive text displayed below the field.",
    width: 256
} %}

#### Leading icon

A leading icon can be added to visually support the input, and is persistent.

{% notification {
    type: "warning",
    message: "The use of leading icons should be carefully considered due to the available space within the component and the complexity."
} %}

{% contentPageImage {
    src:"../../../assets/img/components/dropdown/android/modifiers-field-leading-icon.svg",
    alt: "A dropdown component with a leading icon displayed before the selection.",
    width: 696
} %}

### Popover

#### Secondary text

Supporting secondary text is available for additional information that provides value to the user. If secondary text is used, it will be applied to all option items.

{% contentPageImage {
    src:"../../../assets/img/components/dropdown/android/modifiers-popover-secondary-text.svg",
    alt: "A dropdown popover where each option displays primary and secondary text.",
    width: 892
} %}

#### Leading icon

A leading icon can be added to visually support the options, and is persistent.

{% contentPageImage {
    src:"../../../assets/img/components/dropdown/android/modifiers-popover-leading-icon.svg",
    alt: "A dropdown popover where each option displays a leading icon.",
    width: 892
} %}

---

## Sizes

### Height

Use a consistent dropdown height when it is being used alongside other components on the same page.

{% contentLayout %}
  {% contentItem %}
    <h3>Small</h3>
    <p>Use when there isn't enough vertical space for the default dropdown size.</p>
    {% contentPageImage {
      src: "../../../assets/img/components/dropdown/android/sizes-height-small.svg",
      width: 256,
      alt: "A small dropdown component with a label and placeholder text."
    } %}
  {% endcontentItem %}
  {% contentItem %}
    <h3>Medium</h3>
    <p>Default size and should be used whenever possible.</p>
    {% contentPageImage {
      src: "../../../assets/img/components/dropdown/android/sizes-height-medium.svg",
      width: 256,
      alt: "A medium dropdown component with a label and placeholder text."
    } %}
  {% endcontentItem %}
{% endcontentLayout %}

### Large

Choose this size when there is a lot of space to work with.

{% contentPageImage {
    src:"../../../assets/img/components/dropdown/android/sizes-height-large.svg",
    alt: "A large dropdown component with a label and placeholder text.",
    width: 320
} %}

### Width

The dropdown width is flexible, and the options popover matches the width of the field.

{% contentPageImage {
    src:"../../../assets/img/components/dropdown/android/sizes-width.svg",
    alt: "A wide dropdown component with its popover open, showing the popover matching the width of the field.",
    width: 504
} %}

---

## Content

### Placeholder

Use clear placeholder text for the dropdown so that users understand the purpose.

{% contentPageImage {
    src:"../../../assets/img/components/dropdown/android/content-placeholder.svg",
    alt: "A dropdown component with the label 'Restaurant locations', the placeholder 'Select countries', and an open popover listing countries.",
    width: 256
} %}

### Options

#### Primary text

Describe the dropdown option succinctly, ideally within one line of text.

We recommend presenting the options in alphabetical order.

{% contentPageImage {
    src:"../../../assets/img/components/dropdown/android/content-options-primary-text.svg",
    alt: "A dropdown popover listing options in alphabetical order, each described within one line of text.",
    width: 280
} %}

#### Secondary text

Provides additional detail if required, aiming to be contained within two lines.

{% contentPageImage {
    src:"../../../assets/img/components/dropdown/android/content-options-secondary-text.svg",
    alt: "A dropdown popover where each option shows primary text with secondary text below it.",
    width: 280
} %}

---

## Overflow

### Field

#### String

If the placeholder string or single selection string exceeds the available horizontal width of the field, the string will truncate.

{% contentLayout %}
  {% contentItem %}
    {% contentPageImage {
      src: "../../../assets/img/components/dropdown/android/overflow-field-string-1.svg",
      width: 256,
      alt: "A dropdown field with truncated placeholder text."
    } %}
  {% endcontentItem %}
  {% contentItem %}
    {% contentPageImage {
      src: "../../../assets/img/components/dropdown/android/overflow-field-string-2.svg",
      width: 256,
      alt: "A dropdown field with truncated selection text."
    } %}
  {% endcontentItem %}
{% endcontentLayout %}

#### Chip

If the chip's label exceeds the available width, the clear icon is given priority and the label is truncated.

{% contentPageImage {
    src:"../../../assets/img/components/dropdown/android/overflow-field-chip.svg",
    alt: "A multi select dropdown field where the chip label is truncated and the clear icon is prioritised.",
    width: 256
} %}

### Popover

#### String

If the primary or secondary option string exceeds the available horizontal width of the popover, the string will wrap onto a new line.

{% contentLayout %}
  {% contentItem %}
    {% contentPageImage {
      src: "../../../assets/img/components/dropdown/android/overflow-popover-string-1.svg",
      width: 280,
      alt: "A dropdown popover where a long primary option label wraps onto a second line."
    } %}
  {% endcontentItem %}
  {% contentItem %}
    {% contentPageImage {
      src: "../../../assets/img/components/dropdown/android/overflow-popover-string-2.svg",
      width: 280,
      alt: "A dropdown popover where a long secondary option label wraps onto a second line."
    } %}
  {% endcontentItem %}
{% endcontentLayout %}

#### Option quantity

If the quantity of options exceeds 5, the popover will increase in height to show the first 5 1/2 options, with the height being depicted by the content.

{% contentLayout %}
  {% contentItem %}
    {% contentPageImage {
      src: "../../../assets/img/components/dropdown/android/overflow-popover-option-quantity-1.svg",
      width: 280,
      alt: "A dropdown popover showing the first five and a half options with a scrollbar."
    } %}
  {% endcontentItem %}
  {% contentItem %}
    {% contentPageImage {
      src: "../../../assets/img/components/dropdown/android/overflow-popover-option-quantity-2.svg",
      width: 280,
      alt: "A multi select dropdown popover showing the first five and a half options with a scrollbar."
    } %}
  {% endcontentItem %}
{% endcontentLayout %}

---

## Behaviours

### Universal

#### Loading

If the options list doesn't populate automatically, the loading state can be applied whilst the options are populating.

{% contentPageImage {
    src:"../../../assets/img/components/dropdown/android/behaviours-loading.svg",
    alt: "Two dropdown fields side by side: one expanded showing a spinner with 'Loading results...', and one expanded showing a list of options.",
    width: 592
} %}

### Single select

#### Making a selection

Users can select a single option from the popover list and the popover will close once the user has made a selection. The selected option will be indicated within the popover, and the selection displayed within the field.

{% contentPageImage {
    src:"../../../assets/img/components/dropdown/android/behaviours-single-select-making-a-selection.svg",
    alt: "A single select dropdown expanded, showing the selected option indicated with a check icon in the popover and displayed in the field.",
    width: 904
} %}

#### Removing selections

The user can remove the selection by tapping the clear icon within the field.

{% notification {
    type: "information",
    message: "The current selection cannot be removed by tapping on the selected option within the popover."
} %}

{% contentPageImage {
    src:"../../../assets/img/components/dropdown/android/behaviours-single-select-removing-selections.svg",
    alt: "A single select dropdown where the selection is removed using the clear icon in the field.",
    width: 592
} %}

#### Preselection

A preselection can be made by default if the dropdown always requires an input. In this case, the first option is preselected by default and remains selected until the user manually chooses a different option. The clear functionality is additionally removed to ensure a selection is always present.

{% contentPageImage {
    src:"../../../assets/img/components/dropdown/android/behaviours-single-select-preselection.svg",
    alt: "Two single select dropdowns: one closed showing the preselected first option, and one expanded with the first option selected.",
    width: 580
} %}

### Multi select

#### Making a selection

Users can select one or more options from the popover list and the popover will remain open whilst the user is making selections. All selected options will be indicated within the popover, and the chip will dynamically display the number of selections.

{% contentPageImage {
    src:"../../../assets/img/components/dropdown/android/behaviours-multi-select-making-a-selection-1.svg",
    alt: "A multi select dropdown expanded, showing multiple options selected with checkboxes and a chip displaying the number of selections.",
    width: 904
} %}

Selected options shift to the top of the popover list in alphanumeric order if the popover is reopened post selection.

{% contentPageImage {
    src:"../../../assets/img/components/dropdown/android/behaviours-multi-select-making-a-selection-2.svg",
    alt: "A multi select dropdown expanded, showing selected options shifted to the top of the popover list.",
    width: 904
} %}

#### Removing selections

The user has two options to remove selections. They can either deselect individual options via the popover by tapping on the desired option, or batch remove all selections using the chip in the field.

{% contentPageImage {
    src:"../../../assets/img/components/dropdown/android/behaviours-multi-select-removing-selections.svg",
    alt: "A multi select dropdown showing individual options deselected and all selections removed using the chip.",
    width: 592
} %}

---

## Interactions

### Collapsed

The interactions for both the single and multi select are the same in the collapsed state.

{% contentPageImage {
    src:"../../../assets/img/components/dropdown/android/interactions-collapsed.svg",
    alt: "A collapsed dropdown with the chevron icon highlighted to show where the popover is opened.",
    width: 336
} %}

{% list {
    type: listTypes.ordered,
    items: [
        "**Opens the popover:** A popover list will appear underneath."
    ]
} %}

### Expanded - single select

{% contentPageImage {
    src:"../../../assets/img/components/dropdown/android/interactions-expanded-single-select.svg",
    alt: "An expanded single select dropdown with the chevron, clear icon, and popover highlighted and numbered."
} %}

{% list {
    type: listTypes.ordered,
    items: [
        "**Close the popover:** A popover list will disappear from underneath.",
        "**Selects option and closes the popover:** Selection made, and the popover list will disappear from underneath.",
        "**Deselects option:** Selection removed."
    ]
} %}

### Expanded - multi select

{% contentPageImage {
    src:"../../../assets/img/components/dropdown/android/interactions-expanded-multi-select.svg",
    alt: "An expanded multi select dropdown with the chip and popover highlighted and numbered."
} %}

{% list {
    type: listTypes.ordered,
    items: [
        "**Close the popover:** A popover list will disappear from underneath.",
        "**Selects or deselects option:** Selection made.",
        "**Deselects all options:** All selections removed."
    ]
} %}

---

## States

### Popover

#### Unselected

By default all options are unselected.

{% contentLayout %}
  {% contentItem %}
    {% contentPageImage {
      src: "../../../assets/img/components/dropdown/android/states-unselected-1.svg",
      width: 280,
      alt: "A single select dropdown popover with two unselected options."
    } %}
  {% endcontentItem %}
  {% contentItem %}
    {% contentPageImage {
      src: "../../../assets/img/components/dropdown/android/states-unselected-2.svg",
      width: 280,
      alt: "A multi select dropdown popover with two unselected options, each with an empty checkbox."
    } %}
  {% endcontentItem %}
{% endcontentLayout %}

#### Selected

How many options that can be selected by the user is determined by whether the single or multi select variant is in use.

{% contentLayout %}
  {% contentItem %}
    {% contentPageImage {
      src: "../../../assets/img/components/dropdown/android/states-selected-1.svg",
      width: 280,
      alt: "A single select dropdown popover with the selected option in bold and marked with a check icon."
    } %}
  {% endcontentItem %}
  {% contentItem %}
    {% contentPageImage {
      src: "../../../assets/img/components/dropdown/android/states-selected-2.svg",
      width: 280,
      alt: "A multi select dropdown popover with one option checked and one unchecked."
    } %}
  {% endcontentItem %}
{% endcontentLayout %}

---

## Interactive states

### Field

{% contentLayout %}
  {% contentItem %}
    <h4>Default</h4>
    {% contentPageImage {
      src: "../../../assets/img/components/dropdown/android/interactive-states-field-default.svg",
      width: 256,
      alt: "A dropdown field in its default state."
    } %}
  {% endcontentItem %}
  {% contentItem %}
    <h4>Active</h4>
    {% contentPageImage {
      src: "../../../assets/img/components/dropdown/android/interactive-states-field-active.svg",
      width: 256,
      alt: "A dropdown field in its active state."
    } %}
  {% endcontentItem %}
{% endcontentLayout %}

{% contentLayout %}
  {% contentItem %}
    <h4>Disabled</h4>
    {% contentPageImage {
      src: "../../../assets/img/components/dropdown/android/interactive-states-field-disabled.svg",
      width: 256,
      alt: "A dropdown field in its disabled state.",
      variant: "secondary"
    } %}
  {% endcontentItem %}
  {% contentItem %}
    <h4>Error</h4>
    {% contentPageImage {
      src: "../../../assets/img/components/dropdown/android/interactive-states-field-error.svg",
      width: 256,
      alt: "A dropdown field in its error state with error assistive text."
    } %}
  {% endcontentItem %}
{% endcontentLayout %}

### Popover

{% contentLayout %}
  {% contentItem %}
    <h4>Default</h4>
    {% contentPageImage {
      src: "../../../assets/img/components/dropdown/android/interactive-states-popover-default.svg",
      width: 448,
      alt: "Single select and multi select dropdown popovers in their default state."
    } %}
  {% endcontentItem %}
  {% contentItem %}
    <h4>Active</h4>
    {% contentPageImage {
      src: "../../../assets/img/components/dropdown/android/interactive-states-popover-active.svg",
      width: 448,
      alt: "Single select and multi select dropdown popovers with the first option highlighted."
    } %}
  {% endcontentItem %}
{% endcontentLayout %}

{% contentLayout %}
  {% contentItem %}
    <h4>Disabled</h4>
    {% contentPageImage {
      src: "../../../assets/img/components/dropdown/android/interactive-states-popover-disabled.svg",
      width: 448,
      alt: "Single select and multi select dropdown popovers with the first option disabled."
    } %}
  {% endcontentItem %}
{% endcontentLayout %}

---

## Examples

### LTR examples

Here are some examples of dropdowns in left-to-right context:

{% contentPageImage {
    src:"../../../assets/img/components/dropdown/android/examples-ltr-1.svg",
    alt: "A closed multi select dropdown labelled 'Delivery areas' with a leading pin icon and a chip reading '5 selected'.",
    width: 320
} %}

{% contentPageImage {
    src:"../../../assets/img/components/dropdown/android/examples-ltr-2.svg",
    alt: "A closed single select dropdown labelled 'Sort by' showing the selection 'Best match', and the same dropdown expanded with a list of sort options.",
    width: 280
} %}

### RTL examples

Here are some examples of dropdowns in right-to-left context:

{% contentPageImage {
    src:"../../../assets/img/components/dropdown/android/examples-rtl-1.svg",
    alt: "A closed multi select dropdown in right-to-left layout with a chip reading '5 selected' and a leading pin icon.",
    width: 320
} %}

{% contentPageImage {
    src:"../../../assets/img/components/dropdown/android/examples-rtl-2.svg",
    alt: "A closed single select dropdown in right-to-left layout showing a Hebrew selection, and the same dropdown expanded with Hebrew sort options.",
    width: 276
} %}
