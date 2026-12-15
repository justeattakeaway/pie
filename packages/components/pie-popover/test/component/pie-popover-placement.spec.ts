import { test, expect, type Page } from '@playwright/test';
import { BasePage } from '@justeattakeaway/pie-webc-testing/src/helpers/page-object/base-page.ts';

const positions = ['bottom-start', 'bottom-end', 'top-start', 'top-end'] as const;

const loadPlacement = async (page: Page, position = 'bottom-start', direction = 'ltr') => {
    const basePage = new BasePage(page, 'popover--placement');
    await basePage.load({ position });
    await page.getByTestId('placement-anchor').evaluate((element, dir) => { element.setAttribute('dir', dir); }, direction);
    return basePage;
};

const expectPlacement = async (page: Page, position: string, direction: string) => {
    const trigger = page.getByTestId('placement-trigger');
    const surface = page.locator('#placement-panel').getByTestId('pie-popover');
    await expect.poll(async () => {
        const [triggerBox, surfaceBox] = await Promise.all([trigger.boundingBox(), surface.boundingBox()]);
        if (!triggerBox || !surfaceBox) return false;

        const alignRight = position.endsWith('end') !== (direction === 'rtl');
        const edge = alignRight ? triggerBox.x + triggerBox.width : triggerBox.x;
        const surfaceEdge = alignRight ? surfaceBox.x + surfaceBox.width : surfaceBox.x;
        const gap = position.startsWith('top')
            ? triggerBox.y - (surfaceBox.y + surfaceBox.height)
            : surfaceBox.y - (triggerBox.y + triggerBox.height);
        return Math.abs(edge - surfaceEdge) < 1 && Math.abs(gap - 8) < 1;
    }).toBe(true);
};

