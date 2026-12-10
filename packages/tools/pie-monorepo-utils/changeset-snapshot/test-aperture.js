/* eslint-disable camelcase */
const { NO_CHANGES_MESSAGE, createSnapshotComment, handleError } = require('./utils');

/**
 * Reports a `/test-aperture` snapshot release on its pull request, then starts the PIE Aperture tests
 * @param {Object} clients - `github` and `context` from actions/github-script
 * @param {Object} snapshot - The snapshot release
 * @param {number} snapshot.prNumber - The pull request number
 * @param {string} snapshot.actor - The GitHub user who requested the snapshot
 * @param {string} snapshot.branch - The pull request branch
 * @param {Array<string>} snapshot.newTags - The published snapshots, as `name@version`
 */
module.exports = async ({ github, context }, {
    prNumber, actor, branch, newTags,
}) => {
    if (newTags.length === 0) {
        const error = new Error(NO_CHANGES_MESSAGE);
        await handleError(github, context, prNumber, 'An unexpected error occurred during the snapshot release process', error);
        throw error;
    }

    await github.rest.issues.createComment({
        issue_number: prNumber,
        owner: context.repo.owner,
        repo: context.repo.repo,
        body: createSnapshotComment(actor, newTags),
    });

    const [snapshotVersion] = newTags[0].match(/\d{14}$/);
    // Strip the version suffix rather than rebuilding the name, so the
    // package's own scope is preserved (e.g. @justeat/pie-design-tokens).
    const packageNames = newTags
        .map((tag) => tag.replace(/@\d+\.\d+\.\d+-snapshot-release-\d+$/, ''));

    try {
        await github.rest.repos.createDispatchEvent({
            owner: 'justeattakeaway',
            repo: 'pie-aperture',
            event_type: 'pie-trigger',
            client_payload: {
                'pie-branch': branch,
                'pie-pr-number': String(prNumber),
                'snapshot-version': snapshotVersion,
                'snapshot-packages': packageNames.join(' '),
            },
        });
    } catch (error) {
        await handleError(github, context, prNumber, 'Failed to trigger PIE Aperture', error);
        throw error;
    }
};
