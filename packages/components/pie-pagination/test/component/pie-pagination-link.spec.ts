import { test, expect, type Page } from '@playwright/test';
import { PaginationLinkPage } from '../helpers/page-object/pie-pagination-link.page.ts';
import { PaginationLinkNavigationPage } from '../helpers/page-object/pie-pagination-link-navigation.page.ts';

/**
 * Installs a browser-side listener that accumulates the event details for the given
 * pagination event onto `window.__pageChangeEvents`. Keeping the accumulation in the
 * browser avoids the test-runner/CDP race condition described in
 * packages/components/AGENTS.md.
 */
async function installEventListener (page: Page, eventName = 'pie-pagination-page-change') {
    await page.evaluate((name) => {
        (window as unknown as { __pageChangeEvents: unknown[] }).__pageChangeEvents = [];
        document.querySelector('pie-pagination')?.addEventListener(name, (event) => {
            (window as unknown as { __pageChangeEvents: unknown[] }).__pageChangeEvents.push(structuredClone((event as CustomEvent).detail));
        });
    }, eventName);
}

/**
 * Triggers an action and waits in-browser until at least one event has arrived.
 */
async function captureEvents (page: Page, action: () => Promise<void>, eventName?: string) {
    await installEventListener(page, eventName);

    const countBefore = await page.evaluate(() => (window as unknown as { __pageChangeEvents: unknown[] }).__pageChangeEvents.length);

    await action();

    await page.waitForFunction(
        (count) => (window as unknown as { __pageChangeEvents: unknown[] }).__pageChangeEvents.length > count,
        countBefore,
    );

    return page.evaluate(() => (window as unknown as { __pageChangeEvents: unknown[] }).__pageChangeEvents);
}

/**
 * Triggers an action, then reads the accumulated events. `dispatchCustomEvent` runs
 * synchronously inside the click handler, so any event has already been recorded by
 * the browser-side listener before the action promise resolves.
 */
async function captureEventsAfterAction (page: Page, action: () => Promise<void>, eventName?: string) {
    await installEventListener(page, eventName);

    await action();

    // Flush a couple of animation frames to guarantee the synchronous click handler
    // has completed before reading. This is not a fixed-duration wait.
    await page.evaluate(() => new Promise<void>((resolve) => {
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
    }));

    return page.evaluate(() => (window as unknown as { __pageChangeEvents: unknown[] }).__pageChangeEvents);
}

/**
 * Records whether the native click event was default-prevented by the component,
 * by listening on the host after the shadow-DOM click handler has run.
 */
async function installClickDefaultPreventedTracker (page: Page) {
    await page.evaluate(() => {
        (window as unknown as { __clickDefaultPrevented?: boolean }).__clickDefaultPrevented = undefined;
        document.querySelector('pie-pagination')?.addEventListener('click', (event) => {
            (window as unknown as { __clickDefaultPrevented?: boolean }).__clickDefaultPrevented = event.defaultPrevented;
        });
    });
}

async function getClickDefaultPrevented (page: Page) {
    await page.waitForFunction(() => (window as unknown as { __clickDefaultPrevented?: boolean }).__clickDefaultPrevented !== undefined);

    return page.evaluate(() => (window as unknown as { __clickDefaultPrevented?: boolean }).__clickDefaultPrevented);
}

