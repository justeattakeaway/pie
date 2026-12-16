import { test, expect, type Page } from '@playwright/test';
import { BasePage } from '@justeattakeaway/pie-webc-testing/src/helpers/page-object/base-page.ts';
import { dropdown } from '../helpers/page-object/selectors.ts';

const {
    input, option, status, loading, noResults, field,
} = dropdown.selectors;

type CapturedEvent = {
    type: string;
    detail: unknown;
    bubbles: boolean;
    composed: boolean;
};

const captureEvents = (page: Page) => page.evaluate(() => {
    const events: CapturedEvent[] = [];
    (window as typeof window & { dropdownEvents: CapturedEvent[] }).dropdownEvents = events;
    ['pie-dropdown-search', 'pie-dropdown-open', 'pie-dropdown-close', 'change'].forEach((type) => {
        document.addEventListener(type, (event) => {
            if (event.target !== document.querySelector('pie-dropdown')) return;
            events.push({
                type: event.type,
                detail: (event as CustomEvent).detail,
                bubbles: event.bubbles,
                composed: event.composed,
            });
        });
    });
});

const events = (page: Page) => page.evaluate(() => (window as typeof window & { dropdownEvents: CapturedEvent[] }).dropdownEvents);

test.describe('PieDropdown - external filtering', () => {
    test('should hide the popover until a query or external results are available', async ({ page }) => {
        await new BasePage(page, 'dropdown--single-select-searchable').load();
        await page.evaluate(async () => {
            const element = document.querySelector('pie-dropdown');
            element.isExternallyFiltered = true;
            element.options = [];
            element.noResultsText = 'No results';
            await element.updateComplete;
        });

        const search = page.getByTestId(input.dataTestId);
        const popover = page.getByTestId(dropdown.selectors.popover.dataTestId);
        await search.click();
        await expect(popover).toBeHidden();
        await expect(search).toHaveAttribute('aria-expanded', 'false');

        await search.fill('unknown');
        await expect(popover).toBeVisible();
        await expect(search).toHaveAttribute('aria-expanded', 'true');
        await expect(page.getByTestId(noResults.dataTestId)).toHaveText('No results');
    });

    [false, true].forEach((multiselect) => {
        test(`should render supplied ${multiselect ? 'multi' : 'single'} results in consumer order, including non-matches`, async ({ page }) => {
            await new BasePage(page, multiselect ? 'dropdown--multi-select-searchable' : 'dropdown--single-select-searchable').load();
            await page.evaluate(async () => {
                const element = document.querySelector('pie-dropdown');
                element.isExternallyFiltered = true;
                element.options = [
                    { value: 'curry', primaryText: 'Curry' },
                    { value: 'pizza', primaryText: 'Pizza' },
                    { value: 'brie', primaryText: 'Brie', secondaryText: '200g' },
                ];
                await element.updateComplete;
            });

            const search = page.getByTestId(input.dataTestId);
            await search.fill('cheese');
            const rows = page.getByTestId(option.dataTestId);
            await expect(rows).toHaveCount(3);
            await expect(rows.nth(0)).toContainText('Curry');
            await expect(rows.nth(1)).toContainText('Pizza');
            await expect(rows.nth(2)).toContainText('Brie');
            await expect(page.getByTestId(status.dataTestId)).toHaveText('3 option available');
            await expect(page.getByTestId(status.dataTestId)).toHaveAttribute('aria-live', 'polite');

            await search.fill('');
            await expect(rows).toHaveCount(3);
            await expect(rows.nth(0)).toContainText('Curry');

            await page.evaluate(async () => {
                const element = document.querySelector('pie-dropdown');
                element.options = [];
                await element.updateComplete;
            });
            await search.fill('cheese');
            await expect(page.getByTestId(noResults.dataTestId)).toHaveText('No results');
            await expect(page.getByTestId(status.dataTestId)).toHaveText('No results');
            await page.evaluate(async () => {
                const element = document.querySelector('pie-dropdown');
                element.isLoading = true;
                await element.updateComplete;
            });
            await expect(page.getByTestId(loading.dataTestId)).toContainText('Loading results...');
            await expect(page.getByTestId(status.dataTestId)).toHaveText('Loading results...');
            await expect(rows).toHaveCount(0);
        });
    });

    test('should toggle filtering at runtime without changing the value or emitting search or change', async ({ page }) => {
        await new BasePage(page, 'dropdown--complex-options-searchable').load();
        await captureEvents(page);
        const search = page.getByTestId(input.dataTestId);
        await search.fill('SLOW');
        const rows = page.getByTestId(option.dataTestId);
        await expect(rows).toHaveCount(1);
        await expect(rows.first()).toContainText('Curry');
        const before = await events(page);

        await page.evaluate(async () => {
            const element = document.querySelector('pie-dropdown');
            element.isExternallyFiltered = true;
            element.options = [{ value: 'brie', primaryText: 'Brie', secondaryText: '200g' }, { value: 'curry', primaryText: 'Curry' }];
            await element.updateComplete;
        });
        await expect(rows).toHaveCount(2);
        await expect(rows.first()).toContainText('Brie');
        await expect(search).toBeFocused();
        await expect(search).toHaveValue('SLOW');
        expect(await events(page)).toEqual(before);
        expect(await page.locator('pie-dropdown').evaluate((element) => element.value)).toBe('');

        await page.evaluate(async () => {
            const element = document.querySelector('pie-dropdown');
            element.isExternallyFiltered = false;
            await element.updateComplete;
        });
        await expect(rows).toHaveCount(0);
        expect(await events(page)).toEqual(before);
    });

    test('should leave non-searchable multiselect ordering unchanged when the flag is set', async ({ page }) => {
        await new BasePage(page, 'dropdown--multi-select').load();
        await page.evaluate(async () => {
            const element = document.querySelector('pie-dropdown');
            element.isExternallyFiltered = true;
            element.options = [{ value: 'curry', primaryText: 'Curry' }, { value: 'pizza', primaryText: 'Pizza' }, { value: 'burger', primaryText: 'Burger' }];
            await element.updateComplete;
        });
        await page.getByTestId(field.dataTestId).click({ position: { x: 10, y: 24 } });
        const rows = page.getByTestId(option.dataTestId);
        await expect(rows.nth(0)).toContainText('Pizza');
        await expect(rows.nth(1)).toContainText('Burger');
        await expect(rows.nth(2)).toContainText('Curry');
    });

    test('should retain the selected label, icon, form value and validity when results change, and reset to the initial selection', async ({ page }) => {
        await new BasePage(page, 'dropdown--external-filtering-form').load();
        await captureEvents(page);
        const search = page.getByTestId(input.dataTestId);
        await expect(search).toHaveValue('Pizza');
        await search.fill('spicy');
        await page.evaluate(async () => {
            const element = document.querySelector('pie-dropdown');
            element.options = [{ value: 'curry', primaryText: 'Curry', icon: 'icon-clock' }];
            await element.updateComplete;
        });
        await expect(page.getByTestId(option.dataTestId)).toHaveCount(1);
        await expect(page.getByTestId(option.dataTestId)).toContainText('Curry');
        await expect(page.locator('pie-dropdown .c-dropdown-selectionIcon icon-food')).toHaveCount(1);
        expect(await page.evaluate(() => ({
            data: [...new FormData(document.querySelector('form')).entries()],
            valid: document.querySelector('pie-dropdown').checkValidity(),
        }))).toEqual({ data: [['meals', 'pizza']], valid: true });
        const beforeClose = await events(page);
        await page.keyboard.press('Escape');
        await expect(search).toHaveValue('Pizza');
        const afterClose = await events(page);
        expect(afterClose.filter((event) => event.type === 'pie-dropdown-search')).toEqual(beforeClose.filter((event) => event.type === 'pie-dropdown-search'));
        expect(afterClose.filter((event) => event.type === 'pie-dropdown-close').at(-1)?.detail).toEqual({ source: 'keyboard' });

        await search.fill('spicy');
        await page.getByTestId(option.dataTestId).filter({ hasText: 'Curry' }).click();
        await expect(search).toHaveValue('Curry');
        await search.fill('other');
        const beforeReset = await events(page);
        await page.evaluate(() => document.querySelector('form').reset());
        await expect(search).toHaveValue('Pizza');
        await expect(page.locator('pie-dropdown .c-dropdown-selectionIcon icon-food')).toHaveCount(1);
        expect(await page.evaluate(() => [...new FormData(document.querySelector('form')).entries()])).toEqual([['meals', 'pizza']]);
        const afterReset = await events(page);
        expect(afterReset.filter((event) => event.type === 'pie-dropdown-search')).toEqual(beforeReset.filter((event) => event.type === 'pie-dropdown-search'));
        expect(afterReset.filter((event) => event.type === 'change')).toHaveLength(beforeReset.filter((event) => event.type === 'change').length + 1);
    });

    test('should prefer refreshed selected data and never reuse a former label for a new or cleared value', async ({ page }) => {
        await new BasePage(page, 'dropdown--external-filtering-form').load();
        const search = page.getByTestId(input.dataTestId);
        await page.evaluate(async () => {
            const element = document.querySelector('pie-dropdown');
            element.options = [{ value: 'pizza', primaryText: 'New Pizza', icon: 'icon-star' }];
            await element.updateComplete;
        });
        await expect(search).toHaveValue('New Pizza');
        await expect(page.locator('pie-dropdown .c-dropdown-selectionIcon icon-star')).toHaveCount(1);
        await page.evaluate(async () => {
            const element = document.querySelector('pie-dropdown');
            element.options = [];
            await element.updateComplete;
            element.value = 'unknown';
            await element.updateComplete;
        });
        await expect(search).toHaveValue('');
        await expect(page.locator('pie-dropdown .c-dropdown-selectionIcon')).toHaveCount(0);
        await page.evaluate(async () => {
            const element = document.querySelector('pie-dropdown');
            element.value = '';
            await element.updateComplete;
        });
        await expect(search).toHaveValue('');
        expect(await page.locator('pie-dropdown').evaluate((element) => element.checkValidity())).toBe(false);
        expect(await page.evaluate(() => [...new FormData(document.querySelector('form')).entries()])).toEqual([]);
    });

    test('should retain multiple selections across searches, checked state, consumer order and submission', async ({ page }) => {
        await new BasePage(page, 'dropdown--example-multi-form').load();
        await page.evaluate(async () => {
            const element = document.querySelector('pie-dropdown');
            element.isSearchable = true;
            element.isExternallyFiltered = true;
            element.selectedCountText = '{count} selected';
            await element.updateComplete;
        });
        const search = page.getByTestId(input.dataTestId);
        await search.fill('spicy');
        await page.evaluate(async () => {
            const element = document.querySelector('pie-dropdown');
            element.options = [{ value: 'curry', primaryText: 'Curry' }];
            await element.updateComplete;
        });
        await page.getByTestId(option.dataTestId).locator('pie-checkbox').click();
        await search.fill('');
        await search.fill('italian');
        await page.evaluate(async () => {
            const element = document.querySelector('pie-dropdown');
            element.options = [{ value: 'pizza', primaryText: 'Pizza' }];
            await element.updateComplete;
        });
        await page.getByTestId(option.dataTestId).locator('pie-checkbox').click();
        await expect(page.locator('pie-chip')).toHaveText('2 selected');
        expect(await page.evaluate(() => [...new FormData(document.querySelector('form')).entries()])).toEqual([['meals', 'curry'], ['meals', 'pizza']]);
        await page.evaluate(async () => {
            const element = document.querySelector('pie-dropdown');
            element.options = [{ value: 'burger', primaryText: 'Burger' }, { value: 'pizza', primaryText: 'Pizza' }, { value: 'curry', primaryText: 'Curry' }];
            await element.updateComplete;
        });
        const rows = page.getByTestId(option.dataTestId);
        await expect(rows).toHaveCount(3);
        await expect(rows.nth(0)).toContainText('Burger');
        await expect(rows.nth(1)).toContainText('Pizza');
        await expect(rows.nth(2)).toContainText('Curry');
        await expect(rows.nth(0).locator('pie-checkbox')).not.toHaveJSProperty('checked', true);
        await expect(rows.nth(1).locator('pie-checkbox')).toHaveJSProperty('checked', true);
        await expect(rows.nth(2).locator('pie-checkbox')).toHaveJSProperty('checked', true);
        await page.keyboard.press('Escape');
        await page.keyboard.press('ArrowDown');
        await expect(rows.nth(0)).toContainText('Burger');
    });

    test('should reset multiselect to the initial value without restoring consumer results or emitting search', async ({ page }) => {
        await new BasePage(page, 'dropdown--external-filtering-multi-form').load();
        await captureEvents(page);
        const search = page.getByTestId(input.dataTestId);
        await search.fill('spicy');
        await page.evaluate(async () => {
            const element = document.querySelector('pie-dropdown');
            element.options = [{ value: 'curry', primaryText: 'Curry' }];
            await element.updateComplete;
        });
        await page.getByTestId(option.dataTestId).locator('pie-checkbox').click();
        await expect(page.locator('pie-chip')).toHaveText('2 selected');
        const beforeReset = await events(page);
        await page.evaluate(() => document.querySelector('form').reset());
        await expect(page.locator('pie-chip')).toHaveText('1 selected');
        await expect(search).toHaveValue('');
        expect(await page.evaluate(() => [...new FormData(document.querySelector('form')).entries()])).toEqual([['meals', 'pizza']]);
        expect(await page.locator('pie-dropdown').evaluate((element) => element.options)).toEqual([{ value: 'curry', primaryText: 'Curry' }]);
        const afterReset = await events(page);
        expect(afterReset.filter((event) => event.type === 'pie-dropdown-search')).toEqual(beforeReset.filter((event) => event.type === 'pie-dropdown-search'));
        expect(afterReset.filter((event) => event.type === 'change')).toHaveLength(beforeReset.filter((event) => event.type === 'change').length + 1);
    });

    test('should preserve focus during result replacement and skip disabled options with the keyboard', async ({ page }) => {
        await new BasePage(page, 'dropdown--single-select-searchable').load();
        await page.evaluate(async () => {
            const element = document.querySelector('pie-dropdown');
            element.isExternallyFiltered = true;
            await element.updateComplete;
        });
        const search = page.getByTestId(input.dataTestId);
        await search.fill('remote');
        await page.evaluate(async () => {
            const element = document.querySelector('pie-dropdown');
            element.options = [
                { value: 'salad', primaryText: 'Salad', disabled: true },
                { value: 'curry', primaryText: 'Curry' },
                { value: 'pizza', primaryText: 'Pizza' },
            ];
            await element.updateComplete;
        });
        await expect(search).toBeFocused();
        const rows = page.getByTestId(option.dataTestId);
        await expect(rows.nth(0)).toHaveAttribute('aria-disabled', 'true');
        await page.keyboard.press('ArrowDown');
        await expect(rows.nth(1)).toBeFocused();
        await page.keyboard.press('ArrowDown');
        await expect(rows.nth(2)).toBeFocused();
        await page.keyboard.press('Enter');
        await expect(search).toHaveValue('Pizza');
    });

    test('should emit public search and lifecycle events without spurious events on updates or close', async ({ page }) => {
        await new BasePage(page, 'dropdown--single-select-searchable').load();
        await page.evaluate(async () => {
            const element = document.querySelector('pie-dropdown');
            element.isExternallyFiltered = true;
            await element.updateComplete;
        });
        await captureEvents(page);
        const search = page.getByTestId(input.dataTestId);
        await search.fill('cheese');
        await search.fill('');
        let captured = await events(page);
        expect(captured.filter((event) => event.type === 'pie-dropdown-search').map((event) => event.detail)).toEqual([{ searchText: 'cheese' }, { searchText: '' }]);
        expect(captured.filter((event) => event.type === 'pie-dropdown-open').map((event) => event.detail)).toEqual([{ source: 'keyboard' }]);
        expect(captured.every((event) => event.bubbles && event.composed)).toBe(true);
        await page.evaluate(async () => {
            const element = document.querySelector('pie-dropdown');
            element.options = [{ value: 'brie', primaryText: 'Brie' }];
            element.isExternallyFiltered = false;
            await element.updateComplete;
        });
        expect(await events(page)).toEqual(captured);
        await page.keyboard.press('Escape');
        captured = await events(page);
        expect(captured.filter((event) => event.type === 'pie-dropdown-close').map((event) => event.detail)).toEqual([{ source: 'keyboard' }]);
        expect(captured.filter((event) => event.type === 'pie-dropdown-search')).toHaveLength(2);
        expect(captured.filter((event) => event.type === 'change')).toHaveLength(0);
    });

    test('should allow a consumer to discard stale responses after newer searches, close and reset', async ({ page }) => {
        await new BasePage(page, 'dropdown--external-filtering-form').load();
        await page.evaluate(() => {
            const element = document.querySelector('pie-dropdown');
            const form = document.querySelector('form');
            let generation = 0;
            const pending: Record<string, () => void> = {};
            (window as typeof window & { resolveSearch: (query: string) => void }).resolveSearch = (query) => pending[query]();
            element.addEventListener('pie-dropdown-search', (event: CustomEvent<{ searchText: string }>) => {
                const query = event.detail.searchText;
                const request = ++generation;
                pending[query] = () => {
                    if (request === generation) element.options = [{ value: query, primaryText: `Result ${query}` }];
                };
            });
            element.addEventListener('pie-dropdown-close', () => { generation += 1; });
            form.addEventListener('reset', () => { generation += 1; });
        });
        const search = page.getByTestId(input.dataTestId);
        const rows = page.getByTestId(option.dataTestId);
        const resolve = (query: string) => page.evaluate((value) => {
            (window as typeof window & { resolveSearch: (query: string) => void }).resolveSearch(value);
        }, query);

        await search.fill('old');
        await search.fill('new');
        await resolve('new');
        await expect(rows).toHaveText('Result new');
        await resolve('old');
        await expect(rows).toHaveText('Result new');
        await search.fill('closing');
        await page.keyboard.press('Escape');
        await resolve('closing');
        expect(await page.locator('pie-dropdown').evaluate((element) => element.options)).toEqual([{ value: 'new', primaryText: 'Result new' }]);

        await search.fill('resetting');
        await page.evaluate(() => document.querySelector('form').reset());
        await resolve('resetting');
        expect(await page.locator('pie-dropdown').evaluate((element) => element.options)).toEqual([{ value: 'new', primaryText: 'Result new' }]);
    });
});
