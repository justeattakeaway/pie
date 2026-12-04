const figma = require('figma');
const createGetInstanceProp = require('./utils/get-instance-prop.js');
const renderProp = require('./utils/render-prop.js');
const getImportStatement = require('./utils/get-import-statement.js');

const getInstanceProp = createGetInstanceProp(figma);
const { componentName, componentNameReact } = figma.batch;
const selectedComponentName = process.env.FRAMEWORK === 'react' ? componentNameReact : componentName;

// `Type` carries both the shapes and the two star counts, so read the raw value and map it here.
const type = getInstanceProp('getPropertyValue', 'Type');

const variant = {
    Box: 'box',
    Circle: 'circle',
    Pill: 'pill',
    Text: 'text',
    '1 Star': 'star',
    '5 Stars': 'star',
}[type];

const backgroundColor = getInstanceProp('getEnum', 'Colour', {
    Default: 'default',
    Strong: 'strong',
    Subtle: 'subtle',
});

// `stars` only applies to the star variant: 5 Stars renders five, while 1 Star keeps the default of one.
const stars = type === '5 Stars' ? 5 : 1;

const props = [
    renderProp('variant', variant, 'box'),
    renderProp('backgroundColor', backgroundColor, 'default'),
    variant === 'star' ? renderProp('stars', stars, 1) : '',
].filter(Boolean).join('\n    ');

// Define template
const template = figma.code`<${selectedComponentName}
    ${props}>
</${selectedComponentName}>`;

export default {
    example: template,
    imports: [getImportStatement(componentName, componentNameReact)],
    id: componentName,
};
