/* eslint-disable camelcase */

const CI_TOOLING_DOCS_URL = 'https://webc.pie.design/?path=/docs/contribution-ci-tooling--docs';

const NO_CHANGES_MESSAGE = 'No changed packages found! Please make sure you have added a changeset entry for the packages you would like to snapshot.';

/**
 * Creates a comment for a snapshot release
 * @param {string} actor - The GitHub user who requested the snapshot
 * @param {Array<string>} newTags - The published snapshots, as `name@version`
 * @returns {string} The comment body
 */
const createSnapshotComment = (actor, newTags) => {
    const multiple = newTags.length > 1;

    let body = `@${actor} Your snapshot${multiple ? 's have' : ' has'} been published to npm!\n\nTest the snapshot${multiple ? 's' : ''} by updating your \`package.json\` with the newly-published version${multiple ? 's' : ''}:\n`;

    if (multiple) {
        body += `> [!NOTE]\n> If you have more than one of these packages installed, we suggest using the new snapshots for all of them to help avoid version conflicts.\n\n${newTags.map((tag) => `\`\`\`sh\nyarn up ${tag} --mode=update-lockfile\n\`\`\``).join('\n')}\nThen finally:\n\`\`\`sh\nyarn install\n\`\`\``;
    } else {
        body += `\`\`\`sh\nyarn up ${newTags[0]}\n\`\`\``;
    }

    return body;
};

/**
 * Creates the comment for a snapshot release that failed
 * @param {string} logsUrl - The URL of the workflow run
 * @returns {string} The comment body
 */
const createFailureComment = (logsUrl) => `The build failed, please see the [logs](${logsUrl}) or take a look at the [CI Tooling docs](${CI_TOOLING_DOCS_URL}#snapshot-releases) to make sure your PR meets the requirements.`;

/**
 * Creates the comment for a snapshot release that stopped because some packages are not on npm yet
 * @param {Array<string>} missingPackages - The names of the packages that are not on npm
 * @returns {string} The comment body
 */
const createMissingPackagesComment = (missingPackages) => {
    const packageList = missingPackages.map((name) => `- \`${name}\``).join('\n');
    const subject = missingPackages.length > 1 ? 'these packages are' : 'this package is';

    return `The snapshot was not published, because ${subject} not on npm yet:\n${packageList}\n\nSee [A package is not on npm yet](${CI_TOOLING_DOCS_URL}#a-package-is-not-on-npm-yet) for why this happens and what to do.`;
};

/**
 * Handles an error by creating a comment on the pull request
 * @param {Object} github - The GitHub client
 * @param {Object} context - The context object from actions/github-script
 * @param {number} issueNumber - The pull request number
 * @param {string} message - The error message to be displayed in the comment
 * @param {Error} error - The error object
 */
const handleError = async (github, context, issueNumber, message, error) => {
    console.error(`${message}:`, error);
    await github.rest.issues.createComment({
        issue_number: issueNumber,
        owner: context.repo.owner,
        repo: context.repo.repo,
        body: `${message}:\n\`\`\`\n${error.message || error}\n\`\`\``,
    });
};

module.exports = {
    NO_CHANGES_MESSAGE,
    createFailureComment,
    createMissingPackagesComment,
    createSnapshotComment,
    handleError,
};
