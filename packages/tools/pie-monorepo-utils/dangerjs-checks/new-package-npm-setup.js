import {
    NPM_SETUP_DOCS_URL,
    fetchPublishedVersions,
    isSnapshotVersion,
    readPublicPackages,
    toMarkdownList,
} from './npm-setup.js';

/**
 * Fails until each new public package has a snapshot on npm. A snapshot proves step 1 of the
 * npm setup: the first version is on npm and the snapshot trusted publisher works.
 */
export default async function newPackageNpmSetup ({ danger, fail, flags }) {
    if (flags.isAutomationPR) return;

    const newPackages = readPublicPackages(danger.git.created_files);
    if (newPackages.length === 0) return;

    let notReady;
    try {
        const checked = await Promise.all(newPackages.map(async ({ name }) => ({
            name,
            hasSnapshot: (await fetchPublishedVersions(name)).some(isSnapshotVersion),
        })));
        notReady = checked.filter(({ hasSnapshot }) => !hasSnapshot).map(({ name }) => `\`${name}\``);
    } catch (error) {
        fail(`📦 Could not check the new packages on npm: ${error.message}. Run this check again.`);
        return;
    }

    if (notReady.length === 0) return;

    fail(`📦 These new packages are not set up for npm trusted publishing yet:\n${toMarkdownList(notReady)}\n\n` +
        `Before you merge, do step 1 of the [npm setup](${NPM_SETUP_DOCS_URL}): publish the first version from your machine, add the snapshot trusted publisher, then comment \`/snapit\`. ` +
        'When npm has a snapshot of each package, edit the PR description to run this check again.');
}
