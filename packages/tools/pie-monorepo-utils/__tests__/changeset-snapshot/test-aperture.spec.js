/* eslint-disable camelcase */
import {
    beforeEach, describe, expect, test, vi,
} from 'vitest';

const workflow = require('../../changeset-snapshot/test-aperture');
const snapitWorkflow = require('../../changeset-snapshot/snapit');

let context;
let github;
let snapshot;

const dispatchPayload = () => github.rest.repos.createDispatchEvent.mock.calls[0][0].client_payload;
const commentBodies = () => github.rest.issues.createComment.mock.calls.map(([{ body }]) => body);

describe('test-aperture workflow', () => {
    beforeEach(() => {
        context = {
            repo: { owner: 'justeattakeaway', repo: 'pie' },
        };

        github = {
            rest: {
                repos: {
                    createDispatchEvent: vi.fn(),
                },
                issues: {
                    createComment: vi.fn(),
                },
            },
        };

        snapshot = {
            prNumber: 999,
            actor: 'pie-contributor',
            branch: 'dsw-123-my-change',
            newTags: [],
        };
    });

    describe('the snapshot comment', () => {
        beforeEach(() => {
            snapshot.newTags = [
                '@justeat/pie-design-tokens@0.0.0-snapshot-release-20231220110000',
                '@justeattakeaway/pie-css@0.0.0-snapshot-release-20231220110000',
            ];
        });

        test('should list every published package, including @justeat scoped ones Aperture does not consume', async () => {
            // Act
            await workflow({ github, context }, snapshot);

            // Assert
            const [body] = commentBodies();
            expect(body).toContain('@justeat/pie-design-tokens@0.0.0-snapshot-release-20231220110000');
            expect(body).toContain('@justeattakeaway/pie-css@0.0.0-snapshot-release-20231220110000');
        });

        test('should be identical to the comment /snapit posts for the same published packages', async () => {
            // Arrange
            snapshot.skippedPackages = ['@justeattakeaway/pie-new-component'];

            // Act: report the same snapshot with both commands
            await workflow({ github, context }, snapshot);
            const [apertureBody] = commentBodies();

            github.rest.issues.createComment.mockClear();
            await snapitWorkflow({ github, context }, snapshot);
            const [snapitBody] = commentBodies();

            // Assert: both commands report the same published packages to the user
            expect(apertureBody).toBe(snapitBody);
        });
    });

    describe('the dispatch to Aperture', () => {
        test('should send the branch, the pull request number and the snapshot version', async () => {
            // Arrange
            snapshot.newTags = ['@justeattakeaway/pie-css@0.0.0-snapshot-release-20231220110000'];

            // Act
            await workflow({ github, context }, snapshot);

            // Assert
            expect(github.rest.repos.createDispatchEvent).toHaveBeenCalledWith(expect.objectContaining({
                owner: 'justeattakeaway',
                repo: 'pie-aperture',
                event_type: 'pie-trigger',
            }));
            expect(dispatchPayload()).toEqual({
                'pie-branch': 'dsw-123-my-change',
                'pie-pr-number': '999',
                'snapshot-version': '20231220110000',
                'snapshot-packages': '@justeattakeaway/pie-css',
            });
        });

        test('should keep the @justeat scope rather than rewriting it to @justeattakeaway', async () => {
            // Arrange
            snapshot.newTags = ['@justeat/pie-design-tokens@0.0.0-snapshot-release-20231220110000'];

            // Act
            await workflow({ github, context }, snapshot);

            // Assert: rewriting the scope would dispatch a package that does not exist on npm
            expect(dispatchPayload()['snapshot-packages']).toBe('@justeat/pie-design-tokens');
        });

        test('should preserve each scope when both are published together', async () => {
            // Arrange
            snapshot.newTags = [
                '@justeat/pie-design-tokens@0.0.0-snapshot-release-20231220110000',
                '@justeattakeaway/pie-css@0.0.0-snapshot-release-20231220110000',
            ];

            // Act
            await workflow({ github, context }, snapshot);

            // Assert
            expect(dispatchPayload()['snapshot-packages']).toBe('@justeat/pie-design-tokens @justeattakeaway/pie-css');
        });
    });

    describe('when something goes wrong', () => {
        beforeEach(() => {
            vi.spyOn(console, 'error').mockImplementation(() => undefined);
        });

        test('should comment and fail the run when no changed packages are found', async () => {
            // Act
            const run = workflow({ github, context }, snapshot);

            // Assert
            await expect(run).rejects.toThrow('No changed packages found');
            expect(commentBodies()).toEqual([expect.stringContaining('No changed packages found')]);
            expect(github.rest.repos.createDispatchEvent).not.toHaveBeenCalled();
        });

        test('should list the packages that are not on npm yet, then fail the run, when nothing was published', async () => {
            // Arrange
            snapshot.skippedPackages = ['@justeattakeaway/pie-new-component'];

            // Act
            const run = workflow({ github, context }, snapshot);

            // Assert
            await expect(run).rejects.toThrow('No changed packages found');
            expect(commentBodies()).toEqual([expect.stringContaining('`@justeattakeaway/pie-new-component`')]);
            expect(github.rest.repos.createDispatchEvent).not.toHaveBeenCalled();
        });

        test('should still report the published snapshots, then comment and fail the run, when Aperture cannot be triggered', async () => {
            // Arrange
            snapshot.newTags = ['@justeattakeaway/pie-css@0.0.0-snapshot-release-20231220110000'];
            github.rest.repos.createDispatchEvent.mockRejectedValue(new Error('Bad credentials'));

            // Act
            const run = workflow({ github, context }, snapshot);

            // Assert
            await expect(run).rejects.toThrow('Bad credentials');
            expect(commentBodies()).toEqual([
                expect.stringContaining('@justeattakeaway/pie-css@0.0.0-snapshot-release-20231220110000'),
                expect.stringMatching(/Failed to trigger PIE Aperture[\s\S]*Bad credentials/),
            ]);
        });
    });
});
