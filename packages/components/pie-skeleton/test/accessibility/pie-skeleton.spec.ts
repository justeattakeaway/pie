import { test, expect } from '@justeattakeaway/pie-webc-testing/src/playwright/playwright-fixtures.ts';
import { PieSkeletonDefaultPage } from '../helpers/page-object/pie-skeleton-default.page.ts';
import { PieSkeletonAccessibleLoadingRegionPage } from '../helpers/page-object/pie-skeleton-accessible-loading-region.page.ts';

test.describe('PieSkeleton - Accessibility tests', () => {
    const variants = ['box', 'circle', 'pill', 'text', 'star'];
    const backgroundColors = ['default', 'strong', 'subtle'];

    variants.forEach((variant) => {
        backgroundColors.forEach((backgroundColor) => {
            test(`a11y - should pass for the ${variant} variant with a ${backgroundColor} background`, async ({ page, makeAxeBuilder }) => {
                // Arrange
                const skeletonPage = new PieSkeletonDefaultPage(page);

                await skeletonPage.load({
                    variant, backgroundColor, width: '200px', height: '48px',
                });

                // Act
                const results = await makeAxeBuilder().analyze();

                // Assert
                expect(results.violations).toEqual([]);
            });
        });
    });

    test('a11y - should test the accessible loading region example WCAG compliance', async ({ page, makeAxeBuilder }) => {
        // Arrange
        const loadingRegionPage = new PieSkeletonAccessibleLoadingRegionPage(page);

        await loadingRegionPage.load();

        // Act
        const results = await makeAxeBuilder().analyze();

        // Assert
        expect(results.violations).toEqual([]);
    });
});
