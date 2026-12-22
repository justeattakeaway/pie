/* eslint-disable camelcase */
const { NO_CHANGES_MESSAGE, createSnapshotComment } = require('./utils');

/**
 * Reports a `/snapit` snapshot release on its pull request
 * @param {Object} clients - `github` and `context` from actions/github-script
 * @param {Object} snapshot - The snapshot release
 * @param {number} snapshot.prNumber - The pull request number
 * @param {string} snapshot.actor - The GitHub user who requested the snapshot
 * @param {Array<string>} snapshot.newTags - The published snapshots, as `name@version`
 */
module.exports = async ({ github, context }, { prNumber, actor, newTags }) => {
    await github.rest.issues.createComment({
        issue_number: prNumber,
        owner: context.repo.owner,
        repo: context.repo.repo,
        body: newTags.length > 0 ? createSnapshotComment(actor, newTags) : NO_CHANGES_MESSAGE,
    });
};
