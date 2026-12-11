import { test, expect, type Page } from '@playwright/test';
import { BasePage } from '@justeattakeaway/pie-webc-testing/src/helpers/page-object/base-page.ts';
import { iconButton } from '../helpers/page-object/selectors.ts';
import type { IconButtonProps } from '../../src/defs.ts';

const disableIconButtonFocusDelegation = (page: Page) => page.addInitScript(() => {
    const { attachShadow: nativeAttachShadow } = Element.prototype;
    Element.prototype.attachShadow = function attachShadowWithoutPieIconButtonDelegation (options: ShadowRootInit): ShadowRoot {
        if (this.localName === 'pie-icon-button') {
            return nativeAttachShadow.call(this, { ...options, delegatesFocus: false });
        }

        return nativeAttachShadow.call(this, options);
    };
});

test('should correctly work with native click events', async ({ page }) => {
    // Arrange
    const iconButtonPage = new BasePage(page, 'icon-button--default');
    await iconButtonPage.load();

    const expectedEventMessage = 'Native event dispatched';

    // Set up a listener for console messages
    const consoleMessages: string[] = [];
    page.on('console', (message) => {
        if (message.type() === 'info') {
            consoleMessages.push(message.text());
        }
    });

    // Act
    const iconButtonComponent = await page.locator(iconButton.selectors.container.dataTestId);
    await iconButtonComponent.click();

    // Assert
    expect(consoleMessages).toEqual([expectedEventMessage]);
});

test('should apply all aria attributes to the underlying button element', async ({ page }) => {
    // Arrange
    const props: IconButtonProps = {
        aria: {
            label: 'foo',
            labelledby: 'bar',
            describedby: 'baz',
            description: 'qux',
            expanded: true,
            controls: 'test-controls',
            haspopup: true,
        },
    };
    const iconButtonPage = new BasePage(page, 'icon-button--default');
    await iconButtonPage.load({ ...props });

    const iconButtonComponent = await page.locator(iconButton.selectors.container.dataTestId).locator('button');

    // Assert
    await expect(iconButtonComponent).toHaveAttribute('aria-label', 'foo');
    await expect(iconButtonComponent).toHaveAttribute('aria-labelledby', 'bar');
    await expect(iconButtonComponent).toHaveAttribute('aria-describedby', 'baz');
    await expect(iconButtonComponent).toHaveAttribute('aria-description', 'qux');
    await expect(iconButtonComponent).toHaveAttribute('aria-expanded', 'true');
    await expect(iconButtonComponent).toHaveAttribute('aria-controls', 'test-controls');
    await expect(iconButtonComponent).toHaveAttribute('aria-haspopup', 'true');
});

test('should replace the controlled element relationship with an ID reference', async ({ page }) => {
    const iconButtonPage = new BasePage(page, 'icon-button--default');
    await iconButtonPage.load();
    const host = page.locator(iconButton.selectors.container.dataTestId);
    await host.evaluate(async (element) => {
        const button = element as HTMLElement & { aria: unknown; updateComplete: Promise<unknown> };
        const target = document.createElement('div');
        target.id = 'controlled-target';
        document.body.append(target);
        button.aria = { label: 'Open', controlsElement: target };
        await button.updateComplete;
    });
    await expect.poll(() => host.locator('button').evaluate((element) => element.ariaControlsElements?.[0]?.id)).toBe('controlled-target');

    await host.evaluate(async (element) => {
        const button = element as HTMLElement & { aria: unknown; updateComplete: Promise<unknown> };
        button.aria = { label: 'Open', controls: 'replacement-id' };
        await button.updateComplete;
    });
    await expect(host.locator('button')).toHaveAttribute('aria-controls', 'replacement-id');

    await host.evaluate(async (element) => {
        const button = element as HTMLElement & { aria: unknown; updateComplete: Promise<unknown> };
        button.aria = { label: 'Open' };
        await button.updateComplete;
    });
    await expect(host.locator('button')).not.toHaveAttribute('aria-controls');
});

test('should omit an element relationship when ARIA element reflection is unavailable', async ({ page }) => {
    await page.addInitScript(() => { delete (Element.prototype as Partial<Element>).ariaControlsElements; });
    const iconButtonPage = new BasePage(page, 'icon-button--default');
    await iconButtonPage.load();
    const host = page.locator(iconButton.selectors.container.dataTestId);
    await host.evaluate(async (element) => {
        const button = element as HTMLElement & { aria: unknown; updateComplete: Promise<unknown> };
        button.aria = { label: 'Open', controls: 'fallback-id' };
        await button.updateComplete;
    });
    await expect(host.locator('button')).toHaveAttribute('aria-controls', 'fallback-id');
    await host.evaluate(async (element) => {
        const button = element as HTMLElement & { aria: unknown; updateComplete: Promise<unknown> };
        button.aria = { label: 'Open', controls: 'fallback-id', controlsElement: document.body };
        await button.updateComplete;
    });
    await expect(host.locator('button')).not.toHaveAttribute('aria-controls');
});

test.describe('programmatic focus', () => {
    test('should focus the real internal button and forward focus options when delegation is unavailable', async ({ page }) => {
        await disableIconButtonFocusDelegation(page);
        const iconButtonPage = new BasePage(page, 'icon-button--default');
        await iconButtonPage.load();
        const host = page.locator(iconButton.selectors.container.dataTestId);

        await expect.poll(() => host.evaluate((element) => element.shadowRoot?.delegatesFocus)).toBe(false);
        const preventScroll = await host.evaluate((element) => {
            const pieIconButton = element as HTMLElement;
            const button = pieIconButton.shadowRoot?.querySelector<HTMLButtonElement>('button');
            if (!button) throw new Error('Expected the internal button');
            let forwardedOption: boolean | undefined;
            const nativeFocus = button.focus.bind(button);
            Object.defineProperty(button, 'focus', {
                configurable: true,
                value: (options?: FocusOptions) => {
                    forwardedOption = options?.preventScroll;
                    nativeFocus(options);
                },
            });
            pieIconButton.focus({ preventScroll: true });
            return forwardedOption;
        });

        expect(preventScroll).toBe(true);
        await expect(host.locator('button')).toBeFocused();
    });

    test('should retain native disabled-button focus behaviour', async ({ page }) => {
        await disableIconButtonFocusDelegation(page);
        const iconButtonPage = new BasePage(page, 'icon-button--default');
        await iconButtonPage.load({ disabled: true });
        const host = page.locator(iconButton.selectors.container.dataTestId);
        await expect.poll(() => host.evaluate((element) => element.shadowRoot?.delegatesFocus)).toBe(false);

        await page.evaluate(() => {
            const sentinel = document.createElement('input');
            sentinel.id = 'focus-sentinel';
            document.body.append(sentinel);
            sentinel.focus();
        });
        await host.evaluate((element) => (element as HTMLElement).focus());

        await expect(page.locator('#focus-sentinel')).toBeFocused();
    });

    test('should not move focus when focus is called before the first render', async ({ page }) => {
        await disableIconButtonFocusDelegation(page);
        const iconButtonPage = new BasePage(page, 'icon-button--default');
        await iconButtonPage.load();

        const activeElementId = await page.evaluate(() => {
            const focusTarget = document.createElement('button');
            focusTarget.id = 'focus-sentinel';
            document.body.append(focusTarget);
            focusTarget.focus();

            const iconButton = document.createElement('pie-icon-button') as HTMLElement;
            iconButton.focus({ preventScroll: true });

            return document.activeElement?.id;
        });

        expect(activeElementId).toBe('focus-sentinel');
    });
});
