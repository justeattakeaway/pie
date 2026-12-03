/**
 * Pages that have moved. Each entry produces a small static page at the old URL (`from`)
 * that sends visitors to the new URL (`to`) instead of showing a 404.
 *
 * Paths are relative to the site root and have no leading or trailing slash.
 * Add an entry here whenever a page's permalink changes.
 */
module.exports = [
    { from: 'components/app-bar', to: 'components/navigation-app-bar' },
    { from: 'components/app-bar/android', to: 'components/navigation-app-bar/android' },
    { from: 'components/app-bar/ios', to: 'components/navigation-app-bar/ios-compact' },
    { from: 'components/app-bar/ios-compact', to: 'components/navigation-app-bar/ios-compact' },
    { from: 'components/app-bar/ios-regular', to: 'components/navigation-app-bar/ios-regular' },
    { from: 'components/bottom-navigation', to: 'components/navigation-bottom-navigation' },
    { from: 'components/bottom-navigation/android', to: 'components/navigation-bottom-navigation/android' },
    { from: 'components/bottom-navigation/ios', to: 'components/navigation-bottom-navigation/ios' },
];