test.describe('PiePagination - Link mode component tests', () => {
    test.describe('rendering', () => {
        test('should render the page-number controls as links with hrefs built from hrefTemplate', async ({ page }) => {
            // Arrange
            const paginationPage = new PaginationLinkPage(page);

            // Act
            await paginationPage.load({ currentPage: 3, totalPages: 5 });

            // Assert
            const { paginationComponent } = paginationPage;
            await expect(paginationComponent.pageLinkLocator).toHaveCount(5);
            await expect(paginationComponent.getPageLink(1)).toHaveAttribute('href', '/results?page=1');
            await expect(paginationComponent.getPageLink(2)).toHaveAttribute('href', '/results?page=2');
            await expect(paginationComponent.getPageLink(4)).toHaveAttribute('href', '/results?page=4');
            await expect(paginationComponent.getPageLink(5)).toHaveAttribute('href', '/results?page=5');
        });

        test('should render the previous and next controls as links to the neighbouring pages', async ({ page }) => {
            // Arrange
            const paginationPage = new PaginationLinkPage(page);

            // Act
            await paginationPage.load({ currentPage: 3, totalPages: 5 });

            // Assert
            const { paginationComponent } = paginationPage;
            await expect(paginationComponent.previousLinkLocator).toHaveAttribute('href', '/results?page=2');
            await expect(paginationComponent.previousLinkLocator).toHaveAttribute('aria-label', 'Previous page');
            await expect(paginationComponent.nextLinkLocator).toHaveAttribute('href', '/results?page=4');
            await expect(paginationComponent.nextLinkLocator).toHaveAttribute('aria-label', 'Next page');
        });

        test('should not set an href on the current page link and keep aria-current', async ({ page }) => {
            // Arrange
            const paginationPage = new PaginationLinkPage(page);

            // Act
            await paginationPage.load({ currentPage: 3, totalPages: 5 });

            // Assert
            const { paginationComponent } = paginationPage;
            await expect(paginationComponent.getPageLink(3)).not.toHaveAttribute('href');
            await expect(paginationComponent.getPageLink(3)).toHaveAttribute('aria-current', 'page');
            await expect(paginationComponent.getPageLink(3)).not.toHaveAttribute('aria-disabled');
            await expect(paginationComponent.getPageLink(2)).not.toHaveAttribute('aria-current');
        });

        test('should render the previous link without an href and with aria-disabled on the first page', async ({ page }) => {
            // Arrange
            const paginationPage = new PaginationLinkPage(page);

            // Act
            await paginationPage.load({ currentPage: 1, totalPages: 5 });

            // Assert
            const { paginationComponent } = paginationPage;
            await expect(paginationComponent.previousLinkLocator).not.toHaveAttribute('href');
            await expect(paginationComponent.previousLinkLocator).toHaveAttribute('aria-disabled', 'true');
            await expect(paginationComponent.previousLinkLocator).toHaveClass(/is-disabled/);
            await expect(paginationComponent.nextLinkLocator).toHaveAttribute('href', '/results?page=2');
            await expect(paginationComponent.nextLinkLocator).not.toHaveAttribute('aria-disabled');
        });

        test('should render the next link without an href and with aria-disabled on the last page', async ({ page }) => {
            // Arrange
            const paginationPage = new PaginationLinkPage(page);

            // Act
            await paginationPage.load({ currentPage: 5, totalPages: 5 });

            // Assert
            const { paginationComponent } = paginationPage;
            await expect(paginationComponent.nextLinkLocator).not.toHaveAttribute('href');
            await expect(paginationComponent.nextLinkLocator).toHaveAttribute('aria-disabled', 'true');
            await expect(paginationComponent.nextLinkLocator).toHaveClass(/is-disabled/);
            await expect(paginationComponent.previousLinkLocator).toHaveAttribute('href', '/results?page=4');
            await expect(paginationComponent.previousLinkLocator).not.toHaveAttribute('aria-disabled');
        });

        test('should render every control without an href and with aria-disabled when disabled is true', async ({ page }) => {
            // Arrange
            const paginationPage = new PaginationLinkPage(page);

            // Act
            await paginationPage.load({ currentPage: 3, totalPages: 5, disabled: true });

            // Assert
            const { paginationComponent } = paginationPage;
            await expect(paginationComponent.previousLinkLocator).not.toHaveAttribute('href');
            await expect(paginationComponent.previousLinkLocator).toHaveAttribute('aria-disabled', 'true');
            await expect(paginationComponent.nextLinkLocator).not.toHaveAttribute('href');
            await expect(paginationComponent.nextLinkLocator).toHaveAttribute('aria-disabled', 'true');

            const pageLinks = await paginationComponent.pageLinkLocator.all();
            await Promise.all(pageLinks.map(async (pageLink) => {
                await expect(pageLink).not.toHaveAttribute('href');
                await expect(pageLink).toHaveAttribute('aria-disabled', 'true');
            }));

            // The current page still communicates its state.
            await expect(paginationComponent.getPageLink(3)).toHaveAttribute('aria-current', 'page');
        });
    });

    test.describe('events and navigation', () => {
        test('should emit pie-pagination-page-change with the selected page when a page link is clicked', async ({ page }) => {
            // Arrange
            const paginationPage = new PaginationLinkNavigationPage(page);
            await paginationPage.load({ currentPage: 3, totalPages: 5 });
            const { paginationComponent } = paginationPage;

            // Act
            const snapshots = await captureEvents(page, () => paginationComponent.getPageLink(4).click());

            // Assert
            expect(snapshots).toHaveLength(1);
            expect(snapshots[0]).toEqual({ currentPage: 4 });
        });

        test('should emit pie-pagination-prev when the previous link is clicked', async ({ page }) => {
            // Arrange
            const paginationPage = new PaginationLinkNavigationPage(page);
            await paginationPage.load({ currentPage: 3, totalPages: 5 });
            const { paginationComponent } = paginationPage;

            // Act
            const snapshots = await captureEvents(page, () => paginationComponent.previousLinkLocator.click(), 'pie-pagination-prev');

            // Assert
            expect(snapshots).toHaveLength(1);
            expect(snapshots[0]).toEqual({ currentPage: 2 });
        });

        test('should emit pie-pagination-next when the next link is clicked', async ({ page }) => {
            // Arrange
            const paginationPage = new PaginationLinkNavigationPage(page);
            await paginationPage.load({ currentPage: 3, totalPages: 5 });
            const { paginationComponent } = paginationPage;

            // Act
            const snapshots = await captureEvents(page, () => paginationComponent.nextLinkLocator.click(), 'pie-pagination-next');

            // Assert
            expect(snapshots).toHaveLength(1);
            expect(snapshots[0]).toEqual({ currentPage: 4 });
        });

        test('should follow the link href by default when no listener prevents the event', async ({ page }) => {
            // Arrange
            const paginationPage = new PaginationLinkNavigationPage(page);
            await paginationPage.load({ currentPage: 3, totalPages: 5 });
            const { paginationComponent } = paginationPage;
            await installClickDefaultPreventedTracker(page);

            // Act
            await paginationComponent.getPageLink(4).click();

            // Assert — the browser navigated to the link target and the click was not prevented.
            await expect(page).toHaveURL(/#page=4$/);
            expect(await getClickDefaultPrevented(page)).toBe(false);
        });

        test('should not navigate when a listener calls preventDefault on the event', async ({ page }) => {
            // Arrange
            const paginationPage = new PaginationLinkNavigationPage(page);
            await paginationPage.load({ currentPage: 3, totalPages: 5 });
            const { paginationComponent } = paginationPage;

            await page.evaluate(() => {
                document.querySelector('pie-pagination')?.addEventListener('pie-pagination-page-change', (event) => {
                    event.preventDefault();
                });
            });
            await installClickDefaultPreventedTracker(page);

            const urlBefore = page.url();

            // Act
            await paginationComponent.getPageLink(4).click();

            // Assert — the component cancelled the browser navigation.
            expect(page.url()).toBe(urlBefore);
            expect(await getClickDefaultPrevented(page)).toBe(true);
        });

        test('should not navigate or emit events when a disabled link is clicked', async ({ page }) => {
            // Arrange
            const paginationPage = new PaginationLinkNavigationPage(page);
            await paginationPage.load({ currentPage: 3, totalPages: 5, disabled: true });
            const { paginationComponent } = paginationPage;

            const urlBefore = page.url();

            // Act
            const snapshots = await captureEventsAfterAction(page, () => paginationComponent.getPageLink(4).click());

            // Assert
            expect(snapshots).toHaveLength(0);
            expect(page.url()).toBe(urlBefore);
        });

        test('should not emit events when the current page link is clicked', async ({ page }) => {
            // Arrange
            const paginationPage = new PaginationLinkNavigationPage(page);
            await paginationPage.load({ currentPage: 3, totalPages: 5 });
            const { paginationComponent } = paginationPage;

            const urlBefore = page.url();

            // Act
            const snapshots = await captureEventsAfterAction(page, () => paginationComponent.getPageLink(3).click());

            // Assert
            expect(snapshots).toHaveLength(0);
            expect(page.url()).toBe(urlBefore);
        });

        test('should not emit events when the previous link is clicked on the first page', async ({ page }) => {
            // Arrange
            const paginationPage = new PaginationLinkNavigationPage(page);
            await paginationPage.load({ currentPage: 1, totalPages: 5 });
            const { paginationComponent } = paginationPage;

            // Act
            const snapshots = await captureEventsAfterAction(page, () => paginationComponent.previousLinkLocator.click(), 'pie-pagination-prev');

            // Assert
            expect(snapshots).toHaveLength(0);
        });
    });
});