test.describe('PiePopover - placement and sizing', () => {
    test('should default to bottom-start and fall back for an invalid placement', async ({ page }) => {
        await loadPlacement(page);
        const panel = page.locator('#placement-panel');
        await expect(panel).toHaveJSProperty('position', 'bottom-start');
        await panel.evaluate(async (element) => {
            const popover = element as HTMLElementTagNameMap['pie-popover'];
            popover.setAttribute('position', 'invalid');
            await popover.updateComplete;
        });
        await expect(panel).toHaveJSProperty('position', 'bottom-start');
        await expectPlacement(page, 'bottom-start', 'ltr');
    });

    test('should size to content with a 160px minimum by default', async ({ page }) => {
        await loadPlacement(page);
        const panel = page.locator('#placement-panel');
        await panel.evaluate((element) => {
            element.style.removeProperty('--popover-inline-size');
            element.style.removeProperty('--popover-max-block-size');
            element.replaceChildren(document.createTextNode('Short'));
        });
        await expect(panel.getByTestId('pie-popover')).toHaveCSS('width', '160px');
        await panel.evaluate((element) => {
            const content = document.createElement('div');
            content.style.width = '250px';
            element.replaceChildren(content);
        });
        await expect(panel.getByTestId('pie-popover')).toHaveCSS('width', '266px');
    });

    (['ltr', 'rtl'] as const).forEach((direction) => {
        positions.forEach((position) => {
            test(`should align ${position} to the trigger in ${direction}`, async ({ page }) => {
                await loadPlacement(page, position, direction);
                await expectPlacement(page, position, direction);
            });
        });
    });

    test('should reposition when placement, direction and trigger geometry change while open', async ({ page }) => {
        await loadPlacement(page);
        await expectPlacement(page, 'bottom-start', 'ltr');
        await page.locator('#placement-panel').evaluate(async (element) => {
            const popover = element as HTMLElementTagNameMap['pie-popover'];
            popover.position = 'top-end';
            await popover.updateComplete;
        });
        await expectPlacement(page, 'top-end', 'ltr');
        await page.getByTestId('placement-anchor').evaluate((element) => { element.setAttribute('dir', 'rtl'); });
        await expectPlacement(page, 'top-end', 'rtl');
        await page.getByTestId('placement-trigger').evaluate((element) => { element.style.left = '200px'; });
        // A resize or scroll signals a moved trigger to the existing positioning lifecycle.
        await page.evaluate(() => window.dispatchEvent(new Event('resize')));
        await expectPlacement(page, 'top-end', 'rtl');
    });

    test('should reposition when direction is set on the popover style', async ({ page }) => {
        await loadPlacement(page, 'bottom-end');
        await expectPlacement(page, 'bottom-end', 'ltr');
        await page.locator('#placement-panel').evaluate((element) => { element.style.direction = 'rtl'; });
        await expectPlacement(page, 'bottom-end', 'rtl');
    });

    test('should preserve placement inside a scaled containing block', async ({ page }) => {
        await loadPlacement(page, 'top-end');
        await page.getByTestId('placement-anchor').evaluate((element) => { element.style.transform = 'scale(0.8)'; });
        // The design gap scales with the containing block.
        await expect.poll(async () => {
            const trigger = await page.getByTestId('placement-trigger').boundingBox();
            const surface = await page.locator('#placement-panel').getByTestId('pie-popover').boundingBox();
            if (!trigger || !surface) return false;
            return Math.abs(trigger.x + trigger.width - surface.x - surface.width) < 1 &&
                Math.abs(trigger.y - surface.y - surface.height - 6.4) < 1;
        }).toBe(true);
    });

    test('should apply surface sizing overrides and allow widths below the default minimum', async ({ page }) => {
        await loadPlacement(page);
        const panel = page.locator('#placement-panel');
        const surface = panel.getByTestId('pie-popover');
        await expect(surface).toHaveCSS('width', '220px');
        await expect(surface).toHaveCSS('max-height', '120px');
        await panel.evaluate((element) => {
            element.style.setProperty('--popover-inline-size', '100px');
            element.style.setProperty('--popover-min-inline-size', '80px');
            element.style.setProperty('--popover-max-inline-size', '90px');
        });
        await expect(surface).toHaveCSS('width', '90px');
        await expectPlacement(page, 'bottom-start', 'ltr');
    });

    test('should respect a maximum width in a narrow viewport', async ({ page }) => {
        await page.setViewportSize({ width: 320, height: 700 });
        await loadPlacement(page, 'bottom-end');
        const panel = page.locator('#placement-panel');
        await panel.evaluate((element) => {
            element.style.setProperty('--popover-inline-size', '400px');
            element.style.setProperty('--popover-max-inline-size', '140px');
            element.style.setProperty('--popover-min-inline-size', '0');
        });
        await expect(panel.getByTestId('pie-popover')).toHaveCSS('width', '140px');
        await expectPlacement(page, 'bottom-end', 'ltr');
    });

    test('should support a field-width surface with a constrained option list', async ({ page }) => {
        await loadPlacement(page);
        const anchor = page.getByTestId('placement-anchor');
        const panel = page.locator('#placement-panel');
        await panel.evaluate((element) => {
            element.style.setProperty('--popover-inline-size', '100%');
            element.style.setProperty('--popover-max-block-size', '272px');
        });
        await expect.poll(async () => {
            const anchorBox = await anchor.boundingBox();
            const surfaceBox = await panel.getByTestId('pie-popover').boundingBox();
            return anchorBox && surfaceBox ? Math.abs(anchorBox.width - surfaceBox.width) : Infinity;
        }).toBeLessThan(1);
        await expect(panel.getByTestId('pie-popover')).toHaveCSS('max-height', '272px');
        await expectPlacement(page, 'bottom-start', 'ltr');
    });

    test('should scroll focused controls into view without trapping keyboard focus', async ({ page }) => {
        await loadPlacement(page);
        const surface = page.locator('#placement-panel').getByTestId('pie-popover');
        await expect(page.getByTestId('long-content-actions')).toHaveCSS('row-gap', '8px');
        await page.getByTestId('long-content-0').locator('button').focus();
        await page.keyboard.press('Tab');
        await page.keyboard.press('Tab');
        await page.keyboard.press('Tab');
        await page.keyboard.press('Tab');
        await page.keyboard.press('Tab');
        await page.keyboard.press('Tab');
        await page.keyboard.press('Tab');
        await page.keyboard.press('Tab');
        await page.keyboard.press('Tab');
        const last = page.getByTestId('long-content-9').locator('button');
        await expect(last).toBeFocused();
        await expect.poll(() => surface.evaluate((element) => element.scrollTop)).toBeGreaterThan(0);
        const [surfaceBox, lastBox] = await Promise.all([surface.boundingBox(), last.boundingBox()]);
        if (!surfaceBox || !lastBox) throw new Error('Expected the surface and focused control to be visible');
        expect(lastBox.y).toBeGreaterThanOrEqual(surfaceBox.y + 4);
        expect(lastBox.y + lastBox.height).toBeLessThanOrEqual(surfaceBox.y + surfaceBox.height - 3);
        await page.keyboard.press('Escape');
        await expect(page.getByTestId('placement-trigger').locator('button')).toBeFocused();
    });

    test('should let Tab move past constrained content', async ({ page }) => {
        await loadPlacement(page);
        await page.evaluate(async () => {
            const button = document.createElement('pie-button');
            button.setAttribute('type', 'button');
            button.textContent = 'After popover';
            button.id = 'after-popover';
            document.querySelector('[data-test-id="placement-anchor"]')?.append(button);
            await (button as HTMLElement & { updateComplete: Promise<unknown> }).updateComplete;
        });
        await page.getByTestId('long-content-9').locator('button').focus();
        await page.keyboard.press('Tab');
        await expect(page.locator('#after-popover').locator('button')).toBeFocused();
    });
});
