import fs from 'fs/promises';
import path from 'path';
import cssValidator from 'w3c-css-validator';
import {
    describe,
    it,
    expect,
} from 'vitest';

import { variants as buttonVariants, sizes as buttonSizes } from '../../../../components/pie-button/src/defs';

// TEMPORARILY SKIPPED: The W3C suspended its CSS Validator service following a security incident
// (https://www.w3.org/blog/2026/security-incident-of-19-20-december-2026/).
// See DSW-4620 and follow-up DSW-4621 to re-enable or replace these checks.
// The snapshot and class-presence tests below remain active.

// Requires the CSS to have been built before running these tests
const builtCssFilePath = path.join(__dirname, '../../dist/index.css');
const builtCssTypographyFilePath = path.join(__dirname, '../../dist/helpers/typography.css');
const builtCssAppTypographyFilePath = path.join(__dirname, '../../dist/app/base/typography.css');
const builtCssRadioFilePath = path.join(__dirname, '../../dist/components/radio.css');
const builtCssButtonFilePath = path.join(__dirname, '../../dist/components/button.css');
const builtCssSpacingFilePath = path.join(__dirname, '../../dist/utilities/spacing.css');
const builtCssRwdFilePath = path.join(__dirname, '../../dist/utilities/rwd.css');

describe('index.css', () => {
    it.skip('should not throw any unexpected W3C CSS validation errors', async () => {
        // Arrange
        const css = await fs.readFile(builtCssFilePath, 'utf8');

        // text-rendering is not supported by W3C CSS validator however it is allowed to be set on HTML elements in various browsers
        // therefore we will allow for this error to be ignored
        const acceptedErrors = ['Property “text-rendering” doesn\'t exist'];

        // Act
        const result = await cssValidator.validateText(css);
        const validationErrors = result.errors.filter((error) => !acceptedErrors.includes(error.message));

        // Assert
        expect(validationErrors).toHaveLength(0);
    });

    it('should render the expected CSS content', async () => {
        // Arrange
        const css = await fs.readFile(builtCssFilePath, 'utf8');

        // Act & Assert
        expect(css).toMatchSnapshot();
    });
});

describe('helpers/typography.css', () => {
    it.skip('should not throw any unexpected W3C CSS validation errors', async () => {
        // Arrange
        const css = await fs.readFile(builtCssTypographyFilePath, 'utf8');

        // text-rendering is not supported by W3C CSS validator however it is allowed to be set on HTML elements in various browsers
        // therefore we will allow for this error to be ignored
        const acceptedErrors = ['Property "text-rendering" doesn\'t exist'];

        // Act
        const result = await cssValidator.validateText(css);
        const validationErrors = result.errors.filter((error) => !acceptedErrors.includes(error.message));

        // Assert
        expect(validationErrors).toHaveLength(0);
    });

    it('should render the expected CSS content', async () => {
        // Arrange
        const css = await fs.readFile(builtCssTypographyFilePath, 'utf8');

        // Act & Assert
        expect(css).toMatchSnapshot();
    });
});

describe('app/base/typography.css', () => {
    it.skip('should not throw any unexpected W3C CSS validation errors', async () => {
        // Arrange
        const css = await fs.readFile(builtCssAppTypographyFilePath, 'utf8');

        const acceptedErrors = ['Property "text-rendering" doesn\'t exist'];

        // Act
        const result = await cssValidator.validateText(css);
        const validationErrors = result.errors.filter((error) => !acceptedErrors.includes(error.message));

        // Assert
        expect(validationErrors).toHaveLength(0);
    });

    it('should render the expected CSS content', async () => {
        // Arrange
        const css = await fs.readFile(builtCssAppTypographyFilePath, 'utf8');

        // Act & Assert
        expect(css).toMatchSnapshot();
    });
});

