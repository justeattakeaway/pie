/* eslint-disable camelcase */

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
 * Creates a note that lists the packages a snapshot left out because they are not on npm yet
 * @param {Array<string>} skippedPackages - The names of the packages that were not published
 * @returns {string} The note, or an empty string if no packages were left out
 */
const createSkippedPackagesNote = (skippedPackages) => {
    if (skippedPackages.length === 0) {
        return '';
    }

    const packageList = skippedPackages.map((name) => `> - \`${name}\``).join('\n');

    return `> [!WARNING]\n> These packages are not on npm yet, so the snapshot does not include them:\n${packageList}\n>\n> Ask a member of the PIE team to publish the first version of each package, then request the snapshot again.`;
};

/**
 * Creates the pull request comment that reports a snapshot release
 * @param {string} actor - The GitHub user who requested the snapshot
 * @param {Array<string>} newTags - The published snapshots, as `name@version`
 * @param {Array<string>} skippedPackages - The names of the packages that were not published
 * @returns {string} The comment body
 */
const createReportComment = (actor, newTags, skippedPackages) => [
    newTags.length > 0 ? createSnapshotComment(actor, newTags) : NO_CHANGES_MESSAGE,
    createSkippedPackagesNote(skippedPackages),
].filter(Boolean).join('\n\n');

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
    createReportComment,
    handleError,
};
