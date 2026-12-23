import { test, expect, type Page } from '@playwright/test';
import { BasePage } from '@justeattakeaway/pie-webc-testing/src/helpers/page-object/base-page.ts';
import { sizes, variants } from '../../src/defs.ts';

declare global {
    interface Window {
        __avatarClicks?: number;
    }
}

const avatarInitialsTestCases = [
    { input: 'Alice Johnson', expectedVisual: 'AJ', expectedScreenReader: 'A, J' },
    { input: 'John Davis Smith', expectedVisual: 'JS', expectedScreenReader: 'J, S' },
    { input: 'John Davis-Smith', expectedVisual: 'JD', expectedScreenReader: 'J, D' },
    { input: 'Jean-Luc Picard', expectedVisual: 'JP', expectedScreenReader: 'J, P' },
    { input: '  Mary   Anne  ', expectedVisual: 'MA', expectedScreenReader: 'M, A' },
    { input: 'Madonna', expectedVisual: 'M', expectedScreenReader: 'M' },
    { input: 'John 123', expectedVisual: 'J1', expectedScreenReader: 'J, 1' },
    { input: "D'Angelo Russell", expectedVisual: 'DR', expectedScreenReader: 'D, R' },
    { input: '-*Mary Bell', expectedVisual: 'MB', expectedScreenReader: 'M, B' },
    { input: 'John **// Bell', expectedVisual: 'JB', expectedScreenReader: 'J, B' },
    { input: '!! John Bell !!', expectedVisual: 'JB', expectedScreenReader: 'J, B' },
    { input: 'Óleg Łukaszewicz', expectedVisual: 'ÓŁ', expectedScreenReader: 'Ó, Ł' },
    { input: 'anne johnson', expectedVisual: 'AJ', expectedScreenReader: 'A, J' },
    // Expected values are two separate characters (م then ع); editors display adjacent Arabic letters in joined form.
    { input: 'محمد علي', expectedVisual: 'مع', expectedScreenReader: 'م, ع' },
];
const avatarEdgeTestCases = [
    { input: '' },
    { input: null },
    { input: undefined },
];

