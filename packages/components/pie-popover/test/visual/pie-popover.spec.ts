import { test, expect, type Page } from '@playwright/test';
import percySnapshot from '@percy/playwright';
import { BasePage } from '@justeattakeaway/pie-webc-testing/src/helpers/page-object/base-page.ts';

const positions = ['bottom-start', 'bottom-end', 'top-start', 'top-end'] as const;
const DESKTOP = { widths: [1280], enableJavaScript: true };
const MOBILE = { widths: [360], enableJavaScript: true };

const placementDescriptions: Record<typeof positions[number], string> = {
    'bottom-start': 'below the trigger aligned to its start edge',
    'bottom-end': 'below the trigger aligned to its end edge',
    'top-start': 'above the trigger aligned to its start edge',
    'top-end': 'above the trigger aligned to its end edge',
};

/** Caption rendered into the fixture so a snapshot identifies its own placement. */
const placementCaption = (position: typeof positions[number], direction: 'ltr' | 'rtl') => (
    `${position} - ${placementDescriptions[position]} - ${direction}`
);

const loadVisual = async (
    page: Page,
    args: Record<string, unknown> = {},
    direction: 'ltr' | 'rtl' = 'ltr',
    mode: 'light' | 'dark' = 'light',
) => {
    const basePage = new BasePage(page, 'popover--visual');
    await basePage.load(args, { writingDirection: direction });
    await page.evaluate((colorMode) => {
        document.documentElement.setAttribute('data-color-mode', colorMode);
    }, mode);

    const panel = page.locator('#visual-panel');
    const surface = panel.getByTestId('pie-popover');
    if (args.isOpen === false) {
        await expect(surface).toBeHidden();
    } else {
        await expect(surface).toBeVisible();
        await expect.poll(() => panel.evaluate((element) => element.style.getPropertyValue('--popover-left'))).not.toBe('');
    }

    // Check the actual token, not just the theme attribute: this catches a light-only fixture.
    const colors = await page.evaluate((colorMode) => {
        const style = getComputedStyle(document.documentElement);
        return {
            surface: style.getPropertyValue('--dt-color-container-default').trim(),
            expected: style.getPropertyValue(colorMode === 'dark' ? '--dt-color-truffle-90' : '--dt-color-white').trim(),
        };
    }, mode);
    expect(colors.expected).not.toBe('');
    expect(colors.surface).toBe(colors.expected);
    const anchorWidth = await page.getByTestId('visual-anchor').evaluate((element) => element.getBoundingClientRect().width);
    expect(anchorWidth).toBeGreaterThan(page.viewportSize()?.width === 360 ? 250 : 300);
};

const expectPlacement = async (page: Page, position: string, direction: 'ltr' | 'rtl') => {
    const trigger = page.getByTestId('visual-trigger');
    const panel = page.locator('#visual-panel');
    await expect(panel).toHaveJSProperty('position', position);
    await expect.poll(async () => {
        const [triggerBox, surfaceBox] = await Promise.all([trigger.boundingBox(), panel.getByTestId('pie-popover').boundingBox()]);
        if (!triggerBox || !surfaceBox) return false;
        const alignRight = position.endsWith('end') !== (direction === 'rtl');
        const edge = alignRight ? triggerBox.x + triggerBox.width : triggerBox.x;
        const surfaceEdge = alignRight ? surfaceBox.x + surfaceBox.width : surfaceBox.x;
        const gap = position.startsWith('top')
            ? triggerBox.y - surfaceBox.y - surfaceBox.height
            : surfaceBox.y - triggerBox.y - triggerBox.height;
        return Math.abs(edge - surfaceEdge) < 1 && Math.abs(gap - 8) < 1;
    }).toBe(true);
};

