# @justeattakeaway/pie-code-connect

Figma Code Connect templates, configuration files, and utility functions for PIE web components and icons.

**Note**: This package is not intended to be consumed. It provides internal tooling for generating and publishing Code Connect mappings to Figma.

## Overview

This package automates the creation of Figma Code Connect templates that link Figma component designs to their corresponding code implementations. It includes:

- **Template files** - Batch code templates for components (web components, React, and Vue variants) and icons
- **Configuration files** - Metadata and publish configurations for different component families
- **Build scripts** - Node.js tooling that processes template files and generates production-ready Code Connect files
- **Reusable utility functions** - Helpers for reading Figma instance properties, rendering component props, and generating import statements
- **Snapshot tests** - A regression guardrail that captures the Code Connect output for each component and diffs it against a committed baseline

## Component mapping status

The current mapping status for each component (done, work in progress, or upcoming) is tracked in [components-code-connect-status.md](./components-code-connect-status.md). Update this table when a new component mapping is added or an existing one changes state.

## Scripts

### Build

Generate production Code Connect files from source templates:

```bash
yarn build:web    # Generate web component templates
yarn build:react  # Generate React component templates
yarn build:vue    # Generate Vue component templates
```

The build process:
1. Reads source `*.figma.batch.js` template files from the root directory (optionally filtered by `COMPONENT_PREFIX`)
2. Inlines local `require()` calls from utility files
3. Substitutes `process.env` references (e.g., `process.env.FRAMEWORK`) with their literal values
4. Writes the processed output to the `dist/` directory

### Publish

Build and publish Code Connect mappings to Figma:

```bash
yarn publish-components:web     # Publish web component mappings
yarn publish-components:react   # Publish React component mappings
yarn publish-components:vue     # Publish Vue component mappings
yarn publish-components:all     # Publish component mappings for all frameworks

yarn publish-icons:web          # Publish web icon mappings
yarn publish-icons:react        # Publish React icon mappings
yarn publish-icons:vue          # Publish Vue icon mappings
yarn publish-icons:all          # Publish icon mappings for all frameworks

yarn publish:all                # Publish all component and icon mappings for all frameworks
```

These commands build the templates, then use the Figma CLI to publish them using the corresponding configuration file.

#### Development publishing

Two scripts are available for publishing and unpublishing to a temporary `_dev_` label in Figma. This is useful for testing Code Connect changes without affecting the production mappings:

```bash
yarn publish-components:dev     # Build and publish web component mappings to the _dev_ label
yarn unpublish-components:dev   # Unpublish web component mappings from the _dev_ label
```

These commands use `config/figma-dev-components-batch.config.json`, which targets the same `components.figma.batch.json` metadata but publishes under the `_dev_` label. 

Please remember to unpublish when done.

### Snapshot testing

Code Connect component properties can change when a component structure or its nested
components change. These scripts capture the Figma property surface and diff it against
a committed baseline, so unintended changes surface in review instead of Figma.

```bash
yarn snapshot:update                    # Regenerate the baseline for all components
yarn snapshot:update pie-button         # Regenerate the baseline for a single component
yarn snapshot:compare                   # Diff the current output against the baseline, prompting to accept changes
yarn snapshot:compare:ci                # The same comparison, but fails instead of prompting
```

