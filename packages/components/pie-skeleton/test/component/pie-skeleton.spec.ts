import { test, expect, type Page } from '@playwright/test';
import { PieSkeletonDefaultPage } from '../helpers/page-object/pie-skeleton-default.page.ts';
import { PieSkeletonAccessibleLoadingRegionPage } from '../helpers/page-object/pie-skeleton-accessible-loading-region.page.ts';
import { PieSkeletonPercentageSizingPage } from '../helpers/page-object/pie-skeleton-percentage-sizing.page.ts';
import { PieSkeletonButtonHeightParityPage } from '../helpers/page-object/pie-skeleton-button-height-parity.page.ts';
import { PieSkeletonFlexSizingPage } from '../helpers/page-object/pie-skeleton-flex-sizing.page.ts';
import { PieSkeletonFlexRowPage } from '../helpers/page-object/pie-skeleton-flex-row.page.ts';
import { PieSkeletonDisplayModesPage } from '../helpers/page-object/pie-skeleton-display-modes.page.ts';
import { PieSkeletonStarMinWidthPage } from '../helpers/page-object/pie-skeleton-star-min-width.page.ts';
import {
    aspectRatios,
    backgroundColorClassNames,
    borderRadii,
    buttonSizes,
    variants,
} from '../../src/defs.ts';

/**
 * The pie-button size names a pill can match, i.e. the `button-*` height names without the
 * `button-` prefix.
 */
