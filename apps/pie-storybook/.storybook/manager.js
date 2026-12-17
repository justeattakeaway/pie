import * as React from 'react';
import { addons } from 'storybook/manager-api';

// Register the PIE tag web component and the design tokens it relies on so they
// are available inside the Storybook manager (a separate bundle to the preview).
import '@justeattakeaway/pie-webc/components/tag';
import '@justeat/pie-design-tokens/dist/jet.css';

import { getComponentStatus, getStatusVariant } from '../data/component-status-lookup';

const renderLabel = (item) => {
    const status = getComponentStatus(item);
    const variant = getStatusVariant(status);

    // Leave everything else (roots, groups, docs, stories and components without a
    // status) to Storybook's default label rendering.
    if (!variant) {
        return item.name;
    }

    return React.createElement(
        'span',
        { className: 'pie-sb-sidebar-label' },
        React.createElement('span', { className: 'pie-sb-sidebar-label__name' }, item.name),
        React.createElement(
            'pie-tag',
            { className: 'pie-sb-sidebar-label__tag', variant, size: 'small' },
            status,
        ),
    );
};

addons.setConfig({
    sidebar: {
        renderLabel,
    },
});

// PIE design tokens switch theme through `data-color-mode` on <html>, whereas the
// dark-mode addon toggles a `dark` class on <body>. Keep the two in sync.
const syncColorMode = () => {
    const isDark = document.body.classList.contains('dark');
    document.documentElement.setAttribute('data-color-mode', isDark ? 'dark' : 'light');
};

const observeColorMode = () => {
    syncColorMode();

    new MutationObserver(syncColorMode).observe(document.body, {
        attributes: true,
        attributeFilter: ['class'],
    });
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', observeColorMode, { once: true });
} else {
    observeColorMode();
}
