import { test, expect, type Page } from '@playwright/test';
import { PieSkeletonDefaultPage } from '../helpers/page-object/pie-skeleton-default.page.ts';
import { PieSkeletonAccessibleLoadingRegionPage } from '../helpers/page-object/pie-skeleton-accessible-loading-region.page.ts';
import { PieSkeletonPercentageSizingPage } from '../helpers/page-object/pie-skeleton-percentage-sizing.page.ts';
import { PieSkeletonButtonHeightParityPage } from '../helpers/page-object/pie-skeleton-button-height-parity.page.ts';
import { PieSkeletonFlexSizingPage } from '../helpers/page-object/pie-skeleton-flex-sizing.page.ts';

/**
 * Loads the default skeleton story with the given args and returns the component page object.
 */
const loadSkeleton = async (
    page: Page,
    args: Record<string, unknown> = {},
    globalSettings: Record<string, unknown> = {},
) => {
    const skeletonPage = new PieSkeletonDefaultPage(page);
    await skeletonPage.load(args, globalSettings);
    return skeletonPage.skeletonComponent;
};

test.describe('PieSkeleton - Component tests', () => {
    test('should render successfully', async ({ page }) => {
        // Arrange
        const skeleton = await loadSkeleton(page, { width: '200px' });

        // Assert
        await expect(skeleton.containerLocator).toBeVisible();
    });

    test.describe('variants', () => {
        const variants = ['box', 'circle', 'pill', 'text', 'star'];

        variants.forEach((variant) => {
            test(`should render the ${variant} variant`, async ({ page }) => {
                // Arrange
                const skeleton = await loadSkeleton(page, { variant, width: '200px', height: '48px' });

                // Assert
                await expect(skeleton.containerLocator).toHaveClass(new RegExp(`c-skeleton--${variant}`));
            });
        });
    });

    test.describe('background colours', () => {
        const backgroundColours: Record<string, string> = {
            default: 'c-skeleton--backgroundDefault',
            strong: 'c-skeleton--backgroundStrong',
            subtle: 'c-skeleton--backgroundSubtle',
        };

        Object.entries(backgroundColours).forEach(([value, className]) => {
            test(`should apply the ${value} background colour`, async ({ page }) => {
                // Arrange
                const skeleton = await loadSkeleton(page, { width: '200px', backgroundColor: value });

                // Assert
                await expect(skeleton.containerLocator).toHaveClass(new RegExp(className));
            });
        });
    });

    test.describe('width', () => {
        test('should set an absolute width on the box variant', async ({ page }) => {
            // Arrange
            const skeleton = await loadSkeleton(page, { variant: 'box', width: '120px' });

            // Assert
            const box = await skeleton.containerLocator.boundingBox();
            expect(box?.width).toBe(120);
        });

        test('should set an absolute width on the pill variant', async ({ page }) => {
            // Arrange
            const skeleton = await loadSkeleton(page, { variant: 'pill', width: '120px', height: 'button-medium' });

            // Assert
            const box = await skeleton.containerLocator.boundingBox();
            expect(box?.width).toBe(120);
        });
    });

    test.describe('text variant', () => {
        const lineCounts = [1, 5, 10];

        lineCounts.forEach((lines) => {
            test(`should draw ${lines} line${lines === 1 ? '' : 's'}`, async ({ page }) => {
                // Arrange
                const skeleton = await loadSkeleton(page, {
                    variant: 'text', width: '200px', height: 'font-body-l', lines,
                });

                // Assert
                await expect(skeleton.lineLocator).toHaveCount(lines);
            });
        });

        test('should render the last line at half width when there is more than one line', async ({ page }) => {
            // Arrange
            const skeleton = await loadSkeleton(page, {
                variant: 'text', width: '200px', height: 'font-body-l', lines: 2,
            });
            const lineWidth = (await skeleton.containerLocator.boundingBox())?.width ?? 0;

            // Assert - only the last line is marked, and its shimmer bar is half the line width
            await expect(skeleton.lineLocator.first()).not.toHaveClass(/is-last/);
            await expect(skeleton.lineLocator.last()).toHaveClass(/is-last/);

            const firstBarWidth = await skeleton.lineLocator.first().evaluate((el) => parseFloat(getComputedStyle(el, '::after').width));
            const lastBarWidth = await skeleton.lineLocator.last().evaluate((el) => parseFloat(getComputedStyle(el, '::after').width));
            expect(firstBarWidth).toBeCloseTo(lineWidth, 0);
            expect(lastBarWidth).toBeCloseTo(lineWidth / 2, 0);
        });

        test('should render a single line at full width', async ({ page }) => {
            // Arrange
            const skeleton = await loadSkeleton(page, {
                variant: 'text', width: '200px', height: 'font-body-l', lines: 1,
            });
            const lineWidth = (await skeleton.containerLocator.boundingBox())?.width ?? 0;

            // Assert - the line is not marked as the last, and its shimmer bar is the full width
            await expect(skeleton.lineLocator).not.toHaveClass(/is-last/);
            const barWidth = await skeleton.lineLocator.evaluate((el) => parseFloat(getComputedStyle(el, '::after').width));
            expect(barWidth).toBeCloseTo(lineWidth, 0);
        });

        test('should clamp lines above the maximum to 10', async ({ page }) => {
            // Arrange
            const skeleton = await loadSkeleton(page, {
                variant: 'text', width: '200px', height: 'font-body-l', lines: 12,
            });

            // Assert
            await expect(skeleton.lineLocator).toHaveCount(10);
        });

        test('should clamp lines below the minimum to 1', async ({ page }) => {
            // Arrange
            const skeleton = await loadSkeleton(page, {
                variant: 'text', width: '200px', height: 'font-body-l', lines: 0,
            });

            // Assert
            await expect(skeleton.lineLocator).toHaveCount(1);
        });

        test('should fall back to 1 line when lines is not a number', async ({ page }) => {
            // Arrange
            const skeleton = await loadSkeleton(page, {
                variant: 'text', width: '200px', height: 'font-body-l', lines: 'not-a-number',
            });

            // Assert
            await expect(skeleton.lineLocator).toHaveCount(1);
        });
    });

    test.describe('line gap', () => {
        // The line box is the token's line height; the shimmer bar (the ::after) is 1em, the font
        // size, centred in the line. The gap between two bars is therefore line height - font size.
        const cases: Array<[string, number, number]> = [
            // [typography identifier, font size (bar height), line height]
            ['font-body-s-link', 14, 20],
            ['font-body-l', 16, 24],
        ];

        cases.forEach(([height, barHeight, lineHeight]) => {
            test(`should give the ${height} lines a ${lineHeight - barHeight}px gap`, async ({ page }) => {
                // Arrange
                const skeleton = await loadSkeleton(page, {
                    variant: 'text', width: '200px', height, lines: 2,
                });
                const firstLine = skeleton.lineLocator.first();
                const secondLine = skeleton.lineLocator.nth(1);

                // Act
                const firstBox = await firstLine.boundingBox();
                const secondBox = await secondLine.boundingBox();
                const renderedBarHeight = await firstLine.evaluate((el) => parseFloat(getComputedStyle(el, '::after').height));

                // Assert
                expect(firstBox?.height).toBe(lineHeight);
                expect(renderedBarHeight).toBe(barHeight);
                expect((secondBox?.y ?? 0) - (firstBox?.y ?? 0) - renderedBarHeight).toBe(lineHeight - barHeight);
            });
        });
    });

    test.describe('responsive typography', () => {
        // Heading and subheading identifiers have narrow and wide values, switching at the md
        // breakpoint (768px). The line box height is the token's line height.
        const cases: Array<[string, number, number]> = [
            // [typography identifier, narrow line height, wide line height]
            ['font-heading-l', 28, 32],
            ['font-subheading-l', 24, 28],
        ];

        cases.forEach(([height, narrowLineHeight, wideLineHeight]) => {
            test(`should use the narrow ${height} line height below the md breakpoint`, async ({ page }) => {
                // Arrange
                await page.setViewportSize({ width: 375, height: 800 });
                const skeleton = await loadSkeleton(page, {
                    variant: 'text', width: '200px', height, lines: 1,
                });

                // Assert
                const box = await skeleton.lineLocator.first().boundingBox();
                expect(box?.height).toBe(narrowLineHeight);
            });

            test(`should use the wide ${height} line height at the md breakpoint and above`, async ({ page }) => {
                // Arrange
                await page.setViewportSize({ width: 1280, height: 800 });
                const skeleton = await loadSkeleton(page, {
                    variant: 'text', width: '200px', height, lines: 1,
                });

                // Assert
                const box = await skeleton.lineLocator.first().boundingBox();
                expect(box?.height).toBe(wideLineHeight);
            });
        });
    });

    test.describe('default height fallback', () => {
        // When `height` is missing or is a value the variant doesn't accept, the variant falls back
        // to its default height (see the README's "Default height" table).
        test('should fall back to the default text line height', async ({ page }) => {
            // Arrange - the identifier matches no typography token, so the line keeps the default
            const skeleton = await loadSkeleton(page, {
                variant: 'text', width: '200px', height: 'not-a-height', lines: 1,
            });

            // Assert - the default text line height is font-body-l (24px)
            const box = await skeleton.lineLocator.first().boundingBox();
            expect(box?.height).toBe(24);
        });

        test('should fall back to the default box height', async ({ page }) => {
            // Arrange - an invalid height leaves the box at its default 1:1 ratio
            const skeleton = await loadSkeleton(page, { variant: 'box', width: '200px', height: 'not-a-height' });

            // Assert - a 200px wide box is 200px tall at 1:1
            const box = await skeleton.containerLocator.boundingBox();
            expect(box?.width).toBe(200);
            expect(box?.height).toBe(200);
        });

        test('should fall back to the default circle height', async ({ page }) => {
            // Arrange - an invalid height leaves the circle at its default 1:1 ratio, filling its parent
            const skeleton = await loadSkeleton(page, { variant: 'circle', width: '200px', height: 'not-a-height' });

            // Assert - the circle matches the parent width and stays 1:1
            const host = await skeleton.hostLocator.boundingBox();
            const box = await skeleton.containerLocator.boundingBox();
            expect(box?.width).toBeCloseTo(host?.width ?? 0, 0);
            expect(box?.height).toBeCloseTo(box?.width ?? 0, 0);
        });

        test('should fall back to the default pill height', async ({ page }) => {
            // Arrange - an invalid height leaves the pill at its default button size
            const skeleton = await loadSkeleton(page, { variant: 'pill', width: '200px', height: 'not-a-height' });

            // Assert - the default pill height is button-medium (48px)
            const box = await skeleton.containerLocator.boundingBox();
            expect(box?.height).toBe(48);
        });

        test('should fall back to the default star height', async ({ page }) => {
            // Arrange - an invalid height leaves each star at its default size
            const skeleton = await loadSkeleton(page, { variant: 'star', height: 'not-a-height', stars: 2 });

            // Assert - the default star size is spacing-e (24px), so two stars span 48px
            const box = await skeleton.containerLocator.boundingBox();
            expect(box?.width).toBe(48);
            expect(box?.height).toBe(24);
        });
    });

    test.describe('star variant', () => {
        const starCounts = [1, 5, 10];

        starCounts.forEach((stars) => {
            test(`should draw ${stars} star${stars === 1 ? '' : 's'}`, async ({ page }) => {
                // Arrange
                const skeleton = await loadSkeleton(page, { variant: 'star', stars });

                // Assert
                await expect(skeleton.starLocator).toHaveCount(stars);
            });
        });

        test('should clamp stars above the maximum to 10', async ({ page }) => {
            // Arrange
            const skeleton = await loadSkeleton(page, { variant: 'star', stars: 12 });

            // Assert
            await expect(skeleton.starLocator).toHaveCount(10);
        });

        test('should clamp stars below the minimum to 1', async ({ page }) => {
            // Arrange
            const skeleton = await loadSkeleton(page, { variant: 'star', stars: 0 });

            // Assert
            await expect(skeleton.starLocator).toHaveCount(1);
        });

        test('should fall back to 1 star when stars is not a number', async ({ page }) => {
            // Arrange
            const skeleton = await loadSkeleton(page, { variant: 'star', stars: 'not-a-number' });

            // Assert
            await expect(skeleton.starLocator).toHaveCount(1);
        });
    });

    test.describe('height resolution', () => {
        test('should set an absolute height', async ({ page }) => {
            // Arrange
            const skeleton = await loadSkeleton(page, { variant: 'box', width: '200px', height: '40px' });

            // Assert
            const box = await skeleton.containerLocator.boundingBox();
            expect(box?.height).toBe(40);
        });

        test('should set a spacing identifier height', async ({ page }) => {
            // Arrange
            const skeleton = await loadSkeleton(page, { variant: 'box', width: '200px', height: 'spacing-e' });

            // Assert
            const box = await skeleton.containerLocator.boundingBox();
            expect(box?.height).toBe(24);
        });

        // The pill's button-* heights (including the responsive pill) are not checked against
        // hard-coded values here: the "pill button height parity" block below compares each pill
        // against a real pie-button of the same size, so any drift in the shared button size mixin
        // is caught.
        test('should set a spacing identifier height on the circle variant', async ({ page }) => {
            // Arrange
            const skeleton = await loadSkeleton(page, { variant: 'circle', height: 'spacing-i' });

            // Assert
            const box = await skeleton.containerLocator.boundingBox();
            expect(box?.width).toBe(64);
            expect(box?.height).toBe(64);
        });

        test('should set a spacing identifier height on the pill variant', async ({ page }) => {
            // Arrange
            const skeleton = await loadSkeleton(page, { variant: 'pill', width: '200px', height: 'spacing-e' });

            // Assert
            const box = await skeleton.containerLocator.boundingBox();
            expect(box?.height).toBe(24);
        });

        test('should set a spacing identifier height on the star variant', async ({ page }) => {
            // Arrange
            const skeleton = await loadSkeleton(page, { variant: 'star', height: 'spacing-e', stars: 2 });

            // Assert
            const box = await skeleton.containerLocator.boundingBox();
            expect(box?.width).toBe(48);
            expect(box?.height).toBe(24);
        });

        test('should set a typography identifier line height on the text variant', async ({ page }) => {
            // Arrange
            const skeleton = await loadSkeleton(page, {
                variant: 'text', width: '200px', height: 'font-body-s-link', lines: 1,
            });

            // Assert - font-body-s-link has a 20px line height
            const box = await skeleton.lineLocator.first().boundingBox();
            expect(box?.height).toBe(20);
        });
    });

    test.describe('pill button height parity', () => {
        // The pill's button-* heights reuse the pie-button size mixin. Compare each against a real
        // pie-button of the same size, side by side, at a narrow and a wide viewport.
        const buttonSizes = ['xsmall', 'small-productive', 'small-expressive', 'medium', 'large'];
        const viewports: Array<[string, number]> = [['narrow', 375], ['wide', 1280]];

        buttonSizes.forEach((size) => {
            viewports.forEach(([viewportName, width]) => {
                test(`should match a ${size} pie-button at a ${viewportName} viewport`, async ({ page }) => {
                    // Arrange
                    await page.setViewportSize({ width, height: 800 });
                    const parityPage = new PieSkeletonButtonHeightParityPage(page);
                    await parityPage.load();
                    const pair = parityPage.pairFor(size);

                    // Act
                    const pillHeight = (await pair.locator('[data-test-id="pie-skeleton"]').boundingBox())?.height;
                    const buttonHeight = (await pair.locator('pie-button').boundingBox())?.height;

                    // Assert
                    expect(pillHeight).toBe(buttonHeight);
                });
            });
        });
    });

    test.describe('responsive pill height parity', () => {
        // `isResponsive` switches a pill with a button-* height to the wide button height above the
        // md breakpoint. Compare against a real responsive pie-button at both viewports.
        const buttonSizes = ['xsmall', 'small-productive', 'small-expressive', 'medium', 'large'];
        const viewports: Array<[string, number]> = [['narrow', 375], ['wide', 1280]];

        buttonSizes.forEach((size) => {
            viewports.forEach(([viewportName, width]) => {
                test(`should match a responsive ${size} pie-button at a ${viewportName} viewport`, async ({ page }) => {
                    // Arrange
                    await page.setViewportSize({ width, height: 800 });
                    const parityPage = new PieSkeletonButtonHeightParityPage(page);
                    await parityPage.load();
                    const pair = parityPage.responsivePairFor(size);

                    // Act
                    const pillHeight = (await pair.locator('[data-test-id="pie-skeleton"]').boundingBox())?.height;
                    const buttonHeight = (await pair.locator('pie-button').boundingBox())?.height;

                    // Assert
                    expect(pillHeight).toBe(buttonHeight);
                });
            });
        });
    });

    test.describe('isResponsive has no effect elsewhere', () => {
        const otherVariants = ['box', 'circle', 'text', 'star'];

        otherVariants.forEach((variant) => {
            test(`should not change the ${variant} variant`, async ({ page }) => {
                // Arrange - the height without isResponsive
                const withoutResponsive = await loadSkeleton(page, { variant, width: '200px', height: '48px' });
                const expected = (await withoutResponsive.containerLocator.boundingBox())?.height;

                // Act - the height with isResponsive
                const withResponsive = await loadSkeleton(page, {
                    variant, width: '200px', height: '48px', isResponsive: true,
                });
                const actual = (await withResponsive.containerLocator.boundingBox())?.height;

                // Assert
                expect(actual).toBe(expected);
            });
        });

        const nonButtonHeights = ['spacing-e', '40px'];

        nonButtonHeights.forEach((height) => {
            test(`should not change a pill with a ${height} height`, async ({ page }) => {
                // Arrange - the height without isResponsive
                const withoutResponsive = await loadSkeleton(page, { variant: 'pill', width: '200px', height });
                const expected = (await withoutResponsive.containerLocator.boundingBox())?.height;

                // Act - the height with isResponsive
                const withResponsive = await loadSkeleton(page, {
                    variant: 'pill', width: '200px', height, isResponsive: true,
                });
                const actual = (await withResponsive.containerLocator.boundingBox())?.height;

                // Assert
                expect(actual).toBe(expected);
            });
        });
    });

    test.describe('percentage sizing', () => {
        test('should resolve a box percentage width against the parent', async ({ page }) => {
            // Arrange
            const percentagePage = new PieSkeletonPercentageSizingPage(page);
            await percentagePage.load();

            // Assert - the container is 400px wide, so 50% is 200px
            const box = await percentagePage.skeletonIn('box-width').boundingBox();
            expect(box?.width).toBe(200);
        });

        test('should resolve a box percentage height against the parent', async ({ page }) => {
            // Arrange
            const percentagePage = new PieSkeletonPercentageSizingPage(page);
            await percentagePage.load();

            // Assert - the container is 400px tall, so 50% is 200px
            const box = await percentagePage.skeletonIn('box-height').boundingBox();
            expect(box?.height).toBe(200);
        });

        test('should resolve a pill percentage width against the parent', async ({ page }) => {
            // Arrange
            const percentagePage = new PieSkeletonPercentageSizingPage(page);
            await percentagePage.load();

            // Assert
            const box = await percentagePage.skeletonIn('pill-width').boundingBox();
            expect(box?.width).toBe(200);
        });

        test('should resolve a circle percentage height against the parent, staying 1:1', async ({ page }) => {
            // Arrange
            const percentagePage = new PieSkeletonPercentageSizingPage(page);
            await percentagePage.load();

            // Assert
            const box = await percentagePage.skeletonIn('circle-height').boundingBox();
            expect(box?.width).toBe(200);
            expect(box?.height).toBe(200);
        });
    });

    test.describe('width inside a non-stretch flex container', () => {
        // A percentage width must resolve against the container, not a shrink-wrapped host, even
        // when the flex container does not stretch its items (align-items: flex-start).
        const cases: Array<[string, number]> = [
            // [case, the width as a fraction of the container]
            ['box-full', 1],
            ['box-half', 0.5],
            ['text-half', 0.5],
            ['pill-half', 0.5],
        ];

        cases.forEach(([caseName, fraction]) => {
            test(`should resolve the ${caseName} width against the flex container`, async ({ page }) => {
                // Arrange
                const flexPage = new PieSkeletonFlexSizingPage(page);
                await flexPage.load();
                const containerWidth = (await flexPage.containerLocator.boundingBox())?.width ?? 0;

                // Act
                const skeletonWidth = (await flexPage.skeletonIn(caseName).boundingBox())?.width ?? 0;

                // Assert
                expect(skeletonWidth).toBeCloseTo(containerWidth * fraction, 0);
            });
        });
    });

    test.describe('shapes do not fill a flex container', () => {
        // `circle` and `star` ignore width, so their host must size to the shape, not the container.
        test('should size a circle to its shape', async ({ page }) => {
            // Arrange
            const flexPage = new PieSkeletonFlexSizingPage(page);
            await flexPage.load();
            const containerWidth = (await flexPage.containerLocator.boundingBox())?.width ?? 0;

            // Act
            const host = await flexPage.hostIn('circle').boundingBox();

            // Assert - the circle is 40px wide (its height), not the 500px container
            expect(host?.width).toBe(40);
            expect(host?.width).toBeLessThan(containerWidth);
        });

        test('should size a star row to its shape', async ({ page }) => {
            // Arrange
            const flexPage = new PieSkeletonFlexSizingPage(page);
            await flexPage.load();
            const containerWidth = (await flexPage.containerLocator.boundingBox())?.width ?? 0;

            // Act
            const host = await flexPage.hostIn('star').boundingBox();

            // Assert - 3 stars of spacing-e (24px) is 72px, not the 500px container
            expect(host?.width).toBe(72);
            expect(host?.width).toBeLessThan(containerWidth);
        });
    });

    test.describe('circle variant', () => {
        test('should size a circle by its height and ignore width', async ({ page }) => {
            // Arrange
            const skeleton = await loadSkeleton(page, { variant: 'circle', width: '200px', height: '80px' });

            // Assert
            const box = await skeleton.containerLocator.boundingBox();
            expect(box?.width).toBe(80);
            expect(box?.height).toBe(80);
        });
    });

    test.describe('star variant sizing', () => {
        test('should size the row from the star size and number of stars, ignoring width', async ({ page }) => {
            // Arrange
            const skeleton = await loadSkeleton(page, {
                variant: 'star', width: '500px', height: '20px', stars: 2,
            });

            // Assert - 2 stars of 20px, so the row is 40px wide regardless of the width prop
            const box = await skeleton.containerLocator.boundingBox();
            expect(box?.width).toBe(40);
            expect(box?.height).toBe(20);
        });
    });

    test.describe('box variant', () => {
        test('should apply the default 1by1 aspect ratio', async ({ page }) => {
            // Arrange
            const skeleton = await loadSkeleton(page, { variant: 'box', width: '200px' });

            // Assert
            const box = await skeleton.containerLocator.boundingBox();
            expect(box?.height).toBe(200);
        });

        const aspectRatios: Array<[string, number]> = [
            ['1by1', 1],
            ['4by3', 4 / 3],
            ['16by9', 16 / 9],
            ['3by4', 3 / 4],
            ['9by16', 9 / 16],
        ];

        aspectRatios.forEach(([aspectRatio, ratio]) => {
            test(`should apply the ${aspectRatio} aspect ratio`, async ({ page }) => {
                // Arrange
                const skeleton = await loadSkeleton(page, { variant: 'box', width: '200px', aspectRatio });

                // Assert - the height is the width divided by the ratio
                const box = await skeleton.containerLocator.boundingBox();
                expect(box?.height).toBeCloseTo(200 / ratio, 0);
            });
        });

        test('should prioritise an explicit height over the aspect ratio', async ({ page }) => {
            // Arrange
            const skeleton = await loadSkeleton(page, {
                variant: 'box', width: '200px', height: '100px', aspectRatio: '4by3',
            });

            // Assert
            const box = await skeleton.containerLocator.boundingBox();
            expect(box?.height).toBe(100);
        });
    });

    test.describe('border radius', () => {
        const borderRadii = [
            'radius-rounded-none',
            'radius-rounded-a',
            'radius-rounded-b',
            'radius-rounded-c',
            'radius-rounded-d',
            'radius-rounded-e',
            'radius-rounded-f',
            'radius-rounded-g',
        ];

        borderRadii.forEach((borderRadius) => {
            test(`should apply the ${borderRadius} corner radius`, async ({ page }) => {
                // Arrange
                const skeleton = await loadSkeleton(page, { variant: 'box', width: '200px', borderRadius });

                // Assert
                await expect(skeleton.containerLocator).toHaveClass(new RegExp(`c-skeleton--${borderRadius}`));
            });
        });

        test('should fall back to radius-rounded-b for an unsupported value', async ({ page }) => {
            // Arrange
            const skeleton = await loadSkeleton(page, {
                variant: 'box', width: '200px', borderRadius: 'radius-rounded-z',
            });

            // Assert
            await expect(skeleton.containerLocator).toHaveClass(/c-skeleton--radius-rounded-b/);
        });
    });

    test.describe('prop applicability', () => {
        // `lines` and `stars` only apply to their own variant; `borderRadius` and `aspectRatio`
        // only apply to `box`; `width` is ignored by `circle` and `star` (covered by the circle and
        // star sizing tests above).
        const nonTextVariants = ['box', 'circle', 'pill', 'star'];
        const nonStarVariants = ['box', 'circle', 'pill', 'text'];
        const nonBoxVariants = ['circle', 'pill', 'text', 'star'];

        // A height valid for the variant, so the ignored prop is the only variable.
        const heightFor = (variant: string) => (variant === 'text' ? 'font-body-l' : '48px');

        test.describe('lines', () => {
            nonTextVariants.forEach((variant) => {
                test(`should be ignored by the ${variant} variant`, async ({ page }) => {
                    // Arrange
                    const skeleton = await loadSkeleton(page, {
                        variant, width: '200px', height: heightFor(variant), lines: 5,
                    });

                    // Assert - no text lines are rendered
                    await expect(skeleton.lineLocator).toHaveCount(0);
                });
            });
        });

        test.describe('stars', () => {
            nonStarVariants.forEach((variant) => {
                test(`should be ignored by the ${variant} variant`, async ({ page }) => {
                    // Arrange
                    const skeleton = await loadSkeleton(page, {
                        variant, width: '200px', height: heightFor(variant), stars: 5,
                    });

                    // Assert - no stars are rendered
                    await expect(skeleton.starLocator).toHaveCount(0);
                });
            });
        });

        test.describe('borderRadius', () => {
            nonBoxVariants.forEach((variant) => {
                test(`should be ignored by the ${variant} variant`, async ({ page }) => {
                    // Arrange
                    const skeleton = await loadSkeleton(page, {
                        variant, width: '200px', height: heightFor(variant), borderRadius: 'radius-rounded-g',
                    });

                    // Assert - the radius class is not applied
                    await expect(skeleton.containerLocator).not.toHaveClass(/c-skeleton--radius-rounded-g/);
                });
            });
        });

        test.describe('aspectRatio', () => {
            nonBoxVariants.forEach((variant) => {
                test(`should be ignored by the ${variant} variant`, async ({ page }) => {
                    // Arrange
                    const skeleton = await loadSkeleton(page, {
                        variant, width: '200px', height: heightFor(variant), aspectRatio: '4by3',
                    });

                    // Assert - the aspect ratio class is not applied
                    await expect(skeleton.containerLocator).not.toHaveClass(/c-skeleton--4by3/);
                });
            });
        });
    });

    test.describe('inapplicable heights are ignored', () => {
        // Each variant falls back to its default height when given a height it does not accept:
        // - `text` only accepts typography identifiers
        // - `pill` only accepts button-* (and spacing or absolute) heights
        // - `star` ignores percentages
        // - `box` and `circle` accept neither typography identifiers nor button-* heights
        const cases: Array<[string, string[]]> = [
            // [variant, heights the variant does not accept]
            ['box', ['font-body-l', 'button-medium']],
            ['circle', ['font-body-l', 'button-medium']],
            ['pill', ['font-body-l']],
            ['text', ['button-medium']],
            ['star', ['font-body-l', 'button-medium', '50%']],
        ];

        cases.forEach(([variant, heights]) => {
            heights.forEach((height) => {
                test(`should ignore the ${height} height on the ${variant} variant`, async ({ page }) => {
                    // Arrange
                    const skeleton = await loadSkeleton(page, { variant, width: '200px', height });

                    // Assert - the variant keeps its default height
                    if (variant === 'box') {
                        const box = await skeleton.containerLocator.boundingBox();
                        expect(box?.height).toBe(200);
                    } else if (variant === 'circle') {
                        const host = await skeleton.hostLocator.boundingBox();
                        const box = await skeleton.containerLocator.boundingBox();
                        expect(box?.width).toBeCloseTo(host?.width ?? 0, 0);
                        expect(box?.height).toBeCloseTo(box?.width ?? 0, 0);
                    } else if (variant === 'pill') {
                        const box = await skeleton.containerLocator.boundingBox();
                        expect(box?.height).toBe(48);
                    } else if (variant === 'text') {
                        const box = await skeleton.lineLocator.first().boundingBox();
                        expect(box?.height).toBe(24);
                    } else {
                        // star
                        const box = await skeleton.containerLocator.boundingBox();
                        expect(box?.width).toBe(24);
                        expect(box?.height).toBe(24);
                    }
                });
            });
        });
    });

    test.describe('non-typography heights ignored by text', () => {
        const ignoredHeights = ['40px', '50%', 'spacing-e'];

        ignoredHeights.forEach((height) => {
            test(`should ignore the ${height} height`, async ({ page }) => {
                // Arrange
                const skeleton = await loadSkeleton(page, {
                    variant: 'text', width: '200px', height, lines: 1,
                });

                // Assert - the line keeps the default font-body-l line height (24px)
                const box = await skeleton.lineLocator.first().boundingBox();
                expect(box?.height).toBe(24);
            });
        });
    });

    test.describe('accessibility', () => {
        const variants = ['box', 'circle', 'pill', 'text', 'star'];

        variants.forEach((variant) => {
            test(`should hide the ${variant} variant from assistive technology and interaction`, async ({ page }) => {
                // Arrange
                const skeleton = await loadSkeleton(page, { variant, width: '200px', height: '48px' });

                // Assert - hidden from assistive technology
                await expect(skeleton.containerLocator).toHaveAttribute('aria-hidden', 'true');

                // Assert - not focusable and no tabindex
                const isFocusable = await skeleton.hostLocator.evaluate((el) => {
                    (el as HTMLElement).focus();
                    return document.activeElement === el || el.shadowRoot?.activeElement != null;
                });
                expect(isFocusable).toBe(false);
                await expect(skeleton.hostLocator).not.toHaveAttribute('tabindex');

                // Assert - pointer events disabled
                const pointerEvents = await skeleton.hostLocator.evaluate((el) => getComputedStyle(el).pointerEvents);
                expect(pointerEvents).toBe('none');
            });
        });
    });

    test.describe('reduced motion', () => {
        test('should animate the shimmer by default', async ({ page }) => {
            // Arrange - no motion preference. The control proves the shimmer is otherwise running.
            const skeleton = await loadSkeleton(page, { variant: 'box', width: '200px', height: '48px' });

            // Assert
            const animationName = await skeleton.containerLocator.evaluate((el) => getComputedStyle(el).animationName);
            expect(animationName).toBe('skeletonShimmer');
        });

        const shapes = ['box', 'circle', 'pill'];

        shapes.forEach((variant) => {
            test(`should not animate the ${variant} shape when the user prefers reduced motion`, async ({ page }) => {
                // Arrange
                await page.emulateMedia({ reducedMotion: 'reduce' });
                const skeleton = await loadSkeleton(page, { variant, width: '200px', height: '48px' });

                // Assert
                const animationName = await skeleton.containerLocator.evaluate((el) => getComputedStyle(el).animationName);
                expect(animationName).toBe('none');
            });
        });

        test('should not animate the star shimmer when the user prefers reduced motion', async ({ page }) => {
            // Arrange
            await page.emulateMedia({ reducedMotion: 'reduce' });
            const skeleton = await loadSkeleton(page, { variant: 'star', stars: 1 });

            // Assert
            const animationName = await skeleton.starLocator.first().evaluate((el) => getComputedStyle(el).animationName);
            expect(animationName).toBe('none');
        });

        test('should not animate the text line shimmer when the user prefers reduced motion', async ({ page }) => {
            // Arrange
            await page.emulateMedia({ reducedMotion: 'reduce' });
            const skeleton = await loadSkeleton(page, {
                variant: 'text', width: '200px', height: 'font-body-l', lines: 1,
            });

            // Assert
            const animationName = await skeleton.lineLocator.first().evaluate((el) => getComputedStyle(el, '::after').animationName);
            expect(animationName).toBe('none');
        });
    });

    test.describe('RTL', () => {
        test('should reverse the shimmer direction in RTL', async ({ page }) => {
            // Arrange
            const skeleton = await loadSkeleton(page, {}, { writingDirection: 'rtl' });

            // Assert
            const animationDirection = await skeleton.containerLocator.evaluate((el) => getComputedStyle(el).animationDirection);
            expect(animationDirection).toBe('reverse');
        });

        test('should keep the shimmer direction normal in LTR', async ({ page }) => {
            // Arrange
            const skeleton = await loadSkeleton(page);

            // Assert
            const animationDirection = await skeleton.containerLocator.evaluate((el) => getComputedStyle(el).animationDirection);
            expect(animationDirection).toBe('normal');
        });
    });

    test.describe('accessible loading region', () => {
        test('should step from idle to loading to loaded', async ({ page }) => {
            // Arrange
            const loadingRegionPage = new PieSkeletonAccessibleLoadingRegionPage(page);
            await loadingRegionPage.load();

            // Assert - the region starts idle: not busy, no skeletons, no content, no message.
            // The polite live region is on the message, not on the busy container.
            await expect(loadingRegionPage.regionLocator).toHaveAttribute('aria-busy', 'false');
            await expect(loadingRegionPage.regionLocator).not.toHaveAttribute('aria-live');
            await expect(loadingRegionPage.messageLocator).toHaveAttribute('aria-live', 'polite');
            await expect(loadingRegionPage.messageLocator).toHaveText('');
            await expect(loadingRegionPage.skeletonContentLocator).toBeHidden();
            await expect(loadingRegionPage.loadedContentLocator).toBeHidden();

            // Act - step into loading
            await loadingRegionPage.loadButtonLocator.click();

            // Assert - the region is busy, shows the skeletons and announces the loading message
            await expect(loadingRegionPage.regionLocator).toHaveAttribute('aria-busy', 'true');
            await expect(loadingRegionPage.messageLocator).toHaveText('Loading restaurants');
            await expect(loadingRegionPage.skeletonContentLocator).toBeVisible();
            await expect(loadingRegionPage.loadedContentLocator).toBeHidden();

            // Act - step into loaded
            await loadingRegionPage.loadButtonLocator.click();

            // Assert - the region is no longer busy, the skeletons are hidden and the live region
            // announces that loading has finished
            await expect(loadingRegionPage.regionLocator).toHaveAttribute('aria-busy', 'false');
            await expect(loadingRegionPage.messageLocator).toHaveText('Restaurants loaded');
            await expect(loadingRegionPage.skeletonContentLocator).toBeHidden();
            await expect(loadingRegionPage.loadedContentLocator).toBeVisible();
        });
    });
});