const pieButtonSizes = buttonSizes.map((height) => height.replace('button-', ''));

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
        Object.entries(backgroundColorClassNames).forEach(([value, className]) => {
            test(`should apply the ${value} background colour`, async ({ page }) => {
                // Arrange
                const skeleton = await loadSkeleton(page, { width: '200px', backgroundColor: value });

                // Assert
                await expect(skeleton.containerLocator).toHaveClass(new RegExp(className));
            });
        });
    });

    test.describe('width on the host', () => {
        // Width is not a prop: it is set on the host element, so it lives on the element that is the
        // flex/grid item. The inner shape fills the host.
        test('should size the box to the host width', async ({ page }) => {
            // Arrange
            const skeleton = await loadSkeleton(page, { variant: 'box', width: '120px' });

            // Assert
            const host = await skeleton.hostLocator.boundingBox();
            const box = await skeleton.containerLocator.boundingBox();
            expect(host?.width).toBe(120);
            expect(box?.width).toBe(120);
        });

        test('should size the pill to the host width', async ({ page }) => {
            // Arrange
            const skeleton = await loadSkeleton(page, { variant: 'pill', width: '120px', height: 'button-medium' });

            // Assert
            const host = await skeleton.hostLocator.boundingBox();
            const box = await skeleton.containerLocator.boundingBox();
            expect(host?.width).toBe(120);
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
        const viewports: Array<[string, number]> = [['narrow', 375], ['wide', 1280]];

        pieButtonSizes.forEach((size) => {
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
        const viewports: Array<[string, number]> = [['narrow', 375], ['wide', 1280]];

        pieButtonSizes.forEach((size) => {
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
        const otherVariants = variants.filter((variant) => variant !== 'pill');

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

    test.describe('flex row sizing', () => {
        // A flex row with a gap. The box host previously filled the row, reserving all the space
        // and pushing the text bar to the right. Each skeleton must now take its own width, matching
        // the equivalent row of plain divs.
        test('should size each skeleton to its own width, not the row', async ({ page }) => {
            // Arrange
            const flexRowPage = new PieSkeletonFlexRowPage(page);
            await flexRowPage.load();

            // Act
            const boxHost = await flexRowPage.hostIn('box').boundingBox();
            const textHost = await flexRowPage.hostIn('text').boundingBox();

            // Assert
            expect(boxHost?.width).toBe(32);
            expect(textHost?.width).toBe(210);
        });

        test('should match the widths of the equivalent row of plain divs', async ({ page }) => {
            // Arrange
            const flexRowPage = new PieSkeletonFlexRowPage(page);
            await flexRowPage.load();

            // Act
            const boxWidth = (await flexRowPage.hostIn('box').boundingBox())?.width;
            const textWidth = (await flexRowPage.hostIn('text').boundingBox())?.width;
            const divWidths = await flexRowPage.divRowLocator
                .locator('div')
                .evaluateAll((els) => els.map((el) => el.getBoundingClientRect().width));

            // Assert
            expect(boxWidth).toBe(divWidths[0]);
            expect(textWidth).toBe(divWidths[1]);
        });

        test('should keep the gap between the skeletons', async ({ page }) => {
            // Arrange
            const flexRowPage = new PieSkeletonFlexRowPage(page);
            await flexRowPage.load();

            // Act
            const box = await flexRowPage.hostIn('box').boundingBox();
            const text = await flexRowPage.hostIn('text').boundingBox();
            const gap = (text?.x ?? 0) - ((box?.x ?? 0) + (box?.width ?? 0));

            // Assert
            expect(gap).toBe(24);
        });
    });

    test.describe('display modes', () => {
        // A box skeleton with an absolute width must take that width in every common display mode,
        // rather than filling its container. `align-items: flex-start` is the mode that previously
        // collapsed a percentage width.
        const modes = ['block', 'flex-row', 'flex-row-start', 'flex-column', 'flex-column-start', 'grid'];

        modes.forEach((mode) => {
            test(`should size the box to its host width in a ${mode} container`, async ({ page }) => {
                // Arrange
                const displayModesPage = new PieSkeletonDisplayModesPage(page);
                await displayModesPage.load();

                // Act
                const host = await displayModesPage.hostIn(mode, 'box').boundingBox();
                const containerWidth = (await displayModesPage.containerFor(mode).boundingBox())?.width ?? 0;

                // Assert
                expect(host?.width).toBe(80);
                expect(host?.width).toBeLessThan(containerWidth);
            });

            test(`should keep the star row at its shape width in a ${mode} container`, async ({ page }) => {
                // Arrange
                const displayModesPage = new PieSkeletonDisplayModesPage(page);
                await displayModesPage.load();

                // Act
                const starRow = await displayModesPage.innerIn(mode, 'star').boundingBox();

                // Assert - 3 stars of spacing-e (24px) = 72px
                expect(starRow?.width).toBe(72);
            });
        });
    });

    test.describe('star width guard', () => {
        test('should not shrink a star row below the width its stars occupy', async ({ page }) => {
            // Arrange - the host asks for 20px, less than the 72px the stars need
            const starPage = new PieSkeletonStarMinWidthPage(page);
            await starPage.load();

            // Act
            const host = await starPage.hostLocator.boundingBox();
            const starRow = await starPage.starRowLocator.boundingBox();

            // Assert - `min-inline-size` keeps the host at the star-row width, so nothing is clipped
            expect(host?.width).toBe(72);
            expect(starRow?.width).toBe(72);
            await expect(starPage.starLocator).toHaveCount(3);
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

        aspectRatios.forEach((aspectRatio) => {
            test(`should apply the ${aspectRatio} aspect ratio`, async ({ page }) => {
                // Arrange
                const skeleton = await loadSkeleton(page, { variant: 'box', width: '200px', aspectRatio });

                // Assert - the height is the width divided by the ratio (e.g. `4by3` is 4 / 3)
                const [widthPart, heightPart] = aspectRatio.split('by').map(Number);
                const box = await skeleton.containerLocator.boundingBox();
                expect(box?.height).toBeCloseTo(200 / (widthPart / heightPart), 0);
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
        const nonTextVariants = variants.filter((variant) => variant !== 'text');
        const nonStarVariants = variants.filter((variant) => variant !== 'star');
        const nonBoxVariants = variants.filter((variant) => variant !== 'box');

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

        const shapes = variants.filter((variant) => variant !== 'star' && variant !== 'text');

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
