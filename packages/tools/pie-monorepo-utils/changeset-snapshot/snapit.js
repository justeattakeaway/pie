/* eslint-disable camelcase */
const { createReportComment } = require('./utils');

/**
 * Reports a `/snapit` snapshot release on its pull request
 * @param {Object} clients - `github` and `context` from actions/github-script
 * @param {Object} snapshot - The snapshot release
 * @param {number} snapshot.prNumber - The pull request number
 * @param {string} snapshot.actor - The GitHub user who requested the snapshot
 * @param {Array<string>} snapshot.newTags - The published snapshots, as `name@version`
 * @param {Array<string>} [snapshot.skippedPackages] - The packages left out because they are not on npm yet
 */
module.exports = async ({ github, context }, {
    prNumber, actor, newTags, skippedPackages = [],
}) => {
    await github.rest.issues.createComment({
        issue_number: prNumber,
        owner: context.repo.owner,
        repo: context.repo.repo,
        body: createReportComment(actor, newTags, skippedPackages),
    });
};
