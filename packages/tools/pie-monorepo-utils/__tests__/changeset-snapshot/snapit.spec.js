/* eslint-disable camelcase */
import {
    beforeEach, describe, expect, test, vi,
} from 'vitest';

const workflow = require('../../changeset-snapshot/snapit');

let context;
let github;
let snapshot;

const commentBody = () => github.rest.issues.createComment.mock.calls[0][0].body;

describe('snapit workflow', () => {
    beforeEach(() => {
        context = {
            repo: {
                owner: 'justeattakeaway',
                repo: 'pie',
            },
        };

        github = {
            rest: {
                issues: {
                    createComment: vi.fn(),
                },
            },
        };

        snapshot = {
            prNumber: 999,
            actor: 'pie-contributor',
            newTags: [],
        };
    });

    test('should create a github comment on the pull request', async () => {
        // Act
        await workflow({ context, github }, snapshot);

        // Assert
        expect(github.rest.issues.createComment).toHaveBeenCalledTimes(1);
        expect(github.rest.issues.createComment).toHaveBeenCalledWith(expect.objectContaining({
            issue_number: 999,
            owner: 'justeattakeaway',
            repo: 'pie',
        }));
    });

    describe('if no packages were changed', () => {
        test('should have a message body starting with "No changed packages found!"', async () => {
            // Act
            await workflow({ context, github }, snapshot);

            // Assert
            expect(commentBody()).toBe('No changed packages found! Please make sure you have added a changeset entry for the packages you would like to snapshot.');
        });
    });

    describe('if a published package outside the @justeattakeaway namespace was changed', () => {
        test('should include @justeat scoped packages in the comment', async () => {
            // Arrange
            snapshot.newTags = ['@justeat/pie-design-tokens@0.0.0-snapshot-release-20231220110000'];

            // Act
            await workflow({ context, github }, snapshot);

            // Assert
            expect(commentBody()).toContain('@justeat/pie-design-tokens@0.0.0-snapshot-release-20231220110000');
        });

        test('should still include @justeattakeaway packages alongside @justeat ones', async () => {
            // Arrange
            snapshot.newTags = [
                '@justeat/pie-design-tokens@0.0.0-snapshot-release-20231220110000',
                '@justeattakeaway/pie-css@0.0.0-snapshot-release-20231220110000',
            ];

            // Act
            await workflow({ context, github }, snapshot);

            // Assert
            expect(commentBody()).toContain('@justeat/pie-design-tokens@0.0.0-snapshot-release-20231220110000');
            expect(commentBody()).toContain('@justeattakeaway/pie-css@0.0.0-snapshot-release-20231220110000');
        });
    });

    describe('if exactly one component was changed', () => {
        test('should not include the note about multiple packages', async () => {
            // Arrange
            snapshot.newTags = ['@justeattakeaway/pie-button@0.0.0-snapshot-release-20231220110000'];

            // Act
            await workflow({ context, github }, snapshot);

            // Assert
            expect(commentBody()).toMatchSnapshot();
        });
    });

    describe('if more than one component was changed', () => {
        test('should include content related to multiple packages', async () => {
            // Arrange
            snapshot.newTags = [
                '@justeattakeaway/pie-button@0.0.0-snapshot-release-20231220110000',
                '@justeattakeaway/pie-modal@0.0.0-snapshot-release-20231220110000',
            ];

            // Act
            await workflow({ context, github }, snapshot);

            // Assert
            expect(commentBody()).toMatchSnapshot();
        });
    });

    describe('if a package is not on npm yet', () => {
        test('should list it after the published snapshots', async () => {
            // Arrange
            snapshot.newTags = ['@justeattakeaway/pie-button@0.0.0-snapshot-release-20231220110000'];
            snapshot.skippedPackages = ['@justeattakeaway/pie-new-component'];

            // Act
            await workflow({ context, github }, snapshot);

            // Assert
            const [published, note] = commentBody().split('\n\n> [!WARNING]\n');
            expect(published).toContain('yarn up @justeattakeaway/pie-button@0.0.0-snapshot-release-20231220110000');
            expect(note).toContain('> These packages are not on npm yet, so the snapshot does not include them:\n> - `@justeattakeaway/pie-new-component`');
            expect(note).toContain('Ask a member of the PIE team to publish the first version of each package');
        });

        test('should list it after the "No changed packages found!" message if nothing was published', async () => {
            // Arrange
            snapshot.skippedPackages = ['@justeattakeaway/pie-new-component'];

            // Act
            await workflow({ context, github }, snapshot);

            // Assert
            expect(commentBody()).toMatch(/^No changed packages found![\s\S]*> \[!WARNING\][\s\S]*`@justeattakeaway\/pie-new-component`/);
        });
    });
});