describe('components/radio.css', () => {
    it.skip('should not throw any unexpected W3C CSS validation errors', async () => {
        // Arrange
        const css = await fs.readFile(builtCssRadioFilePath, 'utf8');

        // color-mix() syntax is not supported by W3C CSS validator but is supported in modern browsers
        // These errors occur in @supports blocks for progressive enhancement
        // Filter out errors related to var(--dt-color-hover-01-bg) and var(--dt-color-active-01-bg)
        const acceptedErrorPatterns = [
            'var(--dt-color-hover-01)',
            'var(--dt-color-active-01)',
            'var(--dt-color-hover-01-bg)',
            'var(--dt-color-active-01-bg)',
        ];

        // Act
        const result = await cssValidator.validateText(css);
        const validationErrors = result.errors.filter((error) => !acceptedErrorPatterns.some((pattern) => error.message.includes(pattern)));

        // Assert
        expect(validationErrors).toEqual([]);
    });

    it('should render the expected CSS content', async () => {
        // Arrange
        const css = await fs.readFile(builtCssRadioFilePath, 'utf8');

        // Act & Assert
        expect(css).toMatchSnapshot();
    });
});

describe('components/button.css', () => {
    it.skip('should not throw any unexpected W3C CSS validation errors', async () => {
        // Arrange
        const css = await fs.readFile(builtCssButtonFilePath, 'utf8');

        // color-mix() syntax is not supported by W3C CSS validator but is supported in modern browsers
        // These errors occur in @supports blocks for progressive enhancement
        // pointer-events is valid CSS but not recognised by the W3C validator
        const acceptedErrorPatterns = [
            'var(--dt-color-hover-01)',
            'var(--dt-color-active-01)',
            'var(--dt-color-hover-01-bg)',
            'var(--dt-color-active-01-bg)',
            'var(--dt-color-hover-02)',
            'var(--dt-color-active-02)',
            'pointer-events',
        ];

        // Act
        const result = await cssValidator.validateText(css);
        const validationErrors = result.errors.filter((error) => !acceptedErrorPatterns.some((pattern) => error.message.includes(pattern)));

        // Assert
        expect(validationErrors).toEqual([]);
    });

    it('should render the expected CSS content', async () => {
        // Arrange
        const css = await fs.readFile(builtCssButtonFilePath, 'utf8');

        // Act & Assert
        expect(css).toMatchSnapshot();
    });

    it.for([...buttonVariants])('should contain a .c-button--%s CSS class for the variant defined in pie-button', async (variant) => {
        const css = await fs.readFile(builtCssButtonFilePath, 'utf8');
        expect(css).toContain(`.c-button--${variant}`);
    });

    it.for([...buttonSizes])('should contain a .c-button--%s CSS class for the size defined in pie-button', async (size) => {
        const css = await fs.readFile(builtCssButtonFilePath, 'utf8');
        expect(css).toContain(`.c-button--${size}`);
    });
});

describe('utilities/spacing.css', () => {
    it.skip('should not throw any unexpected W3C CSS validation errors', async () => {
        // Arrange
        const css = await fs.readFile(builtCssSpacingFilePath, 'utf8');

        const acceptedErrors: string[] = [];

        // Act
        const result = await cssValidator.validateText(css);
        const validationErrors = result.errors.filter((error) => !acceptedErrors.includes(error.message));

        // Assert
        expect(validationErrors).toHaveLength(0);
    });

    it('should render the expected CSS content', async () => {
        // Arrange
        const css = await fs.readFile(builtCssSpacingFilePath, 'utf8');

        // Act & Assert
        expect(css).toMatchSnapshot();
    });
});

describe('utilities/rwd.css', () => {
    it.skip('should not throw any unexpected W3C CSS validation errors', async () => {
        // Arrange
        const css = await fs.readFile(builtCssRwdFilePath, 'utf8');

        const acceptedErrors: string[] = [];

        // Act
        const result = await cssValidator.validateText(css);
        const validationErrors = result.errors.filter((error) => !acceptedErrors.includes(error.message));

        // Assert
        expect(validationErrors).toHaveLength(0);
    });

    it('should render the expected CSS content', async () => {
        // Arrange
        const css = await fs.readFile(builtCssRwdFilePath, 'utf8');

        // Act & Assert
        expect(css).toMatchSnapshot();
    });
});