test.describe('PieAvatar - Component tests', () => {
    test('should render as image when src is provided', async ({ page }) => {
        // Arrange
        const avatarPage = new BasePage(page, 'avatar--with-static-image');
        await avatarPage.load();

        // Act
        const avatarComponentImg = page.getByTestId('pie-avatar-image');

        // Assert
        await expect(avatarComponentImg).toHaveAttribute('src');
        await expect(avatarComponentImg).toHaveAttribute('alt', '');
    });

    test('should render as a div when tag is not provided', async ({ page }) => {
        // Arrange
        const avatarPage = new BasePage(page, 'avatar--default');
        await avatarPage.load();

        // Act
        const avatarComponentDiv = page.getByTestId('pie-avatar-div');

        // Assert
        await expect(avatarComponentDiv).toBeVisible();
    });

    test('should render as a div when tag is div', async ({ page }) => {
        // Arrange
        const avatarPage = new BasePage(page, 'avatar--default');
        await avatarPage.load({ tag: 'div' });

        // Act
        const avatarComponentDiv = page.getByTestId('pie-avatar-div');

        // Assert
        await expect(avatarComponentDiv).toBeVisible();
    });

    avatarEdgeTestCases.forEach(({ input }) => {
        test(`should render user icon when label is ${input}`, async ({ page }) => {
            // Arrange
            const avatarPage = new BasePage(page, 'avatar--default');
            avatarPage.args = ''; // don't set label
            await avatarPage.load();

            // Act
            const avatarComponentIcon = page.getByTestId('pie-avatar-icon');

            // Assert
            await expect(avatarComponentIcon).toBeVisible();
        });

        test(`should be ommitted by screenreaders when label is ${input}`, async ({ page }) => {
            // Arrange
            const avatarPage = new BasePage(page, 'avatar--default');
            avatarPage.args = ''; // don't set label
            await avatarPage.load();

            // Act
            const avatarComponentIcon = page.getByTestId('pie-avatar-icon');

            // Assert
            await expect(avatarComponentIcon).toHaveAttribute('aria-hidden');
        });
    });

    test.describe('PieAvatar - Image error fallback', () => {
        test('should render the fallback icon when the image fails to load', async ({ page }) => {
            // Arrange
            const avatarPage = new BasePage(page, 'avatar--with-static-image-error');
            await avatarPage.load();

            // Act
            const avatarComponentIcon = page.getByTestId('pie-avatar-icon');
            const avatarComponentImg = page.getByTestId('pie-avatar-image');

            // Assert
            await expect(avatarComponentIcon).toBeVisible();
            await expect(avatarComponentImg).toHaveCount(0);
        });

        test('should retry loading the image when src changes after a failure', async ({ page }) => {
            // Arrange
            const avatarPage = new BasePage(page, 'avatar--with-static-image-error');
            await avatarPage.load();

            const avatarComponentIcon = page.getByTestId('pie-avatar-icon');
            const avatarComponentImg = page.getByTestId('pie-avatar-image');
            await expect(avatarComponentIcon).toBeVisible();
            await expect(avatarComponentImg).toHaveCount(0);

            // Act - point the avatar at an image that loads
            await page.evaluate(() => {
                document.querySelector('pie-avatar')?.setAttribute('src', './static/images/pie-avatar--static-image.jpg');
            });

            // Assert
            await expect(avatarComponentImg).toBeVisible();
            await expect(avatarComponentImg).toHaveAttribute('src', './static/images/pie-avatar--static-image.jpg');
            await expect(avatarComponentIcon).toHaveCount(0);
            await expect.poll(() => avatarComponentImg.evaluate((img) => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
        });

        test('should render the fallback icon again when the updated image also fails', async ({ page }) => {
            // Arrange
            const avatarPage = new BasePage(page, 'avatar--with-static-image-error');
            await avatarPage.load();

            const avatarComponentIcon = page.getByTestId('pie-avatar-icon');
            const avatarComponentImg = page.getByTestId('pie-avatar-image');
            await expect(avatarComponentIcon).toBeVisible();

            // Act - recover with a valid image, then fail again
            await page.evaluate(() => {
                document.querySelector('pie-avatar')?.setAttribute('src', './static/images/pie-avatar--static-image.jpg');
            });
            await expect(avatarComponentImg).toBeVisible();

            await page.evaluate(() => {
                document.querySelector('pie-avatar')?.setAttribute('src', './static/images/does-not-exist.jpg');
            });

            // Assert
            await expect(avatarComponentIcon).toBeVisible();
            await expect(avatarComponentImg).toHaveCount(0);
        });
    });
});

test.describe('PieAvatar - isIcon', () => {
    test('should render the user icon when isIcon is true, even when a label is provided', async ({ page }) => {
        // Arrange
        const avatarPage = new BasePage(page, 'avatar--default');
        await avatarPage.load({ isIcon: true });
        await page.locator('pie-avatar').waitFor({ state: 'visible' });

        // Act
        await page.evaluate(async () => {
            const avatar = document.querySelector('pie-avatar');
            avatar?.setAttribute('label', 'Alice Johnson');
            await avatar?.updateComplete;
        });

        // Assert
        await expect(page.getByTestId('pie-avatar-icon')).toBeVisible();
        await expect(page.getByTestId('pie-avatar-initials-visual')).toHaveCount(0);
    });

    test('should render the user icon when isIcon is true, even when src is provided', async ({ page }) => {
        // Arrange
        const avatarPage = new BasePage(page, 'avatar--with-static-image');
        await avatarPage.load({ isIcon: true });

        // Assert
        await expect(page.getByTestId('pie-avatar-icon')).toBeVisible();
        await expect(page.getByTestId('pie-avatar-image')).toHaveCount(0);
    });

    test('should render the user icon when both label and src are provided and isIcon is true', async ({ page }) => {
        // Arrange
        const avatarPage = new BasePage(page, 'avatar--with-icon');
        await avatarPage.load();

        // Assert
        await expect(page.getByTestId('pie-avatar-icon')).toBeVisible();
        await expect(page.getByTestId('pie-avatar-image')).toHaveCount(0);
        await expect(page.getByTestId('pie-avatar-initials-visual')).toHaveCount(0);
    });
});

test.describe('PieAvatar - isUnauthenticated', () => {
    test('should render the user icon when isUnauthenticated is true', async ({ page }) => {
        // Arrange
        const avatarPage = new BasePage(page, 'avatar--default');
        await avatarPage.load({ label: 'Alice Johnson', isUnauthenticated: true });

        // Assert
        await expect(page.getByTestId('pie-avatar-icon')).toBeVisible();
        await expect(page.getByTestId('pie-avatar-initials-visual')).toHaveCount(0);
        await expect(page.getByTestId('pie-avatar-div')).toHaveClass(/c-avatar--unauthenticated/);
    });

    test('should not render the user icon when isUnauthenticated is false', async ({ page }) => {
        // Arrange
        const avatarPage = new BasePage(page, 'avatar--default');
        await avatarPage.load({ label: 'Alice Johnson' });

        // Assert
        await expect(page.getByTestId('pie-avatar-icon')).toHaveCount(0);
        await expect(page.getByTestId('pie-avatar-initials-visual')).toBeVisible();
        await expect(page.getByTestId('pie-avatar-div')).not.toHaveClass(/c-avatar--unauthenticated/);
    });
});

test.describe('PieAvatar - Label with no letters or numbers', () => {
    test('should render user icon when label contains no letters or numbers', async ({ page }) => {
        // Arrange
        const avatarPage = new BasePage(page, 'avatar--default');
        await avatarPage.load();

        await page.locator('pie-avatar').waitFor({ state: 'visible' });

        // Act
        await page.evaluate(async () => {
            const avatarComponent = document.querySelector('pie-avatar');
            avatarComponent?.setAttribute('label', '***');
        });

        // Assert
        await expect(page.getByTestId('pie-avatar-icon')).toBeVisible();
        await expect(page.getByTestId('pie-avatar-initials-visual')).toHaveCount(0);
    });
});

avatarInitialsTestCases.forEach(({ input, expectedVisual, expectedScreenReader }) => {
    test(`should render ${expectedVisual} initials visually and ${expectedScreenReader} for screenreaders when label is ${input}`, async ({ page }) => {
        // Arrange
        const avatarPage = new BasePage(page, 'avatar--default');
        await avatarPage.load();

        // Wait for the component to be ready before using page.evaluate
        await page.locator('pie-avatar').waitFor({ state: 'visible' });

        // Act - Have to manually set the label as Storybook doesn't support certain characters when passed via query params
        await page.evaluate(async (input) => {
            const avatarComponent = document.querySelector('pie-avatar');
            avatarComponent?.setAttribute('label', `${input}`);
        }, input);
        const avatarComponentVisual = page.getByTestId('pie-avatar-initials-visual');
        const avatarComponentScreenreader = page.getByTestId('pie-avatar-initials-screenreader');

        // Assert
        await expect(avatarComponentVisual).toHaveText(expectedVisual);
        await expect(avatarComponentVisual).toHaveAttribute('aria-hidden');
        await expect(avatarComponentScreenreader).toHaveText(expectedScreenReader);
        await expect(avatarComponentScreenreader).not.toHaveAttribute('aria-hidden');
    });
});

test.describe('PieAvatar - Initials typography', () => {
    test('should render each initial in its own box so joining scripts do not connect them', async ({ page }) => {
        // Arrange
        const avatarPage = new BasePage(page, 'avatar--default');
        await avatarPage.load();

        await page.locator('pie-avatar').waitFor({ state: 'visible' });

        // Act — Arabic initials would otherwise be shaped into one connected glyph.
        await page.evaluate(() => {
            document.querySelector('pie-avatar')?.setAttribute('label', 'محمد علي');
        });

        const initials = page.getByTestId('pie-avatar-initial');

        // Assert
        await expect(initials).toHaveCount(2);
        await expect(initials.first()).toHaveText('م');
        await expect(initials.last()).toHaveText('ع');
        await expect(initials.first()).toHaveCSS('display', 'inline-block');
        await expect(initials.last()).toHaveCSS('display', 'inline-block');
    });

    test('should resolve Arabic initials right-to-left regardless of page direction', async ({ page }) => {
        // Arrange
        const avatarPage = new BasePage(page, 'avatar--default');
        await avatarPage.load();

        await page.locator('pie-avatar').waitFor({ state: 'visible' });

        // Act — LTR page showing an Arabic name.
        await page.evaluate(() => {
            document.querySelector('pie-avatar')?.setAttribute('label', 'محمد علي');
        });

        // Assert
        const initialsVisual = page.getByTestId('pie-avatar-initials-visual');
        await expect(initialsVisual).toHaveAttribute('dir', 'auto');
        await expect(initialsVisual).toHaveCSS('direction', 'rtl');
    });

    test('should resolve Latin initials left-to-right regardless of page direction', async ({ page }) => {
        // Arrange
        const avatarPage = new BasePage(page, 'avatar--default');
        await avatarPage.load({}, { writingDirection: 'rtl' });

        await page.locator('pie-avatar').waitFor({ state: 'visible' });

        // Act — RTL page showing a Latin name.
        await page.evaluate(() => {
            document.querySelector('pie-avatar')?.setAttribute('label', 'Alice Johnson');
        });

        // Assert
        const initialsVisual = page.getByTestId('pie-avatar-initials-visual');
        await expect(initialsVisual).toHaveAttribute('dir', 'auto');
        await expect(initialsVisual).toHaveCSS('direction', 'ltr');
    });
});

test.describe('PieAvatar - Button focus behaviour', () => {
    test('should focus the internal button when the avatar is focused programmatically', async ({ page }) => {
        // Arrange
        const avatarPage = new BasePage(page, 'avatar--with-button-as-image');
        await avatarPage.load();

        await page.locator('pie-avatar').waitFor({ state: 'visible' });

        // Act
        await page.evaluate(() => {
            document.querySelector('pie-avatar')?.focus();
        });

        // Assert
        await expect(page.getByTestId('pie-avatar-button')).toBeFocused();
    });

    test('should focus the internal button when tabbing to the avatar', async ({ page }) => {
        // Arrange
        const avatarPage = new BasePage(page, 'avatar--with-button-as-image');
        await avatarPage.load();

        await page.locator('pie-avatar').waitFor({ state: 'visible' });

        // Act
        await page.keyboard.press('Tab');

        // Assert
        await expect(page.getByTestId('pie-avatar-button')).toBeFocused();
    });

    test('should apply the focus-visible ring to the internal button when focused via keyboard', async ({ page }) => {
        // Arrange
        const avatarPage = new BasePage(page, 'avatar--with-button-as-image');
        await avatarPage.load();

        await page.locator('pie-avatar').waitFor({ state: 'visible' });

        // Act
        await page.keyboard.press('Tab');

        // Assert
        await expect(page.getByTestId('pie-avatar-button')).not.toHaveCSS('box-shadow', 'none');
    });
});

test.describe('PieAvatar - Button activation', () => {
    const installClickCounter = (page: Page) => page.evaluate(() => {
        window.__avatarClicks = 0;
        document.querySelector('pie-avatar')?.addEventListener('click', () => {
            window.__avatarClicks = (window.__avatarClicks ?? 0) + 1;
        });
    });

    const loadButtonAvatar = async (page: Page) => {
        const avatarPage = new BasePage(page, 'avatar--with-button-as-image');
        await avatarPage.load();
        await page.locator('pie-avatar').waitFor({ state: 'visible' });
        await installClickCounter(page);
    };

    test('should fire a click event on pie-avatar when the avatar is clicked', async ({ page }) => {
        // Arrange
        await loadButtonAvatar(page);
        const countBefore = await page.evaluate(() => window.__avatarClicks ?? 0);

        // Act
        await page.locator('pie-avatar').click();

        // Assert
        await page.waitForFunction((count) => (window.__avatarClicks ?? 0) > count, countBefore);
    });

    test('should fire a click event on pie-avatar when the focused button is activated with Enter', async ({ page }) => {
        // Arrange
        await loadButtonAvatar(page);
        await page.keyboard.press('Tab');
        await expect(page.getByTestId('pie-avatar-button')).toBeFocused();
        const countBefore = await page.evaluate(() => window.__avatarClicks ?? 0);

        // Act
        await page.keyboard.press('Enter');

        // Assert
        await page.waitForFunction((count) => (window.__avatarClicks ?? 0) > count, countBefore);
    });

    test('should fire a click event on pie-avatar when the focused button is activated with Space', async ({ page }) => {
        // Arrange
        await loadButtonAvatar(page);
        await page.keyboard.press('Tab');
        await expect(page.getByTestId('pie-avatar-button')).toBeFocused();
        const countBefore = await page.evaluate(() => window.__avatarClicks ?? 0);

        // Act
        await page.keyboard.press('Space');

        // Assert
        await page.waitForFunction((count) => (window.__avatarClicks ?? 0) > count, countBefore);
    });
});

test.describe('PieAvatar - Link variant', () => {
    test('should forward href, target and rel to the internal anchor', async ({ page }) => {
        // Arrange
        const avatarPage = new BasePage(page, 'avatar--with-anchor-as-icon');
        await avatarPage.load({
            href: 'https://pie.design',
            target: '_blank',
            rel: 'noopener noreferrer',
        });

        // Act
        const anchor = page.getByTestId('pie-avatar-anchor');

        // Assert
        await expect(anchor).toHaveAttribute('href', 'https://pie.design');
        await expect(anchor).toHaveAttribute('target', '_blank');
        await expect(anchor).toHaveAttribute('rel', 'noopener noreferrer');
    });
});

test.describe('PieAvatar - Link focus behaviour', () => {
    const loadAnchorAvatar = async (page: Page) => {
        const avatarPage = new BasePage(page, 'avatar--with-anchor-as-image');
        await avatarPage.load();
        await page.locator('pie-avatar').waitFor({ state: 'visible' });
    };

    test('should focus the internal anchor when tabbing to the avatar', async ({ page }) => {
        // Arrange
        await loadAnchorAvatar(page);

        // Act
        await page.keyboard.press('Tab');

        // Assert
        await expect(page.getByTestId('pie-avatar-anchor')).toBeFocused();
    });

    test('should apply the focus-visible ring to the internal anchor when focused via keyboard', async ({ page }) => {
        // Arrange
        await loadAnchorAvatar(page);

        // Act
        await page.keyboard.press('Tab');

        // Assert
        await expect(page.getByTestId('pie-avatar-anchor')).not.toHaveCSS('box-shadow', 'none');
    });
});

test.describe('PieAvatar - Link activation', () => {
    const installClickCounter = (page: Page) => page.evaluate(() => {
        window.__avatarClicks = 0;
        document.querySelector('pie-avatar')?.addEventListener('click', (event) => {
            // Prevent the anchor from navigating away so the assertions can run.
            event.preventDefault();
            window.__avatarClicks = (window.__avatarClicks ?? 0) + 1;
        });
    });

    const loadAnchorAvatar = async (page: Page) => {
        const avatarPage = new BasePage(page, 'avatar--with-anchor-as-image');
        await avatarPage.load();
        await page.locator('pie-avatar').waitFor({ state: 'visible' });
        await installClickCounter(page);
    };

    test('should fire a click event on pie-avatar when the link is clicked', async ({ page }) => {
        // Arrange
        await loadAnchorAvatar(page);
        const countBefore = await page.evaluate(() => window.__avatarClicks ?? 0);

        // Act
        await page.locator('pie-avatar').click();

        // Assert
        await page.waitForFunction((count) => (window.__avatarClicks ?? 0) > count, countBefore);
    });

    test('should fire a click event on pie-avatar when the focused link is activated with Enter', async ({ page }) => {
        // Arrange
        await loadAnchorAvatar(page);
        await page.keyboard.press('Tab');
        await expect(page.getByTestId('pie-avatar-anchor')).toBeFocused();
        const countBefore = await page.evaluate(() => window.__avatarClicks ?? 0);

        // Act
        await page.keyboard.press('Enter');

        // Assert
        await page.waitForFunction((count) => (window.__avatarClicks ?? 0) > count, countBefore);
    });
});

test.describe('PieAvatar - aria label', () => {
    test('should apply aria-label to the internal button when tag is button', async ({ page }) => {
        // Arrange
        const avatarPage = new BasePage(page, 'avatar--with-button-as-icon');
        await avatarPage.load({ aria: { label: 'Test aria-label' } });

        // Assert
        await expect(page.getByTestId('pie-avatar-button')).toHaveAttribute('aria-label', 'Test aria-label');
    });

    test('should apply aria-label to the internal anchor when tag is a', async ({ page }) => {
        // Arrange
        const avatarPage = new BasePage(page, 'avatar--with-anchor-as-icon');
        await avatarPage.load({ aria: { label: 'Test aria-label' } });

        // Assert
        await expect(page.getByTestId('pie-avatar-anchor')).toHaveAttribute('aria-label', 'Test aria-label');
    });

    test('should not apply aria-label to the div when tag is div', async ({ page }) => {
        // Arrange
        const avatarPage = new BasePage(page, 'avatar--default');
        await avatarPage.load({ aria: { label: 'Test aria-label' } });

        // Assert
        await expect(page.getByTestId('pie-avatar-div')).not.toHaveAttribute('aria-label');
    });

    test('should not apply aria-label when the aria prop is not provided', async ({ page }) => {
        // Arrange
        const avatarPage = new BasePage(page, 'avatar--with-button-as-image');
        await avatarPage.load();

        // Assert
        await expect(page.getByTestId('pie-avatar-button')).not.toHaveAttribute('aria-label');
    });
});

test.describe('PieAvatar - Size', () => {
    sizes.forEach((size) => {
        test(`should apply the ${size} size class when size is ${size}`, async ({ page }) => {
            // Arrange
            const avatarPage = new BasePage(page, 'avatar--default');
            await avatarPage.load({ size });

            // Act
            const avatarComponent = page.getByTestId('pie-avatar-div');

            // Assert
            await expect(avatarComponent).toHaveClass(new RegExp(`c-avatar--${size}`));
        });
    });

    test('should apply the default small size class when no size is provided', async ({ page }) => {
        // Arrange
        const avatarPage = new BasePage(page, 'avatar--default');
        await avatarPage.load();

        // Act
        const avatarComponent = page.getByTestId('pie-avatar-div');

        // Assert
        await expect(avatarComponent).toHaveClass(/c-avatar--small/);
    });

    test('should fall back to the default size when an invalid size is provided', async ({ page }) => {
        // Arrange
        const avatarPage = new BasePage(page, 'avatar--default');
        await avatarPage.load({ size: 'invalid' });

        // Act
        const avatarComponent = page.getByTestId('pie-avatar-div');

        // Assert
        await expect(avatarComponent).toHaveClass(/c-avatar--small/);
    });
});

test.describe('PieAvatar - Variant', () => {
    variants.forEach((variant) => {
        test(`should apply the ${variant} variant class when variant is ${variant}`, async ({ page }) => {
            // Arrange
            const avatarPage = new BasePage(page, 'avatar--default');
            await avatarPage.load({ variant });

            // Act
            const avatarComponent = page.getByTestId('pie-avatar-div');

            // Assert
            await expect(avatarComponent).toHaveClass(new RegExp(`c-avatar--${variant}`));
        });
    });

    test('should apply the default neutral variant class when no variant is provided', async ({ page }) => {
        // Arrange
        const avatarPage = new BasePage(page, 'avatar--default');
        await avatarPage.load();

        // Act
        const avatarComponent = page.getByTestId('pie-avatar-div');

        // Assert
        await expect(avatarComponent).toHaveClass(/c-avatar--neutral/);
    });

    test('should fall back to the default variant when an invalid variant is provided', async ({ page }) => {
        // Arrange
        const avatarPage = new BasePage(page, 'avatar--default');
        await avatarPage.load({ variant: 'invalid' });

        // Act
        const avatarComponent = page.getByTestId('pie-avatar-div');

        // Assert
        await expect(avatarComponent).toHaveClass(/c-avatar--neutral/);
    });
});

test.describe('PieAvatar - isSubtle', () => {
    test('should apply the subtle class when isSubtle is true', async ({ page }) => {
        // Arrange
        const avatarPage = new BasePage(page, 'avatar--default');
        await avatarPage.load({ isSubtle: true });

        // Act
        const avatarComponent = page.getByTestId('pie-avatar-div');

        // Assert
        await expect(avatarComponent).toHaveClass(/c-avatar--subtle/);
    });

    test('should not apply the subtle class by default', async ({ page }) => {
        // Arrange
        const avatarPage = new BasePage(page, 'avatar--default');
        await avatarPage.load();

        // Act
        const avatarComponent = page.getByTestId('pie-avatar-div');

        // Assert
        await expect(avatarComponent).not.toHaveClass(/c-avatar--subtle/);
    });
});

test.describe('PieAvatar - hasOutline', () => {
    test('should render the outline on the image when hasOutline is true', async ({ page }) => {
        // Arrange
        const avatarPage = new BasePage(page, 'avatar--with-anchor-as-image-and-outline');
        await avatarPage.load();

        // Act
        const avatarImage = page.getByTestId('pie-avatar-image');

        // Assert
        await expect(avatarImage).toBeVisible();
        await expect(avatarImage).toHaveClass(/c-avatar--outline/);
    });

    test('should not render the outline when hasOutline is false', async ({ page }) => {
        // Arrange
        const avatarPage = new BasePage(page, 'avatar--with-static-image');
        await avatarPage.load();

        // Act
        const avatarImage = page.getByTestId('pie-avatar-image');

        // Assert
        await expect(avatarImage).toBeVisible();
        await expect(avatarImage).not.toHaveClass(/c-avatar--outline/);
    });
});

test.describe('PieAvatar - disabled', () => {
    test('should apply the is-disabled class when disabled is true', async ({ page }) => {
        // Arrange
        const avatarPage = new BasePage(page, 'avatar--with-label-and-disabled');
        await avatarPage.load();

        // Act
        const avatarComponent = page.getByTestId('pie-avatar-div');

        // Assert
        await expect(avatarComponent).toHaveClass(/is-disabled/);
    });

    test('should forward the native disabled attribute to the internal button when tag is button', async ({ page }) => {
        // Arrange
        const avatarPage = new BasePage(page, 'avatar--with-button-as-image-and-disabled');
        await avatarPage.load();

        // Assert
        await expect(page.getByTestId('pie-avatar-button')).toBeDisabled();
    });

    test('should render a disabled link without navigation attributes when disabled and tag is a', async ({ page }) => {
        // Arrange
        const avatarPage = new BasePage(page, 'avatar--with-anchor-as-image-and-disabled');
        await avatarPage.load();

        // Act
        const avatarAnchor = page.getByTestId('pie-avatar-anchor');
        await avatarAnchor.evaluate((anchor: HTMLElement) => anchor.focus());

        // Assert
        await expect(avatarAnchor).toHaveAttribute('role', 'link');
        await expect(avatarAnchor).toHaveAttribute('aria-disabled', 'true');
        await expect(avatarAnchor).toHaveAttribute('aria-label', 'Test label');
        await expect(avatarAnchor).not.toHaveAttribute('href');
        await expect(avatarAnchor).not.toHaveAttribute('target');
        await expect(avatarAnchor).not.toHaveAttribute('rel');
        await expect(page.getByRole('link', { name: 'Test label' })).toBeDisabled();
        await expect(avatarAnchor).not.toBeFocused();
    });

    test('should skip the disabled link when tabbing', async ({ page }) => {
        // Arrange
        const avatarPage = new BasePage(page, 'avatar--with-anchor-as-image-and-disabled');
        await avatarPage.load();
        await page.locator('pie-avatar').evaluate((avatar) => {
            const before = document.createElement('button');
            const after = document.createElement('button');
            before.setAttribute('data-test-id', 'before-avatar');
            after.setAttribute('data-test-id', 'after-avatar');
            avatar.before(before);
            avatar.after(after);
        });
        await page.getByTestId('before-avatar').focus();

        // Act
        await page.keyboard.press('Tab');

        // Assert
        await expect(page.getByTestId('after-avatar')).toBeFocused();
    });

    test('should restore link attributes when re-enabled', async ({ page }) => {
        // Arrange
        const avatarPage = new BasePage(page, 'avatar--with-anchor-as-image-and-disabled');
        await avatarPage.load();
        const avatarAnchor = page.getByTestId('pie-avatar-anchor');

        // Act
        await page.locator('pie-avatar').evaluate((avatar) => avatar.removeAttribute('disabled'));

        // Assert
        await expect(avatarAnchor).toHaveAttribute('href', 'https://pie.design');
        await expect(avatarAnchor).toHaveAttribute('target', '_blank');
        await expect(avatarAnchor).toHaveAttribute('rel', 'noopener');
        await expect(avatarAnchor).not.toHaveAttribute('role');
        await expect(avatarAnchor).not.toHaveAttribute('aria-disabled');
    });

    test('should remove link navigation when an already-focused avatar becomes disabled', async ({ page }) => {
        // Arrange
        const avatarPage = new BasePage(page, 'avatar--with-anchor-as-image');
        await avatarPage.load();
        const avatar = page.locator('pie-avatar');
        const avatarAnchor = page.getByTestId('pie-avatar-anchor');
        await avatarAnchor.focus();
        await expect(avatarAnchor).toBeFocused();
        const url = page.url();

        // Act
        await avatar.evaluate(async (element) => {
            element.setAttribute('disabled', '');
            await (element as HTMLElement & { updateComplete: Promise<boolean> }).updateComplete;
        });
        await page.keyboard.press('Enter');

        // Assert
        await expect(avatarAnchor).not.toHaveAttribute('href');
        await expect(avatarAnchor).toHaveAttribute('aria-disabled', 'true');
        expect(page.url()).toBe(url);
    });

    test('should disable pointer events on the anchor when disabled and tag is a', async ({ page }) => {
        // Arrange
        const avatarPage = new BasePage(page, 'avatar--with-anchor-as-image-and-disabled');
        await avatarPage.load();

        // Assert
        await expect(page.getByTestId('pie-avatar-anchor')).toHaveCSS('pointer-events', 'none');
    });

    test('should not fire a click on the host when a disabled button avatar is clicked', async ({ page }) => {
        // Arrange
        const avatarPage = new BasePage(page, 'avatar--with-button-as-image-and-disabled');
        await avatarPage.load();
        await page.locator('pie-avatar').waitFor({ state: 'visible' });
        await page.evaluate(() => {
            window.__avatarClicks = 0;
            document.querySelector('pie-avatar')?.addEventListener('click', () => {
                window.__avatarClicks = (window.__avatarClicks ?? 0) + 1;
            });
        });

        // Act
        await page.locator('pie-avatar').click();

        // Assert
        expect(await page.evaluate(() => window.__avatarClicks)).toBe(0);
    });

    test('should not let the click bubble beyond the host when a disabled anchor avatar is clicked', async ({ page }) => {
        // Arrange
        const avatarPage = new BasePage(page, 'avatar--with-anchor-as-image-and-disabled');
        await avatarPage.load();
        await page.locator('pie-avatar').waitFor({ state: 'visible' });
        await page.evaluate(() => {
            window.__avatarClicks = 0;
            document.addEventListener('click', () => {
                window.__avatarClicks = (window.__avatarClicks ?? 0) + 1;
            });
        });

        // Act
        await page.locator('pie-avatar').click();

        // Assert
        expect(await page.evaluate(() => window.__avatarClicks)).toBe(0);
    });

    test('should cancel disabled anchor clicks and stop them bubbling beyond the host', async ({ page }) => {
        // Arrange
        const avatarPage = new BasePage(page, 'avatar--with-anchor-as-image-and-disabled');
        await avatarPage.load();
        await page.evaluate(() => {
            window.__avatarClicks = 0;
            document.addEventListener('click', () => {
                window.__avatarClicks = (window.__avatarClicks ?? 0) + 1;
            });
        });

        // Act
        const cancelled = await page.getByTestId('pie-avatar-anchor').evaluate((anchor) => {
            const event = new MouseEvent('click', { bubbles: true, composed: true, cancelable: true });
            anchor.dispatchEvent(event);
            return event.defaultPrevented;
        });

        // Assert
        expect(cancelled).toBe(true);
        expect(await page.evaluate(() => window.__avatarClicks)).toBe(0);
    });
});
