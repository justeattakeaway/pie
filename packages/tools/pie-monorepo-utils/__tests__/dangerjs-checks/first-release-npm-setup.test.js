/* eslint-disable camelcase */
import {
    describe, it, expect, vi, beforeEach, afterEach,
} from 'vitest';

import { fetchPublishedVersions, readPublicPackages } from '../../dangerjs-checks/npm-setup.js';
import firstReleaseNpmSetup from '../../dangerjs-checks/first-release-npm-setup.js';

const { mockExecFileSync } = vi.hoisted(() => ({ mockExecFileSync: vi.fn() }));
vi.mock('child_process', () => ({
    default: { execFileSync: mockExecFileSync },
    execFileSync: mockExecFileSync,
}));

vi.mock('../../utils/find-monorepo-root.js', () => ({ default: () => '/repo' }));

vi.mock('../../dangerjs-checks/npm-setup.js', async (importOriginal) => ({
    ...(await importOriginal()),
    readPublicPackages: vi.fn(),
    fetchPublishedVersions: vi.fn(),
}));

const NOW = Date.parse('2026-12-10T12:00:00Z');
const LABEL = 'npm-trusted-publisher-added';

let api;
let pr;

const run = (fail) => firstReleaseNpmSetup({
    danger: {
        git: { modified_files: ['packages/components/pie-new/package.json', 'packages/components/pie-button/package.json'] },
        github: { api, thisPR: { owner: 'justeattakeaway', repo: 'pie' } },
    },
    fail,
    pr,
});

const labelledEvent = (createdAt) => ({ event: 'labeled', label: { name: LABEL }, created_at: createdAt });

describe('first-release-npm-setup check', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        vi.useFakeTimers();
        vi.setSystemTime(NOW);

        pr = { number: 3400, head: { ref: 'changeset-release/main' }, labels: [] };
        api = {
            paginate: vi.fn().mockResolvedValue([]),
            rest: {
                issues: { addAssignees: vi.fn(), listEvents: vi.fn() },
                repos: {
                    listPullRequestsAssociatedWithCommit: vi.fn().mockResolvedValue({
                        data: [{ merged_at: '2026-11-01T10:00:00Z', user: { login: 'component-author', type: 'User' } }],
                    }),
                },
            },
        };

        readPublicPackages.mockReturnValue([
            { name: '@justeattakeaway/pie-new', manifestPath: 'packages/components/pie-new/package.json' },
            { name: '@justeattakeaway/pie-button', manifestPath: 'packages/components/pie-button/package.json' },
        ]);
        fetchPublishedVersions.mockImplementation(async (name) => (name === '@justeattakeaway/pie-new'
            ? ['0.0.0', '0.0.0-snapshot-release-20261201100000']
            : ['1.0.0', '1.1.0']));
        mockExecFileSync.mockReturnValue('abc123\n');
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it('skips pull requests that are not the Version Packages PR', async () => {
        // Arrange
        pr.head.ref = 'dsw-123-feature';
        const fail = vi.fn();

        // Act
        await run(fail);

        // Assert
        expect(fail).not.toHaveBeenCalled();
        expect(fetchPublishedVersions).not.toHaveBeenCalled();
    });

    it('passes when every released package already has a release on npm', async () => {
        // Arrange
        fetchPublishedVersions.mockResolvedValue(['1.0.0']);
        const fail = vi.fn();

        // Act
        await run(fail);

        // Assert
        expect(fail).not.toHaveBeenCalled();
        expect(api.rest.issues.addAssignees).not.toHaveBeenCalled();
    });

    it('assigns the author of the PR that added a package being released for the first time', async () => {
        // Act
        await run(vi.fn());

        // Assert
        expect(mockExecFileSync).toHaveBeenCalledWith(
            'git',
            ['log', '--diff-filter=A', '--format=%H', '--reverse', '--', 'packages/components/pie-new/package.json'],
            { cwd: '/repo', encoding: 'utf8' },
        );
        expect(api.rest.repos.listPullRequestsAssociatedWithCommit).toHaveBeenCalledWith({ owner: 'justeattakeaway', repo: 'pie', commit_sha: 'abc123' });
        expect(api.rest.issues.addAssignees).toHaveBeenCalledWith({
            owner: 'justeattakeaway', repo: 'pie', issue_number: 3400, assignees: ['component-author'],
        });
    });

    it('fails with the npm setup step when the label is not on the PR', async () => {
        // Arrange
        const fail = vi.fn();

        // Act
        await run(fail);

        // Assert
        expect(fail).toHaveBeenCalledOnce();
        const [[message]] = fail.mock.calls;
        expect(message).toContain('This is the first Version Packages PR for:');
        expect(message).toContain('- `@justeattakeaway/pie-new` (added by `component-author`)');
        expect(message).not.toContain('pie-button');
        expect(message).toContain('do step 2 of the [npm setup](https://webc.pie.design/?path=/docs/contribution-overview--docs#npm-setup)');
        expect(message).toContain(`add the \`${LABEL}\` label`);
    });

    it('passes when the label was added in the last 2 days', async () => {
        // Arrange
        pr.labels = [{ name: LABEL }];
        api.paginate.mockResolvedValue([labelledEvent('2026-12-09T12:00:00Z')]);
        const fail = vi.fn();

        // Act
        await run(fail);

        // Assert
        expect(api.paginate).toHaveBeenCalledWith(api.rest.issues.listEvents, {
            owner: 'justeattakeaway', repo: 'pie', issue_number: 3400, per_page: 100,
        });
        expect(fail).not.toHaveBeenCalled();
    });

    it('fails when the label was last added more than 2 days ago, because the trusted publisher has expired', async () => {
        // Arrange
        pr.labels = [{ name: LABEL }];
        api.paginate.mockResolvedValue([labelledEvent('2026-12-01T12:00:00Z'), labelledEvent('2026-12-07T11:00:00Z')]);
        const fail = vi.fn();

        // Act
        await run(fail);

        // Assert
        expect(fail).toHaveBeenCalledOnce();
        expect(fail.mock.calls[0][0]).toContain(`The \`${LABEL}\` label was added more than 2 days ago`);
        expect(fail.mock.calls[0][0]).toContain('npm trust revoke <package> --id=<id>');
    });

    it('lists the package without an author when no merged PR added it', async () => {
        // Arrange
        api.rest.repos.listPullRequestsAssociatedWithCommit.mockResolvedValue({ data: [] });
        const fail = vi.fn();

        // Act
        await run(fail);

        // Assert
        expect(api.rest.issues.addAssignees).not.toHaveBeenCalled();
        expect(fail.mock.calls[0][0]).toContain('- `@justeattakeaway/pie-new`\n');
    });

    it('asks for the check to run again when npm cannot be reached', async () => {
        // Arrange
        fetchPublishedVersions.mockRejectedValue(new Error('npm returned 503 for @justeattakeaway/pie-new'));
        const fail = vi.fn();

        // Act
        await run(fail);

        // Assert
        expect(fail).toHaveBeenCalledWith('📦 Could not check the released packages on npm: npm returned 503 for @justeattakeaway/pie-new. Run this check again.');
        expect(api.rest.issues.addAssignees).not.toHaveBeenCalled();
    });
});
