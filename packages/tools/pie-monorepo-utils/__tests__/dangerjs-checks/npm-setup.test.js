import {
    describe, it, expect, vi, beforeEach, afterEach,
} from 'vitest';

import fs from 'fs';
import {
    fetchPublishedVersions,
    isReleaseVersion,
    readPublicPackages,
} from '../../dangerjs-checks/npm-setup.js';

vi.mock('../../utils/find-monorepo-root.js', () => ({ default: () => '/repo' }));

const manifests = {
    '/repo/packages/components/pie-new/package.json': { name: '@justeattakeaway/pie-new' },
    '/repo/packages/tools/internal/package.json': { name: 'internal', private: true },
};

describe('npm setup', () => {
    describe('readPublicPackages', () => {
        beforeEach(() => {
            vi.spyOn(fs, 'readFileSync').mockImplementation((file) => JSON.stringify(manifests[file]));
        });

        afterEach(() => {
            vi.restoreAllMocks();
        });

        it('returns public workspace packages and ignores private ones, other files and node_modules', () => {
            // Act
            const packages = readPublicPackages([
                'packages/components/pie-new/package.json',
                'packages/tools/internal/package.json',
                'packages/components/pie-new/node_modules/dependency/package.json',
                'package.json',
                'packages/components/pie-new/src/index.ts',
            ]);

            // Assert
            expect(packages).toEqual([
                { name: '@justeattakeaway/pie-new', manifestPath: 'packages/components/pie-new/package.json' },
            ]);
        });
    });

    describe('fetchPublishedVersions', () => {
        afterEach(() => {
            vi.unstubAllGlobals();
        });

        it('returns the versions of a package on npm, with the scope encoded in the URL', async () => {
            // Arrange
            const fetch = vi.fn().mockResolvedValue({ ok: true, status: 200, json: async () => ({ versions: { '0.0.0': {}, '0.1.0': {} } }) });
            vi.stubGlobal('fetch', fetch);

            // Act
            const versions = await fetchPublishedVersions('@justeattakeaway/pie-button');

            // Assert
            expect(fetch.mock.calls[0][0]).toBe('https://registry.npmjs.org/@justeattakeaway%2Fpie-button');
            expect(versions).toEqual(['0.0.0', '0.1.0']);
        });

        it('returns no versions for a package that is not on npm', async () => {
            // Arrange
            vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 404 }));

            // Act
            const versions = await fetchPublishedVersions('@justeattakeaway/pie-new');

            // Assert
            expect(versions).toEqual([]);
        });

        it('throws when npm returns an error', async () => {
            // Arrange
            vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 503 }));

            // Act
            const result = fetchPublishedVersions('@justeattakeaway/pie-new');

            // Assert
            await expect(result).rejects.toThrow('npm returned 503 for @justeattakeaway/pie-new');
        });
    });

    describe('isReleaseVersion', () => {
        it.each([
            ['0.1.0', true],
            ['1.0.0-beta.1', true],
            ['0.0.0', false],
            ['0.0.0-snapshot-release-20261207120804', false],
        ])('treats %s as a release: %s', (version, expected) => {
            // Act
            const result = isReleaseVersion(version);

            // Assert
            expect(result).toBe(expected);
        });
    });
});
