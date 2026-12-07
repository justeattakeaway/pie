/* eslint-disable camelcase */
import childProcess from 'child_process';
import findMonorepoRoot from '../utils/find-monorepo-root.js';
import {
    NPM_SETUP_DOCS_URL,
    TRUSTED_PUBLISHER_EXPIRY_MS,
    TRUSTED_PUBLISHER_LABEL,
    fetchPublishedVersions,
    isReleaseVersion,
    readPublicPackages,
    toMarkdownList,
} from './npm-setup.js';

const VERSION_PACKAGES_BRANCH = 'changeset-release/main';

/**
 * Finds the author of the merged pull request that added a package
 * @param {Object} api - The GitHub client
 * @param {Object} repository - `owner` and `repo`
 * @param {string} manifestPath - The package's `package.json` path
 * @returns {Promise<string|undefined>} The author's GitHub login
 */
async function findPackageAuthor (api, repository, manifestPath) {
    const [commitSha] = childProcess.execFileSync(
        'git',
        ['log', '--diff-filter=A', '--format=%H', '--reverse', '--', manifestPath],
        { cwd: findMonorepoRoot(), encoding: 'utf8' },
    ).split('\n');

    if (!commitSha) return undefined;

    const { data: pullRequests } = await api.rest.repos.listPullRequestsAssociatedWithCommit({ ...repository, commit_sha: commitSha });
    const pullRequest = pullRequests.find(({ merged_at, user }) => merged_at && user?.type !== 'Bot');

    return pullRequest?.user.login;
}

/**
 * Finds when the trusted publisher label was last added to the pull request
 * @returns {Promise<number|undefined>} The time in milliseconds, or undefined if the label is not on the pull request
 */
async function findLabelledAt (api, repository, pr) {
    if (!pr.labels.some(({ name }) => name === TRUSTED_PUBLISHER_LABEL)) return undefined;

    const events = await api.paginate(api.rest.issues.listEvents, { ...repository, issue_number: pr.number, per_page: 100 });
    const labelledEvent = events.findLast(({ event, label }) => event === 'labeled' && label?.name === TRUSTED_PUBLISHER_LABEL);

    return labelledEvent && Date.parse(labelledEvent.created_at);
}

/**
 * On the Version Packages PR, finds packages that have never been released and assigns their authors.
 * Fails until the trusted publisher label shows that step 2 of the npm setup was done in the last 2 days.
 */
export default async function firstReleaseNpmSetup ({ danger, fail, pr }) {
    if (pr.head.ref !== VERSION_PACKAGES_BRANCH) return;

    const releasedPackages = readPublicPackages(danger.git.modified_files);
    if (releasedPackages.length === 0) return;

    let firstReleases;
    try {
        const checked = await Promise.all(releasedPackages.map(async (releasedPackage) => ({
            ...releasedPackage,
            hasRelease: (await fetchPublishedVersions(releasedPackage.name)).some(isReleaseVersion),
        })));
        firstReleases = checked.filter(({ hasRelease }) => !hasRelease);
    } catch (error) {
        fail(`📦 Could not check the released packages on npm: ${error.message}. Run this check again.`);
        return;
    }

    if (firstReleases.length === 0) return;

    const { api, thisPR } = danger.github;
    const repository = { owner: thisPR.owner, repo: thisPR.repo };

    const authors = await Promise.all(firstReleases.map(({ manifestPath }) => findPackageAuthor(api, repository, manifestPath)));
    const assignees = [...new Set(authors.filter(Boolean))];
    if (assignees.length > 0) {
        await api.rest.issues.addAssignees({ ...repository, issue_number: pr.number, assignees });
    }

    const packageList = toMarkdownList(firstReleases.map(({ name }, index) => (authors[index] ? `\`${name}\` (added by \`${authors[index]}\`)` : `\`${name}\``)));
    const labelledAt = await findLabelledAt(api, repository, pr);

    if (labelledAt === undefined) {
        fail(`📦 This is the first Version Packages PR for:\n${packageList}\n\n` +
            `Before you merge, do step 2 of the [npm setup](${NPM_SETUP_DOCS_URL}): add the \`ci.yml\` trusted publisher, then add the \`${TRUSTED_PUBLISHER_LABEL}\` label. ` +
            'Merge in the next 2 days, because npm removes a new trusted publisher that no publish uses in 2 days.');
        return;
    }

    if (Date.now() - labelledAt > TRUSTED_PUBLISHER_EXPIRY_MS) {
        fail(`📦 The \`${TRUSTED_PUBLISHER_LABEL}\` label was added more than 2 days ago. If you added the \`ci.yml\` trusted publisher before the label, it has expired for:\n${packageList}\n\n` +
            'For each package, find the trusted publisher with `npm trust list <package>`, remove it with `npm trust revoke <package> --id=<id>`, and add it again. ' +
            'Then remove the label and add it again.');
    }
}