test.describe('PiePopover - Visual tests', () => {
    test('should display the closed trigger without a surface', async ({ page }) => {
        await loadVisual(page, { isOpen: false, caption: 'closed - no surface' });
        await percySnapshot(page, 'PiePopover - Closed - ltr', DESKTOP);
    });

    (['light', 'dark'] as const).forEach((mode) => {
        (['ltr', 'rtl'] as const).forEach((direction) => {
            positions.forEach((position) => {
                test(`should display the surface ${placementDescriptions[position]} in ${direction} and ${mode} mode`, async ({ page }) => {
                    await loadVisual(page, { position, caption: placementCaption(position, direction) }, direction, mode);
                    await expectPlacement(page, position, direction);
                    await percySnapshot(page, `PiePopover - ${position} (${placementDescriptions[position]}) - ${direction} - ${mode}`, DESKTOP);
                });
            });
        });
    });

    const scenarios = [
        { id: 'short', name: 'Short content - default minimum width', width: '160px' },
        { id: 'wide', name: 'Wide content - content-sized width' },
        { id: 'fixed', name: 'Fixed width', width: '280px' },
        { id: 'min-width', name: 'Custom minimum width', width: '240px' },
        { id: 'max-width', name: 'Custom maximum width and wrapping', width: '180px' },
        { id: 'below-min', name: 'Width below default minimum', width: '120px' },
        { id: 'long', name: 'Height-constrained scrollable content', width: '220px' },
        { id: 'custom', name: 'Custom surface and offset', width: '220px' },
        { id: 'scaled', name: 'Scaled containing block' },
        { id: 'clipped', name: 'Clipping container - no automatic flip' },
    ] satisfies Array<{ id: string; name: string; width?: string }>;

    scenarios.forEach(({ id, name, width }) => {
        test(`should display ${name}`, async ({ page }) => {
            await loadVisual(page, { scenario: id, caption: name });
            const surface = page.locator('#visual-panel').getByTestId('pie-popover');
            if (width) await expect(surface).toHaveCSS('width', width);
            if (id === 'wide') {
                const box = await surface.boundingBox();
                if (!box) throw new Error('Expected the surface to be visible');
                expect(box.width).toBeGreaterThan(160);
                expect(box.x + box.width).toBeLessThan(1280);
            }
            if (id === 'clipped') {
                const [surfaceBox, anchorBox] = await Promise.all([surface.boundingBox(), page.getByTestId('visual-anchor').boundingBox()]);
                if (!surfaceBox || !anchorBox) throw new Error('Expected the surface and clipping container');
                expect(surfaceBox.y + surfaceBox.height).toBeGreaterThan(anchorBox.y + anchorBox.height);
            }
            if (id === 'long') {
                await expect(surface).toHaveCSS('max-height', '144px');
                expect(await surface.evaluate((element) => element.scrollHeight)).toBeGreaterThan(144);
                await expect(page.getByTestId('visual-actions')).toHaveCSS('row-gap', '8px');
            }
            await percySnapshot(page, `PiePopover - ${name} - ltr`, DESKTOP);
        });
    });

    test('should display an icon-button trigger and aligned surface', async ({ page }) => {
        await loadVisual(page, {
            triggerType: 'icon-button',
            position: 'bottom-end',
            caption: placementCaption('bottom-end', 'ltr'),
        });
        await percySnapshot(page, `PiePopover - Icon button trigger - bottom-end (${placementDescriptions['bottom-end']}) - ltr`, DESKTOP);
    });

    test('should display a focused control after scrolling constrained content', async ({ page }) => {
        await loadVisual(page, { scenario: 'long', caption: 'scrolled keyboard focus' });
        await page.getByTestId('visual-trigger').locator('button').focus();
        await page.keyboard.press('Tab');
        await expect(page.getByTestId('visual-option-0').locator('button')).toBeFocused();
        await page.keyboard.press('Tab');
        await page.keyboard.press('Tab');
        await page.keyboard.press('Tab');
        await page.keyboard.press('Tab');
        await page.keyboard.press('Tab');
        await page.keyboard.press('Tab');
        await page.keyboard.press('Tab');
        await page.keyboard.press('Tab');
        await page.keyboard.press('Tab');
        const focused = page.getByTestId('visual-option-9').locator('button');
        const surface = page.locator('#visual-panel').getByTestId('pie-popover');
        await expect(focused).toBeFocused();
        await expect.poll(() => surface.evaluate((element) => element.scrollTop)).toBeGreaterThan(0);
        await expect.poll(() => focused.evaluate((element) => element.matches(':focus-visible'))).toBe(true);
        await expect.poll(() => focused.evaluate((element) => getComputedStyle(element).boxShadow)).not.toBe('none');
        const [focusedBox, surfaceBox] = await Promise.all([focused.boundingBox(), surface.boundingBox()]);
        if (!focusedBox || !surfaceBox) throw new Error('Expected the focused control and surface');
        // PIE's focus ring extends 4px beyond the button's border box.
        expect(focusedBox.y).toBeGreaterThanOrEqual(surfaceBox.y + 4);
        expect(focusedBox.y + focusedBox.height).toBeLessThanOrEqual(surfaceBox.y + surfaceBox.height - 3);

        // Preserve the PIE button's actual keyboard focus ring in Percy's reconstructed shadow DOM.
        await focused.evaluate((element) => {
            const button = element as HTMLElement;
            const computed = getComputedStyle(button);
            button.style.boxShadow = computed.boxShadow;
            button.style.outline = computed.outline;
        });
        await percySnapshot(page, 'PiePopover - Scrolled keyboard focus - ltr', DESKTOP);
    });

    (['ltr', 'rtl'] as const).forEach((direction) => {
        test(`should display a constrained popover at a narrow viewport in ${direction} @mobile`, async ({ page }) => {
            await page.setViewportSize({ width: 360, height: 800 });
            await loadVisual(page, {
                scenario: 'narrow',
                position: 'bottom-end',
                caption: placementCaption('bottom-end', direction),
            }, direction);
            await expectPlacement(page, 'bottom-end', direction);
            const [trigger, surface] = await Promise.all([
                page.getByTestId('visual-trigger').boundingBox(),
                page.locator('#visual-panel').getByTestId('pie-popover').boundingBox(),
            ]);
            if (!trigger || !surface) throw new Error('Expected the trigger and surface to be visible');
            expect(surface.x).toBeGreaterThanOrEqual(0);
            expect(surface.x + surface.width).toBeLessThanOrEqual(360);
            await percySnapshot(page, `PiePopover - Narrow viewport - ${direction}`, MOBILE);
        });
    });
});
