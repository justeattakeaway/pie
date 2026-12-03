/**
 * Pages that have moved. Each entry produces a small static page at the old URL (`from`)
 * that sends visitors to the new URL (`to`) instead of showing a 404.
 *
 * Paths are relative to the site root and have no leading or trailing slash.
 * Add an entry here whenever a page's permalink changes.
 */
module.exports = [
    { from: 'components/app-bar', to: 'components/navigation/app-bar' },
    { from: 'components/app-bar/android', to: 'components/navigation/app-bar/android' },
    { from: 'components/app-bar/ios', to: 'components/navigation/app-bar/ios-compact' },
    { from: 'components/app-bar/ios-compact', to: 'components/navigation/app-bar/ios-compact' },
    { from: 'components/app-bar/ios-regular', to: 'components/navigation/app-bar/ios-regular' },
    { from: 'components/bottom-navigation', to: 'components/navigation/bottom-navigation' },
    { from: 'components/bottom-navigation/android', to: 'components/navigation/bottom-navigation/android' },
    { from: 'components/bottom-navigation/ios', to: 'components/navigation/bottom-navigation/ios' },
    { from: 'components/navigation-app-bar', to: 'components/navigation/app-bar' },
    { from: 'components/navigation-app-bar/android', to: 'components/navigation/app-bar/android' },
    { from: 'components/navigation-app-bar/ios-compact', to: 'components/navigation/app-bar/ios-compact' },
    { from: 'components/navigation-app-bar/ios-regular', to: 'components/navigation/app-bar/ios-regular' },
    { from: 'components/navigation-bottom-navigation', to: 'components/navigation/bottom-navigation' },
    { from: 'components/navigation-bottom-navigation/android', to: 'components/navigation/bottom-navigation/android' },
    { from: 'components/navigation-bottom-navigation/ios', to: 'components/navigation/bottom-navigation/ios' },
    { from: 'components/navigation-vertical', to: 'components/navigation/vertical-navigation' },
    { from: 'components/navigation-vertical/android', to: 'components/navigation/vertical-navigation/android' },
    { from: 'components/navigation-vertical/ios', to: 'components/navigation/vertical-navigation/ios' },
    { from: 'components/navigation-vertical-app-bar', to: 'components/navigation/vertical-app-bar' },
    { from: 'components/navigation-vertical-app-bar/android', to: 'components/navigation/vertical-app-bar/android' },
    { from: 'components/navigation-vertical-app-bar/ios', to: 'components/navigation/vertical-app-bar/ios' },
];
