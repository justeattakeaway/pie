/* eslint-disable camelcase */
import {
    describe, it, expect, vi, beforeEach,
} from 'vitest';

import { fetchPublishedVersions, readPublicPackages } from '../../dangerjs-checks/npm-setup.js';
import newPackageNpmSetup from '../../dangerjs-checks/new-package-npm-setup.js';

vi.mock('../../dangerjs-checks/npm-setup.js', async (importOriginal) => ({
    ...(await importOriginal()),
    readPublicPackages: vi.fn(),
    fetchPublishedVersions: vi.fn(),
}));

const run = (fail, flags = { isAutomationPR: false }) => newPackageNpmSetup({
    danger: { git: { created_files: ['packages/components/pie-new/package.json'] } },
    fail,
    flags,
});

describe('new-package-npm-setup check', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        readPublicPackages.mockReturnValue([{ name: '@justeattakeaway/pie-new', manifestPath: 'packages/components/pie-new/package.json' }]);
    });

    it('skips automation PRs', async () => {
        // Arrange
        const fail = vi.fn();

        // Act
        await run(fail, { isAutomationPR: true });

        // Assert
        expect(fail).not.toHaveBeenCalled();
        expect(fetchPublishedVersions).not.toHaveBeenCalled();
    });

    it('passes when the PR adds no public package', async () => {
        // Arrange
        readPublicPackages.mockReturnValue([]);
        const fail = vi.fn();

        // Act
        await run(fail);

        // Assert
        expect(fail).not.toHaveBeenCalled();
        expect(fetchPublishedVersions).not.toHaveBeenCalled();
    });

    it('passes when npm has a snapshot of the new package', async () => {
        // Arrange
        fetchPublishedVersions.mockResolvedValue(['0.0.0', '0.0.0-snapshot-release-20261207120804']);
        const fail = vi.fn();

        // Act
        await run(fail);

        // Assert
        expect(fail).not.toHaveBeenCalled();
    });

    it.each([
        ['is not on npm', []],
        ['has only its first version on npm', ['0.0.0']],
    ])('names the package and links to the npm setup when it %s', async (_, versions) => {
        // Arrange
        fetchPublishedVersions.mockResolvedValue(versions);
        const fail = vi.fn();

        // Act
        await run(fail);

        // Assert
        expect(fail).toHaveBeenCalledOnce();
        expect(fail.mock.calls[0][0]).toContain('- `@justeattakeaway/pie-new`');
        expect(fail.mock.calls[0][0]).toContain('do step 1 of the [npm setup](https://webc.pie.design/?path=/docs/contribution-overview--docs#npm-setup): publish the first version from your machine');
    });

    it('asks for the check to run again when npm cannot be reached', async () => {
        // Arrange
        fetchPublishedVersions.mockRejectedValue(new Error('npm returned 503 for @justeattakeaway/pie-new'));
        const fail = vi.fn();

        // Act
        await run(fail);

        // Assert
        expect(fail).toHaveBeenCalledWith('📦 Could not check the new packages on npm: npm returned 503 for @justeattakeaway/pie-new. Run this check again.');
    });
});