Both commands run `yarn build:react` first, then call `figma connect preview` for every
template listed in `components.figma.batch.json` — the same manifest that
`config/figma-react-components-batch.config.json` publishes from. 
They need `FIGMA_ACCESS_TOKEN` to be set (see
[Publishing Code Connect changes](#publishing-code-connect-changes)): preview reads
component metadata from the Figma API.

Each component currently produces one snapshot file:

- `snapshots/<component>.props.json` - The component's Figma property surface: its
  properties and variants (name, type, options and default), as reported by the API

Code snapshots are temporarily disabled. Exposing nested component properties has
increased the number of possible combinations well beyond the Figma CLI's limit of 500
per component, making partial code comparisons unreliable. Existing `.code.json` files
are retained but are not regenerated or compared. They will be re-enabled when
combination sampling has been addressed.

The props snapshot is named for what it captures rather than for the Figma CLI flag
behind it (`--inspect`).

Snapshots cover the **React** mappings only, via
`config/figma-react-components-batch.config.json`. Icons are excluded.

#### Typical workflow

1. Change a template, a utility function, or a component's props.
2. Run `yarn snapshot:compare`. Each component reports one of three states:

   ```
   pie-divider … ok
   pie-button … CHANGED (props)
   pie-select … CHANGED (props)
   pie-data-table … FAILED
   ```

   `CHANGED` names the checks whose output moved. `FAILED` means the preview itself did
   not complete, and the reason is listed under `--- Errors ---`. The run ends with a
   tally, so nothing has to be counted by hand.
3. Answer `y` at the prompt to rewrite the affected baselines, or `n` to leave them
   alone.
4. Read the change with `git diff snapshots/`, where it can be reviewed and staged
   piece by piece like any other edit. If it was not intended, `git checkout
   snapshots/` and fix the template instead.
5. Commit the updated `snapshots/` files alongside your change, so reviewers can see
   what the change does to the published output.

#### Things worth knowing

- **The manifest decides what is covered, not `dist/`.** Adding a component to
  `components.figma.batch.json` adds it to the baseline automatically. A leftover build
  artefact in `dist/` that the manifest does not list is ignored, and a manifest entry
  that has not been built is reported as a failure rather than passed over in silence.
- **Unreadable properties are reported as failed, not changed.** If the Figma CLI cannot
  read a node's property definitions, the baseline is left alone rather than recording
  an incomplete property surface. Check the token's scopes and its owner's access to
  the Figma file when this happens.
- **Previews are throttled and rate limits retried.** The scripts wait between component
  previews to stay under Figma's API rate limit, and the Figma CLI is preloaded with a
  fetch wrapper that retries `429` responses using `Retry-After` or exponential backoff.
- **Use `snapshot:compare:ci` in any non-interactive context.** The interactive variant
  ends at a prompt and will not fail a build.
- **A diff does not always mean a code change.** Snapshots reflect live Figma state, so
  a designer renaming a variant or adding a property produces one too.

#### Scheduled run and Slack alerts

A scheduled workflow (`.github/workflows/code-connect-snapshot-watchdog.yml`) runs
`snapshot:compare:ci` every day at 06:00 UTC. It can also be triggered manually
from the Actions tab (`workflow_dispatch`).

`snapshot:compare:ci` exits non-zero both when a component's properties have drifted from
their baseline and when the Figma CLI fails to generate a preview, and either condition
raises an alert in the `#alerts-design-system` Slack channel with a link to the failed run.

**Required repository secrets**:

| Secret | Description |
| --- | --- |
| `FIGMA_PLAN_ACCESS_TOKEN` | A Figma Plan Access Token with the `file_content:read`, `file_code_connect:write` and `library_assets:read` permissions. The latter allows the CLI to resolve nested remote components. See [Publishing Code Connect changes](#publishing-code-connect-changes) for how to generate a token. |
| `ALERTS_DESIGN_SYSTEM_SLACK_CHANNEL_ID` | The Slack channel ID. |
| `SLACK_BOT_TOKEN` | The Slack bot token used to post the alert. |

## Adding New Components

To add a new component to the Code Connect mappings:

### 1. Create a template file

Create a new file named `pie-{component-name}.figma.batch.js` in the root directory. This file should:

- Import utility functions from the `utils/` directory (see example below)
- Export a default object with:
  - `example` - A Figma code template (wrapped in `figma.code\`...\``)
  - `imports` - An array of import statements for the component
  - `id` - The kebab-case component ID (e.g., `'pie-button'`)

**Example template structure:**

```javascript
const figma = require('figma');
const createGetInstanceProp = require('./utils/get-instance-prop.js');
const renderProp = require('./utils/render-prop.js');
const getImportStatement = require('./utils/get-import-statement.js');

const getInstanceProp = createGetInstanceProp(figma);
const { componentName, componentNameReact } = figma.batch;
const selectedComponentName = process.env.FRAMEWORK === 'react' ? componentNameReact : componentName;

// PROP MAPPING
const size = getInstanceProp('getEnum', 'Size', {
    Large: 'large',
    Medium: 'medium',
    Small: 'small',
}) || 'medium';
const isDisabled = getInstanceProp('getBoolean', 'Disabled');
const buttonText = getInstanceProp(['Button'], 'getString', 'Label') || 'Click';

// PROP RENDERING
// `renderProp` returns an empty string when a value matches its default, so falsy
// entries are filtered out to keep blank lines out of the generated snippet. The
// join indent matches the four-space offset of `${props}` in the template below.
const props = [
    renderProp('size', size, 'medium'),
    renderProp('disabled', isDisabled, false),
].filter(Boolean).join('\n    ');

// TEMPLATE RENDERING
const template = figma.code`<${selectedComponentName}
    ${props}>
    ${buttonText}
</${selectedComponentName}>`;

export default {
    example: template,
    imports: [getImportStatement(componentName, componentNameReact)],
    id: componentName,
};
```

**Important note about templates**

The code provided in the template files will literally run inside Figma UI, therefore any dependency other than the figma package will not be resolved, what leads to a crash.

We go around this limitation by inlining code. It means that we can import code, so far it is limited to one level deep and external dependencies should not be used.

#### Templates with multiple root elements

A snippet that renders more than one top-level element (for example a nested `Form label` rendered next to the control) is invalid JSX, and the Figma CLI marks every render of it as failed (`Snippet has syntax errors and may not be valid code`). When this can happen, wrap the snippet in a React fragment, **conditionally**:

- Only when `process.env.FRAMEWORK === 'react'`. Web components and Vue accept sibling roots.
- Only when the extra root actually rendered. A nested instance without a Code Connect template produces a placeholder comment, and a single element needs no wrapper.

```javascript
const isReact = process.env.FRAMEWORK === 'react';
const formLabelSnippet = getInstanceTemplate(['Form label']);

const needsFragment = isReact && Boolean(formLabelSnippet);
const fragmentOpen = needsFragment ? '<>\n' : '';
const fragmentClose = needsFragment ? '\n</>' : '';

const template = figma.code`${fragmentOpen}${formLabelSnippet || ''}
<${selectedComponentName}>
</${selectedComponentName}>${fragmentClose}`;
```

See `pie-select.figma.batch.js`, `pie-text-input.figma.batch.js` and `pie-textarea.figma.batch.js` for working examples.

### 2. Update component metadata

Add an entry to `components.figma.batch.json` with:

- `templateFile` - Path to the built (not source) template file in the `dist/` directory (e.g., `"dist/pie-{component-name}.figma.batch.js"`)
- `components` - Array of component metadata objects, each containing:
  - `componentName` - Kebab-case component name (e.g., `'pie-button'`)
  - `componentNameReact` - e.g., `'PieButton'`
  - `source` - GitHub source URL to the component's entry point
  - `url` - Figma design URL (the node where the component is located)
  - Optional custom properties for complex template logic (e.g. Components with multiple component sets and diverging props)

It's common to have multiple Figma component sets related to a single component template. If that is the case, provide another object to the components array, pointing to the url of each Figma component set (see PieModal settings).

**Example:**

```json
{
  "templateFile": "dist/pie-my-component.figma.batch.js",
  "components": [
    {
      "componentName": "pie-my-component",
      "componentNameReact": "PieMyComponent",
      "source": "https://github.com/justeattakeaway/pie/tree/main/packages/components/pie-my-component/src/index.ts",
      "url": "https://www.figma.com/design/.../node-id=123-456"
    }
  ]
}
```

### 3. Build and publish

```bash
yarn publish-components:all
```

### 4. Update the components snapshots (optional)

If a new component template was added, run `yarn snapshot:update pie-{component-name}` to regenerate only that component's baseline, then commit the new props snapshot file.

## Adding New Icons

Before adding or updating any icons settings, ensure the SVG files are present in `packages/tools/pie-icons/src/assets`.

Icons are managed similarly to components but with a key difference: there's no need to create a template file, only adding new data to the respective `batch.json` file, when needed.

There are four categories of icons, each with its own `batch.json` configuration file:
- `icons-standard.figma.batch.json`
- `icons-social.figma.batch.json`
- `icons-payment.figma.batch.json`
- `icons-flags.figma.batch.json`

### Standard and social icons

These icons require updating their respective `batch.json` file. Each icon must be present in the `components` array:

```json
{
  "baseName": "icon-app-order",
  "source": "https://github.com/justeattakeaway/pie/tree/main/packages/tools/pie-icons/src/index.js",
  "url": "https://www.figma.com/design/k7gPJ4MZRUj4nlZK2hL0Op/-Core--Icons--PIE-3-?node-id=18-468"
}
```

- `baseName` - the icon name in lower kebab case
- `source` - does not need to be updated
- `url` - the icon Figma component set URL

### Payment and flags icons

These icons work differently because the Figma components are structured differently - each category has a single Figma component set, so their `batch.json` files do not need to be updated.

The only requirement is that any new icon file is added to `packages/tools/pie-icons/src/assets/payment` or `packages/tools/pie-icons/src/assets/flags`. The file names are used as base names for these icons.

## Publishing icons

```bash
yarn publish-icons:all
```

## Template File Structure

A template file (`*.figma.batch.js`) is a Node.js CommonJS module that defines how to generate code for a Figma component.

### Available properties

- `process.env.FRAMEWORK` - The target framework (`'web'`, `'react'`, or `'vue'`), this is determined by env var set on each of the build scripts
- `figma.selectedInstance` - The Figma component instance currently being processed
- `figma.batch.componentName` - Kebab-case custom element name from the batch configuration (e.g. `'pie-modal'`)
- `figma.batch.componentNameReact` - PascalCase React wrapper name from the batch configuration (e.g. `'PieModal'`)
- `figma.batch.baseName` - Kebab-case icon name (e.g. `'icon-over-16'`). Used by the icon templates in place of the two properties above

Any additional custom properties defined on a component in the batch configuration (e.g. `isSubtle` on PieModal) are also available under `figma.batch`.

### Utility functions

#### `getInstanceProp(pathOrMethod, methodOrFirstArg, ...rest)`

Reads a property value from the selected Figma instance or a nested child instance. This utility function simplifies retrieving nested component instances prop values.

##### Signatures:
- `getInstanceProp(method, propName, ...args)` - Calls a method on the root instance
- `getInstanceProp(path, method, propName, ...args)` - Traverses a path of nested instances, then calls a method

##### Available methods:

These can be the same Figma Code Connect API methods described in https://developers.figma.com/docs/code-connect/template-api/#methods:

- `getEnum(propName, mapping)` - Maps a variant property to a code value
- `getString(propName)` - Reads a text property
- `getBoolean(propName)` - Reads a boolean property
- `getPropertyValue(propName)` - Reads a raw property value

The main difference between the returned value from the original API and this, is that it returns `null` if the property doesn't exist or the instance cannot be found, instead of an error object.

This approach aims to bring convenience, rather than requiring to figure out each time if the returned value is an error or actual value.

#### `getInstanceCode(instance, transform)`

Renders a Figma instance node - obtained via `getInstanceProp('getInstanceSwap', propName)` or from `figma.selectedInstance` children - as a code snippet, optionally transforming the output.

##### Parameters:
- `instance` - The Figma instance node to render
- `transform` (optional) - Either the name of the slot to assign the instance to (e.g. `'icon'`, `'leadingIcon'`), or a function `(code) => string` for cases the slot shorthand cannot express

##### Returns:
The rendered code array, or an empty string when the instance is missing or has no Code Connect mapping.

Always prefer this over calling `executeTemplate()` directly on the instance, so that a missing instance yields an empty string rather than `undefined` leaking into the published snippet.

##### Examples:

```js
// Instance that needs no slot attribute (e.g. pie-icon-button)
const iconInstance = getInstanceProp('getInstanceSwap', 'Replace icon');
const iconCode = getInstanceCode(iconInstance);

// Instance assigned to a named slot - use the component's `@slot` name from `src/index.ts`
const leadingIconInstance = getInstanceProp('getInstanceSwap', 'Replace leading icon');
const leadingIconCode = getInstanceCode(leadingIconInstance, 'leadingIcon');
```

#### `getSlotContent(slotName)`

Retrieves the connected instances for a named slot on the selected Figma instance and returns their rendered template examples as an array.

##### Parameters:
- `slotName` - The name of the slot as defined in the Figma component (e.g. `'Card content'`)

##### Returns:
An array of rendered template examples from each connected instance. Pass the result directly to `figma.code`.

#### `renderProp(propName, value, defaultValue)`

Renders a component prop in web, React or Vue syntax, based on `process.env.FRAMEWORK`.

It automatically omits the prop if its value matches the default, returning an empty
string in that case. This is why rendered props are collected into an array and passed
through `.filter(Boolean)` before being joined — it keeps omitted props from leaving
blank lines in the generated snippet.

## Publishing Code Connect changes

These are the steps to publish Code Connect mappings in local development environment:

1. **Have or set up a Personal Access Token:**

From the file browser (the tab with a "home" icon), click the account menu in the top-left corner and select "Settings".
Select the "Security" tab.
Scroll to the "Personal access tokens" section, then click "Generate" new token.

The token should have the following permissions:
- `file_code_connect:write`
- `file_content:read`
- `library_assets:read` (required to resolve nested remote components)

Copy it and set the `FIGMA_ACCESS_TOKEN` env var with its value.

```bash
# .env, .zshenv or similar
export FIGMA_ACCESS_TOKEN=...
```

2. **Publish:**

Ensure the FIGMA_ACCESS_TOKEN env var is readable before publishing for the first time.

That can be done by running `echo $FIGMA_ACCESS_TOKEN`.

```bash
yarn publish:all
```

Or publish components and icons separately:

```bash
yarn publish-components:all
yarn publish-icons:all
```

The Figma CLI will read the batch metadata, process each template, and publish the mappings to the specified Figma file and components.
