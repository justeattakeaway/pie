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

const expectOpenState = async (page: Page, focusedId = 'long-content-0') => {
    await expect(page.locator('#placement-panel')).toHaveJSProperty('isOpen', true);
    await expect(page.getByTestId('placement-trigger').locator('button')).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByTestId(focusedId).locator('button')).toBeFocused();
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
        test(`should independently override block and inline padding in ${direction}`, async ({ page }) => {
            await loadPlacement(page, 'bottom-start', direction);
            const panel = page.locator('#placement-panel');
            const surface = panel.getByTestId('pie-popover');

            await expect(surface).toHaveCSS('padding-block-start', '8px');
            await expect(surface).toHaveCSS('padding-inline-start', '8px');

            await panel.evaluate((element) => { element.style.setProperty('--popover-padding-block', '16px'); });
            await expect(surface).toHaveCSS('padding-block-start', '16px');
            await expect(surface).toHaveCSS('padding-block-end', '16px');
            await expect(surface).toHaveCSS('padding-inline-start', '8px');
            await expect(surface).toHaveCSS('scroll-padding-block-start', '16px');
            await expect(surface).toHaveCSS('scroll-padding-block-end', '16px');

            await panel.evaluate((element) => { element.style.setProperty('--popover-padding-inline', '24px'); });
            await expect(surface).toHaveCSS('padding-inline-start', '24px');
            await expect(surface).toHaveCSS('padding-inline-end', '24px');
            await expect(surface).toHaveCSS('scroll-padding-inline-start', '24px');
            await expect(surface).toHaveCSS('scroll-padding-inline-end', '24px');
            await expect(surface).toHaveCSS('padding-block-start', '16px');
            await expectPlacement(page, 'bottom-start', direction);
        });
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

    test('should update placement through the property and attribute without changing focus or open state', async ({ page }) => {
        const basePage = await loadPlacement(page);
        await basePage.listenForEvent('pie-popover-close');
        await page.getByTestId('long-content-0').locator('button').focus();

        await page.locator('#placement-panel').evaluate(async (element) => {
            const popover = element as HTMLElementTagNameMap['pie-popover'];
            popover.position = 'top-end';
            await popover.updateComplete;
        });
        await expectPlacement(page, 'top-end', 'ltr');
        await expectOpenState(page);

        await page.locator('#placement-panel').evaluate(async (element) => {
            const popover = element as HTMLElementTagNameMap['pie-popover'];
            popover.setAttribute('position', 'bottom-end');
            await popover.updateComplete;
        });
        await expectPlacement(page, 'bottom-end', 'ltr');
        await expectOpenState(page);
        expect(await basePage.getCapturedEvents()).toEqual([]);
    });

    test('should reset to the default placement when the position attribute is removed', async ({ page }) => {
        await loadPlacement(page, 'top-end');
        await expectPlacement(page, 'top-end', 'ltr');
        await page.getByTestId('long-content-0').locator('button').focus();

        const errors = await page.locator('#placement-panel').evaluate(async (element) => {
            const popover = element as HTMLElementTagNameMap['pie-popover'];
            const messages: string[] = [];
            const originalError = console.error;
            console.error = (...args: unknown[]) => { messages.push(args.join(' ')); };
            try {
                popover.removeAttribute('position');
                await popover.updateComplete;
            } finally {
                console.error = originalError;
            }
            return messages;
        });

        expect(errors).toHaveLength(1);
        expect(errors[0]).toContain('Invalid value "null"');
        await expect(page.locator('#placement-panel')).toHaveJSProperty('position', 'bottom-start');
        await expectPlacement(page, 'bottom-start', 'ltr');
        await expectOpenState(page);
    });

    test('should fall back from an invalid runtime value and report it', async ({ page }) => {
        await loadPlacement(page, 'top-end');
        await expectPlacement(page, 'top-end', 'ltr');
        await page.getByTestId('long-content-0').locator('button').focus();

        const errors = await page.locator('#placement-panel').evaluate(async (element) => {
            const popover = element as HTMLElementTagNameMap['pie-popover'];
            const messages: string[] = [];
            const originalError = console.error;
            console.error = (...args: unknown[]) => { messages.push(args.join(' ')); };
            try {
                popover.setAttribute('position', 'invalid');
                await popover.updateComplete;
            } finally {
                console.error = originalError;
            }
            return messages;
        });
        expect(errors).toHaveLength(1);
        expect(errors[0]).toContain('Invalid value "invalid"');
        await expect(page.locator('#placement-panel')).toHaveJSProperty('position', 'bottom-start');
        await expectPlacement(page, 'bottom-start', 'ltr');
        await expectOpenState(page);
    });

    test('should use the final placement when multiple changes are batched', async ({ page }) => {
        await loadPlacement(page);
        await page.getByTestId('long-content-0').locator('button').focus();
        await page.locator('#placement-panel').evaluate(async (element) => {
            const popover = element as HTMLElementTagNameMap['pie-popover'];
            popover.position = 'top-start';
            popover.setAttribute('position', 'bottom-end');
            popover.position = 'top-end';
            await popover.updateComplete;
        });
        await expectPlacement(page, 'top-end', 'ltr');
        await expectOpenState(page);
    });

    test('should use a placement changed while closed when reopened', async ({ page }) => {
        await loadPlacement(page);
        const panel = page.locator('#placement-panel');
        const trigger = page.getByTestId('placement-trigger').locator('button');
        await trigger.focus();
        await panel.evaluate(async (element) => {
            const popover = element as HTMLElementTagNameMap['pie-popover'];
            popover.isOpen = false;
            await popover.updateComplete;
            popover.position = 'top-end';
            await popover.updateComplete;
        });
        await expect(panel.getByTestId('pie-popover')).toBeHidden();
        await expect(trigger).toBeFocused();
        await expect(trigger).toHaveAttribute('aria-expanded', 'false');

        await panel.evaluate(async (element) => {
            const popover = element as HTMLElementTagNameMap['pie-popover'];
            popover.isOpen = true;
            await popover.updateComplete;
        });
        await expectPlacement(page, 'top-end', 'ltr');
        await expect(trigger).toBeFocused();
        await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    });

    test('should use a placement changed together with opening', async ({ page }) => {
        await loadPlacement(page);
        const panel = page.locator('#placement-panel');
        const trigger = page.getByTestId('placement-trigger').locator('button');
        await trigger.focus();
        await panel.evaluate(async (element) => {
            const popover = element as HTMLElementTagNameMap['pie-popover'];
            popover.isOpen = false;
            await popover.updateComplete;
            popover.position = 'top-start';
            popover.isOpen = true;
            await popover.updateComplete;
        });
        await expectPlacement(page, 'top-start', 'ltr');
        await expect(trigger).toBeFocused();
        await expect(panel).toHaveJSProperty('isOpen', true);
        await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    });

    test('should use a placement changed together with closing on the next opening', async ({ page }) => {
        await loadPlacement(page);
        await expectPlacement(page, 'bottom-start', 'ltr');
        const panel = page.locator('#placement-panel');
        const trigger = page.getByTestId('placement-trigger').locator('button');
        await trigger.focus();
        await panel.evaluate(async (element) => {
            const popover = element as HTMLElementTagNameMap['pie-popover'];
            popover.position = 'top-start';
            popover.isOpen = false;
            await popover.updateComplete;
        });
        await expect(panel).toHaveJSProperty('position', 'top-start');
        await expect(panel.getByTestId('pie-popover')).toBeHidden();
        await expect(trigger).toHaveAttribute('aria-expanded', 'false');
        await expect(trigger).toBeFocused();

        await panel.evaluate(async (element) => {
            const popover = element as HTMLElementTagNameMap['pie-popover'];
            popover.isOpen = true;
            await popover.updateComplete;
        });
        await expectPlacement(page, 'top-start', 'ltr');
        await expect(trigger).toHaveAttribute('aria-expanded', 'true');
        await expect(trigger).toBeFocused();
    });

    test('should discard a queued placement when closed and position correctly when reopened', async ({ page }) => {
        await loadPlacement(page);
        await expectPlacement(page, 'bottom-start', 'ltr');
        const panel = page.locator('#placement-panel');
        const trigger = page.getByTestId('placement-trigger').locator('button');
        await trigger.focus();

        const result = await panel.evaluate(async (element) => {
            const popover = element as HTMLElementTagNameMap['pie-popover'];
            let positionWrites = 0;
            const observer = new MutationObserver((mutations) => { positionWrites += mutations.length; });
            observer.observe(popover, { attributes: true, attributeFilter: ['style'] });
            popover.position = 'top-end';
            await popover.updateComplete;
            observer.takeRecords();
            positionWrites = 0;
            popover.isOpen = false;
            await popover.updateComplete;
            await new Promise<void>((resolve) => { requestAnimationFrame(() => { requestAnimationFrame(() => resolve()); }); });
            const writes = positionWrites + observer.takeRecords().length;
            observer.disconnect();
            return writes;
        });
        expect(result).toBe(0);
        await expect(panel.getByTestId('pie-popover')).toBeHidden();
        await expect(trigger).toBeFocused();
        await expect(trigger).toHaveAttribute('aria-expanded', 'false');

        await panel.evaluate(async (element) => {
            const popover = element as HTMLElementTagNameMap['pie-popover'];
            popover.isOpen = true;
            await popover.updateComplete;
        });
        await expectPlacement(page, 'top-end', 'ltr');
        await expect(trigger).toBeFocused();
        await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    });

    test('should discard queued placement on disconnection and use the latest value on reconnection', async ({ page }) => {
        await loadPlacement(page);
        await expectPlacement(page, 'bottom-start', 'ltr');
        const trigger = page.getByTestId('placement-trigger').locator('button');
        await trigger.focus();

        const writes = await page.locator('#placement-panel').evaluate(async (element) => {
            const popover = element as HTMLElementTagNameMap['pie-popover'];
            const parent = popover.parentElement;
            if (!parent) throw new Error('Expected an anchor');
            let positionWrites = 0;
            const observer = new MutationObserver((mutations) => { positionWrites += mutations.length; });
            observer.observe(popover, { attributes: true, attributeFilter: ['style'] });
            popover.position = 'top-end';
            await popover.updateComplete;
            observer.takeRecords();
            positionWrites = 0;
            popover.remove();
            popover.position = 'bottom-end';
            await popover.updateComplete;
            await new Promise<void>((resolve) => { requestAnimationFrame(() => { requestAnimationFrame(() => resolve()); }); });
            const detachedWrites = positionWrites + observer.takeRecords().length;
            observer.disconnect();
            parent.append(popover);
            await popover.updateComplete;
            return detachedWrites;
        });
        expect(writes).toBe(0);
        await expectPlacement(page, 'bottom-end', 'ltr');
        await expect(page.locator('#placement-panel')).toHaveJSProperty('isOpen', true);
        await expect(trigger).toBeFocused();
        await expect(trigger).toHaveAttribute('aria-expanded', 'true');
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

    test('should keep focused controls visible when custom block padding is applied', async ({ page }) => {
        await loadPlacement(page);
        const panel = page.locator('#placement-panel');
        const surface = panel.getByTestId('pie-popover');
        await panel.evaluate((element) => { element.style.setProperty('--popover-padding-block', '16px'); });

        const last = page.getByTestId('long-content-9').locator('button');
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
        await expect(last).toBeFocused();
        await expect.poll(() => surface.evaluate((element) => element.scrollTop)).toBeGreaterThan(0);
        await expect.poll(async () => {
            const [surfaceBox, lastBox] = await Promise.all([surface.boundingBox(), last.boundingBox()]);
            return surfaceBox && lastBox ? surfaceBox.y + surfaceBox.height - lastBox.y - lastBox.height : -1;
        }).toBeGreaterThanOrEqual(15);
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
