import { describe, expect, test } from 'vitest';

const { createFailureComment, createMissingPackagesComment } = require('../../changeset-snapshot/utils');

describe('snapshot comments', () => {
    describe('createMissingPackagesComment', () => {
        test('should name the package and link to the docs that explain what to do', () => {
            // Act
            const body = createMissingPackagesComment(['@justeattakeaway/pie-new-component']);

            // Assert
            expect(body).toBe('The snapshot was not published, because this package is not on npm yet:\n' +
                '- `@justeattakeaway/pie-new-component`\n\n' +
                'See [A package is not on npm yet](https://webc.pie.design/?path=/docs/contribution-ci-tooling--docs#a-package-is-not-on-npm-yet) for why this happens and what to do.');
        });

        test('should list each package when more than one is missing', () => {
            // Act
            const body = createMissingPackagesComment([
                '@justeattakeaway/pie-new-component',
                '@justeattakeaway/pie-other-component',
            ]);

            // Assert
            expect(body).toContain('because these packages are not on npm yet:\n- `@justeattakeaway/pie-new-component`\n- `@justeattakeaway/pie-other-component`\n');
        });
    });

    describe('createFailureComment', () => {
        test('should link to the logs and to the CI Tooling docs', () => {
            // Act
            const body = createFailureComment('https://github.com/justeattakeaway/pie/actions/runs/1');

            // Assert
            expect(body).toBe('The build failed, please see the [logs](https://github.com/justeattakeaway/pie/actions/runs/1) or take a look at the ' +
                '[CI Tooling docs](https://webc.pie.design/?path=/docs/contribution-ci-tooling--docs#snapshot-releases) to make sure your PR meets the requirements.');
        });
    });
});
