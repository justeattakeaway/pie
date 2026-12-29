import { test, expect } from '@playwright/test';
import percySnapshot from '@percy/playwright';
import { BasePage } from '@justeattakeaway/pie-webc-testing/src/helpers/page-object/base-page.ts';
import { percyWidths } from '@justeattakeaway/pie-webc-testing/src/percy/breakpoints.ts';
import { avatar } from '../helpers/selectors';

test.describe('PieAvatar - Visual tests`', () => {
    test('should display the PieAvatar default variant successfully', async ({ page }) => {
        const avatarPage = new BasePage(page, 'avatar--default');
        const avatarComponent = page.locator(avatar.selectors.container.dataTestId);
        await avatarPage.load();

        await expect.soft(avatarComponent).toBeVisible();
        await percySnapshot(page, 'PieAvatar - Default Test');
    });

    test('should display the PieAvatar component when label is provided', async ({ page }) => {
        const avatarPage = new BasePage(page, 'avatar--default');
        avatarPage.args = 'label:Alice Johnson';
        const avatarComponent = page.locator(avatar.selectors.container.dataTestId);
        await avatarPage.load();

        await expect.soft(avatarComponent).toBeVisible();
        await percySnapshot(page, 'PieAvatar - Label Provided Test');
    });

    test('should display the PieAvatar component when src is provided', async ({ page }) => {
        const avatarPage = new BasePage(page, 'avatar--with-static-image');
        const avatarComponent = page.locator(avatar.selectors.container.dataTestId);
        const avatarImg = page.getByTestId(avatar.selectors.image.dataTestId);
        await avatarPage.load();

        await expect.soft(avatarComponent).toBeVisible();
        await expect.soft(avatarImg).toBeVisible();
        await percySnapshot(page, 'PieAvatar - Src Provided Test');
    });

    test('should display the PieAvatar fallback icon when the image fails to load', async ({ page }) => {
        const avatarPage = new BasePage(page, 'avatar--with-static-image-error');
        const avatarComponent = page.locator(avatar.selectors.container.dataTestId);
        const avatarIcon = page.getByTestId(avatar.selectors.icon.dataTestId);
        await avatarPage.load();

        await expect.soft(avatarComponent).toBeVisible();
        await expect.soft(avatarIcon).toBeVisible();
        await percySnapshot(page, 'PieAvatar - Image Error Fallback Test');
    });

    test('should display the PieAvatar as a button when tag is button', async ({ page }) => {
        const avatarPage = new BasePage(page, 'avatar--with-button-as-image');
        const avatarComponent = page.locator(avatar.selectors.container.dataTestId);
        const avatarButton = page.getByTestId(avatar.selectors.button.dataTestId);
        await avatarPage.load();

        await expect.soft(avatarComponent).toBeVisible();
        await expect.soft(avatarButton).toBeVisible();
        await percySnapshot(page, 'PieAvatar - Button With Image Test');
    });

    test('should display the PieAvatar as a link when tag is a', async ({ page }) => {
        const avatarPage = new BasePage(page, 'avatar--with-anchor-as-image');
        const avatarComponent = page.locator(avatar.selectors.container.dataTestId);
        const avatarAnchor = page.getByTestId(avatar.selectors.anchor.dataTestId);
        await avatarPage.load();

        await expect.soft(avatarComponent).toBeVisible();
        await expect.soft(avatarAnchor).toBeVisible();
        await percySnapshot(page, 'PieAvatar - Link With Image Test');
    });

    test('should display the PieAvatar outline when hasOutline is true', async ({ page }) => {
        const avatarPage = new BasePage(page, 'avatar--with-anchor-as-image-and-outline');
        const avatarComponent = page.locator(avatar.selectors.container.dataTestId);
        const avatarImg = page.getByTestId(avatar.selectors.image.dataTestId);
        await avatarPage.load();

        await expect.soft(avatarComponent).toBeVisible();
        await expect.soft(avatarImg).toBeVisible();
        await percySnapshot(page, 'PieAvatar - hasOutline Test');
    });

    test('should display the PieAvatar user icon when isIcon is true', async ({ page }) => {
        const avatarPage = new BasePage(page, 'avatar--with-icon');
        const avatarComponent = page.locator(avatar.selectors.container.dataTestId);
        const avatarIcon = page.getByTestId(avatar.selectors.icon.dataTestId);
        await avatarPage.load();

        await expect.soft(avatarComponent).toBeVisible();
        await expect.soft(avatarIcon).toBeVisible();
        await percySnapshot(page, 'PieAvatar - isIcon Test');
    });

    test('should display the PieAvatar user icon when isUnauthenticated is true', async ({ page }) => {
        const avatarPage = new BasePage(page, 'avatar--with-unauthenticated-icon');
        const avatarComponent = page.locator(avatar.selectors.container.dataTestId);
        const avatarIcon = page.getByTestId(avatar.selectors.icon.dataTestId);
        await avatarPage.load();

        await expect.soft(avatarComponent).toBeVisible();
        await expect.soft(avatarIcon).toBeVisible();
        await percySnapshot(page, 'PieAvatar - isUnauthenticated Test');
    });

    test('should render all size variations', async ({ page }) => {
        // Arrange
        const avatarPage = new BasePage(page, 'avatar--size-variations');
        await avatarPage.load();

        // Assert
        await percySnapshot(page, 'PieAvatar - Size variations', percyWidths);
    });

    test('should render all variant and subtle variations', async ({ page }) => {
        // Arrange
        const avatarPage = new BasePage(page, 'avatar--variant-variations');
        await avatarPage.load();

        // Assert
        await percySnapshot(page, 'PieAvatar - Variant variations', percyWidths);
    });

    test('should display the PieAvatar in the disabled state', async ({ page }) => {
        const avatarPage = new BasePage(page, 'avatar--with-label-and-disabled');
        const avatarComponent = page.locator(avatar.selectors.container.dataTestId);
        await avatarPage.load();

        await expect.soft(avatarComponent).toBeVisible();
        await percySnapshot(page, 'PieAvatar - Disabled Test');
    });

    test('should display the PieAvatar user icon in the disabled state', async ({ page }) => {
        const avatarPage = new BasePage(page, 'avatar--with-button-as-icon-and-disabled');
        const avatarComponent = page.locator(avatar.selectors.container.dataTestId);
        const avatarIcon = page.getByTestId(avatar.selectors.icon.dataTestId);
        await avatarPage.load();

        await expect.soft(avatarComponent).toBeVisible();
        await expect.soft(avatarIcon).toBeVisible();
        await percySnapshot(page, 'PieAvatar - Disabled Icon Test');
    });

    test('should render all disabled variant and subtle variations', async ({ page }) => {
        // Arrange
        const avatarPage = new BasePage(page, 'avatar--disabled-variations');
        await avatarPage.load();

        // Assert
        await percySnapshot(page, 'PieAvatar - Disabled variations', percyWidths);
    });

    const readingDirections = ['ltr', 'rtl'];

    readingDirections.forEach((direction) => {
        test(`should render initials in writing direction: ${direction}`, async ({ page }) => {
            const avatarPage = new BasePage(page, 'avatar--static-label-provided');
            await avatarPage.load({}, { writingDirection: direction });

            await expect.soft(page.getByTestId(avatar.selectors.initialsVisual.dataTestId)).toBeVisible();
            await percySnapshot(page, `PieAvatar - Initials - ${direction}`);
        });

        test(`should render Arabic initials in writing direction: ${direction}`, async ({ page }) => {
            const avatarPage = new BasePage(page, 'avatar--arabic-label');
            await avatarPage.load({}, { writingDirection: direction });

            await expect.soft(page.getByTestId(avatar.selectors.initialsVisual.dataTestId)).toBeVisible();
            await percySnapshot(page, `PieAvatar - Arabic Initials - ${direction}`);
        });
    });
});

