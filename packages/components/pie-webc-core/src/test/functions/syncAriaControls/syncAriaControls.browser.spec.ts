import { test, expect } from '@playwright/test';
import { BasePage } from '@justeattakeaway/pie-webc-testing/src/helpers/page-object/base-page.ts';
import type { SyncAriaControlsMock } from './MockComponent.ts';

test.describe('syncAriaControls function', () => {
    test.beforeEach(async ({ page }) => {
        await new BasePage(page, 'webc-core--sync-aria-controls').load();
        await expect(page.locator('sync-aria-controls-mock')).toBeAttached();
    });

    test('should set an element reference across a shadow boundary and prefer it over an ID', async ({ page }) => {
        const result = await page.locator('sync-aria-controls-mock').evaluate((mock: SyncAriaControlsMock) => {
            const controlled = document.createElement('div');
            controlled.id = 'controlled';
            document.body.append(controlled);
            const button = mock.attachShadow({ mode: 'open' }).appendChild(document.createElement('button'));
            button.setAttribute('aria-controls', 'other-id');

            mock.sync(button, { controls: 'other-id', controlsElement: controlled }, true);
            return { resolved: button.ariaControlsElements?.[0] === controlled, attribute: button.getAttribute('aria-controls') };
        });

        expect(result.resolved).toBe(true);
        expect(result.attribute).toBe('');
    });

    test('should omit the relationship when element references are unsupported', async ({ page }) => {
        const result = await page.locator('sync-aria-controls-mock').evaluate((mock: SyncAriaControlsMock) => {
            const descriptor = Object.getOwnPropertyDescriptor(Element.prototype, 'ariaControlsElements');
            const button = document.createElement('button');
            button.setAttribute('aria-controls', 'existing-id');
            try {
                delete (Element.prototype as Partial<Element>).ariaControlsElements;
                mock.sync(button, { controls: 'fallback-id', controlsElement: document.body }, true);
                return button.getAttribute('aria-controls');
            } finally {
                if (descriptor) Object.defineProperty(Element.prototype, 'ariaControlsElements', descriptor);
            }
        });

        expect(result).toBeNull();
    });

    test('should replace an element reference with an ID and clear it', async ({ page }) => {
        const result = await page.locator('sync-aria-controls-mock').evaluate((mock: SyncAriaControlsMock) => {
            const button = document.createElement('button');
            const controlled = document.createElement('div');
            const replacement = document.createElement('div');
            replacement.id = 'replacement';
            document.body.append(button, controlled, replacement);

            mock.sync(button, { controlsElement: controlled }, true);
            const initiallyResolved = button.ariaControlsElements?.[0] === controlled;
            mock.sync(button, { controls: 'replacement' }, true);
            const id = button.getAttribute('aria-controls');
            const replacementResolved = button.ariaControlsElements?.[0] === replacement;
            mock.sync(button, undefined, true);
            return {
                initiallyResolved, id, replacementResolved, cleared: button.getAttribute('aria-controls'),
            };
        });

        expect(result).toEqual({
            initiallyResolved: true, id: 'replacement', replacementResolved: true, cleared: null,
        });
    });

    test('should leave an existing ID unchanged when ARIA has not changed', async ({ page }) => {
        const result = await page.locator('sync-aria-controls-mock').evaluate((mock: SyncAriaControlsMock) => {
            const button = document.createElement('button');
            button.setAttribute('aria-controls', 'existing-id');
            mock.sync(button, { controls: 'different-id' }, false);
            return button.getAttribute('aria-controls');
        });

        expect(result).toBe('existing-id');
    });

    test('should do nothing when the interactive element is missing', async ({ page }) => {
        await page.locator('sync-aria-controls-mock').evaluate((mock: SyncAriaControlsMock) => {
            mock.sync(null, { controls: 'target', controlsElement: document.body }, true);
            mock.sync(null, undefined, false);
        });
    });
});
