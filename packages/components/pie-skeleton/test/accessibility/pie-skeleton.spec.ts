import { test, expect } from '@justeattakeaway/pie-webc-testing/src/playwright/playwright-fixtures.ts';
import { PieSkeletonDefaultPage } from '../helpers/page-object/pie-skeleton-default.page.ts';
import { PieSkeletonAccessibleLoadingRegionPage } from '../helpers/page-object/pie-skeleton-accessible-loading-region.page.ts';

test.describe('PieSkeleton - Accessibility tests', () => {
    test('a11y - should test the PieSkeleton component WCAG compliance', async ({ page, makeAxeBuilder }) => {
        // Arrange
        const skeletonPage = new PieSkeletonDefaultPage(page);

        await skeletonPage.load();

        // Act
        const results = await makeAxeBuilder().analyze();

        expect(results.violations).toEqual([]);
    });

    test('a11y - should test the accessible loading region example WCAG compliance', async ({ page, makeAxeBuilder }) => {
        // Arrange
        const loadingRegionPage = new PieSkeletonAccessibleLoadingRegionPage(page);

        await loadingRegionPage.load();

        // Act
        const results = await makeAxeBuilder().analyze();

        expect(results.violations).toEqual([]);
    });
});
