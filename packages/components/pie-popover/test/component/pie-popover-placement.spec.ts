import { test, expect, type Page } from '@playwright/test';
import { positions } from '../../src/defs.ts';
import { PopoverPlacementPage } from '../helpers/page-object/pie-popover-placement.page.ts';

const loadPlacement = async (page: Page, position = 'bottom-start', direction = 'ltr') => {
    const basePage = new PopoverPlacementPage(page);
    await basePage.load({ position });
    await basePage.anchor.evaluate((element, dir) => { element.setAttribute('dir', dir); }, direction);
    return basePage;
};

const expectPlacement = async (page: Page, position: string, direction: string) => {
    const placementPage = new PopoverPlacementPage(page);
    const { trigger } = placementPage;
    const { surface } = placementPage.popover;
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

const expectOpenState = async (page: Page, focusedIndex = 0) => {
    const placementPage = new PopoverPlacementPage(page);
    await expect(placementPage.popover.componentLocator).toHaveJSProperty('isOpen', true);
    await expect(placementPage.triggerButton).toHaveAttribute('aria-expanded', 'true');
    await expect(placementPage.contentButton(focusedIndex)).toBeFocused();
};

test.describe('PiePopover - placement and sizing', () => {
    test('should default to bottom-start and fall back for an invalid placement', async ({ page }) => {
        const placementPage = await loadPlacement(page);
        const panel = placementPage.popover.componentLocator;
        await expect(panel).toHaveJSProperty('position', 'bottom-start');
        await panel.evaluate(async (element) => {
            const popover = element as HTMLElementTagNameMap['pie-popover'];
            popover.setAttribute('position', 'invalid');
            await popover.updateComplete;
        });
        await expect(panel).toHaveJSProperty('position', 'bottom-start');
        await expectPlacement(page, 'bottom-start', 'ltr');
    });

    test('should apply the offset when the top position has not been set', async ({ page }) => {
        const placementPage = await loadPlacement(page);
        const top = await placementPage.popover.componentLocator.evaluate((element) => {
            element.style.removeProperty('--popover-top');
            return getComputedStyle(element).top;
        });
        expect(top).toBe('8px');
    });

    test('should size to content with a 160px minimum by default', async ({ page }) => {
        const placementPage = await loadPlacement(page);
        const panel = placementPage.popover.componentLocator;
        await panel.evaluate((element) => {
            element.style.removeProperty('--popover-inline-size');
            element.style.removeProperty('--popover-max-block-size');
            element.replaceChildren(document.createTextNode('Short'));
        });
        await expect(placementPage.popover.surface).toHaveCSS('width', '160px');
        await panel.evaluate((element) => {
            const content = document.createElement('div');
            content.style.width = '250px';
            element.replaceChildren(content);
        });
        await expect(placementPage.popover.surface).toHaveCSS('width', '266px');
    });

    (['ltr', 'rtl'] as const).forEach((direction) => {
        test(`should independently override block and inline padding in ${direction}`, async ({ page }) => {
            const placementPage = await loadPlacement(page, 'bottom-start', direction);
            const panel = placementPage.popover.componentLocator;
            const { surface } = placementPage.popover;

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
        const placementPage = await loadPlacement(page);
        await expectPlacement(page, 'bottom-start', 'ltr');
        await placementPage.popover.componentLocator.evaluate(async (element) => {
            const popover = element as HTMLElementTagNameMap['pie-popover'];
            popover.position = 'top-end';
            await popover.updateComplete;
        });
        await expectPlacement(page, 'top-end', 'ltr');
        await placementPage.anchor.evaluate((element) => { element.setAttribute('dir', 'rtl'); });
        await expectPlacement(page, 'top-end', 'rtl');
        await placementPage.trigger.evaluate((element) => { element.style.left = '200px'; });
        // A resize or scroll signals a moved trigger to the existing positioning lifecycle.
        await page.evaluate(() => window.dispatchEvent(new Event('resize')));
        await expectPlacement(page, 'top-end', 'rtl');
    });

    test('should update placement through the property and attribute without changing focus or open state', async ({ page }) => {
        const placementPage = await loadPlacement(page);
        await placementPage.listenForEvent('pie-popover-close');
        await placementPage.contentButton(0).focus();

        await placementPage.popover.componentLocator.evaluate(async (element) => {
            const popover = element as HTMLElementTagNameMap['pie-popover'];
            popover.position = 'top-end';
            await popover.updateComplete;
        });
        await expectPlacement(page, 'top-end', 'ltr');
        await expectOpenState(page);

        await placementPage.popover.componentLocator.evaluate(async (element) => {
            const popover = element as HTMLElementTagNameMap['pie-popover'];
            popover.setAttribute('position', 'bottom-end');
            await popover.updateComplete;
        });
        await expectPlacement(page, 'bottom-end', 'ltr');
        await expectOpenState(page);
        expect(await placementPage.getCapturedEvents()).toEqual([]);
    });

    test('should reset to the default placement when the position attribute is removed', async ({ page }) => {
        const placementPage = await loadPlacement(page, 'top-end');
        await expectPlacement(page, 'top-end', 'ltr');
        await placementPage.contentButton(0).focus();

        const errors = await placementPage.popover.componentLocator.evaluate(async (element) => {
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
        await expect(placementPage.popover.componentLocator).toHaveJSProperty('position', 'bottom-start');
        await expectPlacement(page, 'bottom-start', 'ltr');
        await expectOpenState(page);
    });

    test('should fall back from an invalid runtime value and report it', async ({ page }) => {
        const placementPage = await loadPlacement(page, 'top-end');
        await expectPlacement(page, 'top-end', 'ltr');
        await placementPage.contentButton(0).focus();

        const errors = await placementPage.popover.componentLocator.evaluate(async (element) => {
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
        await expect(placementPage.popover.componentLocator).toHaveJSProperty('position', 'bottom-start');
        await expectPlacement(page, 'bottom-start', 'ltr');
        await expectOpenState(page);
    });

    test('should use the final placement when multiple changes are batched', async ({ page }) => {
        const placementPage = await loadPlacement(page);
        await placementPage.contentButton(0).focus();
        await placementPage.popover.componentLocator.evaluate(async (element) => {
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
        const placementPage = await loadPlacement(page);
        const panel = placementPage.popover.componentLocator;
        const trigger = placementPage.triggerButton;
        await trigger.focus();
        await panel.evaluate(async (element) => {
            const popover = element as HTMLElementTagNameMap['pie-popover'];
            popover.isOpen = false;
            await popover.updateComplete;
            popover.position = 'top-end';
            await popover.updateComplete;
        });
        await expect(placementPage.popover.surface).toBeHidden();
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
        const placementPage = await loadPlacement(page);
        const panel = placementPage.popover.componentLocator;
        const trigger = placementPage.triggerButton;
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
        const placementPage = await loadPlacement(page);
        await expectPlacement(page, 'bottom-start', 'ltr');
        const panel = placementPage.popover.componentLocator;
        const trigger = placementPage.triggerButton;
        await trigger.focus();
        await panel.evaluate(async (element) => {
            const popover = element as HTMLElementTagNameMap['pie-popover'];
            popover.position = 'top-start';
            popover.isOpen = false;
            await popover.updateComplete;
        });
        await expect(panel).toHaveJSProperty('position', 'top-start');
        await expect(placementPage.popover.surface).toBeHidden();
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
        const placementPage = await loadPlacement(page);
        await expectPlacement(page, 'bottom-start', 'ltr');
        const panel = placementPage.popover.componentLocator;
        const trigger = placementPage.triggerButton;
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
        await expect(placementPage.popover.surface).toBeHidden();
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
        const placementPage = await loadPlacement(page);
        await expectPlacement(page, 'bottom-start', 'ltr');
        const trigger = placementPage.triggerButton;
        await trigger.focus();

        const writes = await placementPage.popover.componentLocator.evaluate(async (element) => {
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
        await expect(placementPage.popover.componentLocator).toHaveJSProperty('isOpen', true);
        await expect(trigger).toBeFocused();
        await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    });

    test('should reposition when direction is set on the popover style', async ({ page }) => {
        const placementPage = await loadPlacement(page, 'bottom-end');
        await expectPlacement(page, 'bottom-end', 'ltr');
        await placementPage.popover.componentLocator.evaluate((element) => { element.style.direction = 'rtl'; });
        await expectPlacement(page, 'bottom-end', 'rtl');
    });

    test('should preserve placement inside a scaled containing block', async ({ page }) => {
        const placementPage = await loadPlacement(page, 'top-end');
        await placementPage.anchor.evaluate((element) => { element.style.transform = 'scale(0.8)'; });
        // The design gap scales with the containing block.
        await expect.poll(async () => {
            const trigger = await placementPage.trigger.boundingBox();
            const surface = await placementPage.popover.surface.boundingBox();
            if (!trigger || !surface) return false;
            return Math.abs(trigger.x + trigger.width - surface.x - surface.width) < 1 &&
                Math.abs(trigger.y - surface.y - surface.height - 6.4) < 1;
        }).toBe(true);
    });

    test('should position correctly when a containing block has subpixel dimensions that round to zero', async ({ page }) => {
        const placementPage = await loadPlacement(page);
        const dimensions = await placementPage.anchor.evaluate((element) => {
            if (!(element instanceof HTMLElement)) throw new Error('Expected an HTML anchor');
            element.style.width = '0.25px';
            element.style.height = '0.25px';
            return { width: element.offsetWidth, height: element.offsetHeight, rect: element.getBoundingClientRect().toJSON() };
        });
        expect(dimensions.width).toBe(0);
        expect(dimensions.height).toBe(0);
        expect(dimensions.rect.width).toBeGreaterThan(0);
        expect(dimensions.rect.height).toBeGreaterThan(0);
        await placementPage.popover.componentLocator.evaluate((element) => {
            element.style.setProperty('--popover-left', '-9999px');
            element.style.setProperty('--popover-top', '-9999px');
            window.dispatchEvent(new Event('resize'));
        });
        await expectPlacement(page, 'bottom-start', 'ltr');
        const position = await placementPage.popover.componentLocator.evaluate((element) => ({
            left: element.style.getPropertyValue('--popover-left'),
            top: element.style.getPropertyValue('--popover-top'),
        }));
        expect(Number.isFinite(parseFloat(position.left))).toBe(true);
        expect(Number.isFinite(parseFloat(position.top))).toBe(true);
    });

    test('should keep placement within one pixel in a fractional scaled containing block', async ({ page }) => {
        const placementPage = await loadPlacement(page, 'top-end');
        await placementPage.anchor.evaluate((element) => {
            element.style.width = '400.4px';
            element.style.height = '400.4px';
            element.style.transform = 'scale(0.8)';
        });
        await placementPage.popover.componentLocator.evaluate((element) => {
            element.style.setProperty('--popover-left', '-9999px');
            element.style.setProperty('--popover-top', '-9999px');
            window.dispatchEvent(new Event('resize'));
        });
        await expect.poll(async () => {
            const [trigger, surface] = await Promise.all([
                placementPage.trigger.boundingBox(),
                placementPage.popover.surface.boundingBox(),
            ]);
            if (!trigger || !surface) return false;
            return Math.abs(trigger.x + trigger.width - surface.x - surface.width) < 1 &&
                Math.abs(trigger.y - surface.y - surface.height - 6.4) < 1;
        }).toBe(true);
    });

    test('should keep position coordinates finite when the containing block is scaled to zero', async ({ page }) => {
        const placementPage = await loadPlacement(page);
        await placementPage.anchor.evaluate((element) => { element.style.transform = 'scale(0)'; });
        await placementPage.popover.componentLocator.evaluate((element) => {
            element.style.setProperty('--popover-left', '-9999px');
            element.style.setProperty('--popover-top', '-9999px');
            window.dispatchEvent(new Event('resize'));
        });
        await expect.poll(() => placementPage.popover.componentLocator.evaluate((element) => (
            element.style.getPropertyValue('--popover-left')
        ))).not.toBe('-9999px');
        const position = await placementPage.popover.componentLocator.evaluate((element) => ({
            left: element.style.getPropertyValue('--popover-left'),
            top: element.style.getPropertyValue('--popover-top'),
        }));
        expect(Number.isFinite(parseFloat(position.left))).toBe(true);
        expect(Number.isFinite(parseFloat(position.top))).toBe(true);
    });

    test('should apply surface sizing overrides and allow widths below the default minimum', async ({ page }) => {
        const placementPage = await loadPlacement(page);
        const panel = placementPage.popover.componentLocator;
        const { surface } = placementPage.popover;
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
        const placementPage = await loadPlacement(page, 'bottom-end');
        const panel = placementPage.popover.componentLocator;
        await panel.evaluate((element) => {
            element.style.setProperty('--popover-inline-size', '400px');
            element.style.setProperty('--popover-max-inline-size', '140px');
            element.style.setProperty('--popover-min-inline-size', '0');
        });
        await expect(placementPage.popover.surface).toHaveCSS('width', '140px');
        await expectPlacement(page, 'bottom-end', 'ltr');
    });

    test('should support a field-width surface with a constrained option list', async ({ page }) => {
        const placementPage = await loadPlacement(page);
        const { anchor } = placementPage;
        const panel = placementPage.popover.componentLocator;
        await panel.evaluate((element) => {
            element.style.setProperty('--popover-inline-size', '100%');
            element.style.setProperty('--popover-max-block-size', '272px');
        });
        await expect.poll(async () => {
            const anchorBox = await anchor.boundingBox();
            const surfaceBox = await placementPage.popover.surface.boundingBox();
            return anchorBox && surfaceBox ? Math.abs(anchorBox.width - surfaceBox.width) : Infinity;
        }).toBeLessThan(1);
        await expect(placementPage.popover.surface).toHaveCSS('max-height', '272px');
        await expectPlacement(page, 'bottom-start', 'ltr');
    });

    test('should scroll focused controls into view without trapping keyboard focus', async ({ page }) => {
        const placementPage = await loadPlacement(page);
        const { surface } = placementPage.popover;
        await expect(placementPage.actions).toHaveCSS('row-gap', '8px');
        await placementPage.contentButton(0).focus();
        await page.keyboard.press('Tab');
        await page.keyboard.press('Tab');
        await page.keyboard.press('Tab');
        await page.keyboard.press('Tab');
        await page.keyboard.press('Tab');
        await page.keyboard.press('Tab');
        await page.keyboard.press('Tab');
        await page.keyboard.press('Tab');
        await page.keyboard.press('Tab');
        const last = placementPage.contentButton(9);
        await expect(last).toBeFocused();
        await expect.poll(() => surface.evaluate((element) => element.scrollTop)).toBeGreaterThan(0);
        const [surfaceBox, lastBox] = await Promise.all([surface.boundingBox(), last.boundingBox()]);
        if (!surfaceBox || !lastBox) throw new Error('Expected the surface and focused control to be visible');
        expect(lastBox.y).toBeGreaterThanOrEqual(surfaceBox.y + 4);
        expect(lastBox.y + lastBox.height).toBeLessThanOrEqual(surfaceBox.y + surfaceBox.height - 3);
        await page.keyboard.press('Escape');
        await expect(placementPage.triggerButton).toBeFocused();
    });

    test('should keep focused controls visible when custom block padding is applied', async ({ page }) => {
        const placementPage = await loadPlacement(page);
        const panel = placementPage.popover.componentLocator;
        const { surface } = placementPage.popover;
        await panel.evaluate((element) => { element.style.setProperty('--popover-padding-block', '16px'); });

        const last = placementPage.contentButton(9);
        await placementPage.contentButton(0).focus();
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
        await expect(placementPage.triggerButton).toBeFocused();
    });

    test('should let Tab move past constrained content', async ({ page }) => {
        const placementPage = await loadPlacement(page);
        await page.evaluate(async () => {
            const button = document.createElement('pie-button');
            button.setAttribute('type', 'button');
            button.textContent = 'After popover';
            button.id = 'after-popover';
            document.querySelector('[data-test-id="placement-anchor"]')?.append(button);
            await (button as HTMLElement & { updateComplete: Promise<unknown> }).updateComplete;
        });
        await placementPage.contentButton(9).focus();
        await page.keyboard.press('Tab');
        await expect(placementPage.afterButton).toBeFocused();
    });
});
