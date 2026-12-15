import fs from 'fs';
import path from 'path';
import findMonorepoRoot from '../utils/find-monorepo-root.js';

/**
 * npm setup: the manual steps that let CI publish a new package with npm trusted publishing.
 * Step 1 happens before the PR that adds the package is merged, step 2 before the first Version Packages PR that includes it is merged.
 */
export const NPM_SETUP_DOCS_URL = 'https://webc.pie.design/?path=/docs/contribution-overview--docs#npm-setup';

export const TRUSTED_PUBLISHER_LABEL = 'npm-trusted-publisher-added';

/** npm removes a new trusted publisher that no publish uses in this time. */
export const TRUSTED_PUBLISHER_EXPIRY_MS = 2 * 24 * 60 * 60 * 1000;

const WORKSPACE_MANIFEST = /^(apps|configs|packages)\/(?!.*node_modules\/).+\/package\.json$/;

/**
 * Finds the public workspace packages among changed files
 * @param {Array<string>} files - Changed file paths, relative to the repository root
 * @returns {Array<{ name: string, manifestPath: string }>} The public packages
 */
export function readPublicPackages (files) {
    const root = findMonorepoRoot();

    return files
        .filter((file) => WORKSPACE_MANIFEST.test(file))
        .map((manifestPath) => ({
            manifestPath,
            manifest: JSON.parse(fs.readFileSync(path.resolve(root, manifestPath), 'utf8')),
        }))
        .filter(({ manifest }) => !manifest.private)
        .map(({ manifestPath, manifest }) => ({ name: manifest.name, manifestPath }));
}

/**
 * Fetches every version of a package that is on npm
 * @param {string} packageName - The package name, for example `@justeattakeaway/pie-button`
 * @returns {Promise<Array<string>>} The versions, or an empty array if the package is not on npm
 */
export async function fetchPublishedVersions (packageName) {
    const response = await fetch(`https://registry.npmjs.org/${packageName.replaceAll('/', '%2F')}`, {
        headers: { Accept: 'application/vnd.npm.install-v1+json' },
    });

    if (response.status === 404) return [];
    if (!response.ok) throw new Error(`npm returned ${response.status} for ${packageName}`);

    const { versions = {} } = await response.json();
    return Object.keys(versions);
}

export const isSnapshotVersion = (version) => version.includes('-snapshot-release-');

/** A version that a release published: not the `0.0.0` first publish and not a snapshot. */
export const isReleaseVersion = (version) => version !== '0.0.0' && !isSnapshotVersion(version);

/**
 * Formats package names as a markdown list
 * @param {Array<string>} lines - The list items
 * @returns {string} The markdown list
 */
export const toMarkdownList = (lines) => lines.map((line) => `- ${line}`).join('\n');
