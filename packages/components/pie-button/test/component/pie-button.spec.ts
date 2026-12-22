import { test, expect, type Page } from '@playwright/test';
import { ButtonDefaultPage } from '../helpers/page-object/pie-button-default.page.ts';
import { ButtonAnchorPage } from '../helpers/page-object/pie-button-anchor.page.ts';
import { ButtonAnchorWithDownloadPage } from '../helpers/page-object/pie-button-anchor-download.page.ts';
import { ButtonAnchorWithDownloadFilenamePage } from '../helpers/page-object/pie-button-anchor-download-filename.page.ts';
import { FormIntegrationPage, type FormInput } from '../helpers/page-object/pie-button-form-integration.page.ts';
import { FormAttributesPage } from '../helpers/page-object/pie-button-form-attributes.page.ts';
import { FormSubmissionPage } from '../helpers/page-object/pie-button-form-submission.page.ts';
import type { ButtonProps } from '../../src/index.ts';

const formInputData: FormInput = {
    userName: 'John Doe',
    userEmail: 'john.doe@example.com',
    userPassword: 'password',
    userPaymentCardType: 'mastercard',
    userPaymentCardNumber: '4921111111111111',
    userPaymentCardExpiration: '12/24',
};

const disablePieButtonFocusDelegation = (page: Page) => page.addInitScript(() => {
    const { attachShadow: nativeAttachShadow } = Element.prototype;

    Element.prototype.attachShadow = function attachShadowWithoutPieButtonDelegation (options: ShadowRootInit): ShadowRoot {
        return nativeAttachShadow.call(this, this.localName === 'pie-button'
            ? { ...options, delegatesFocus: false }
            : options);
    };
});

test.describe('programmatic focus', () => {
    test('should focus the real internal button when focus delegation is unavailable', async ({ page }) => {
        await disablePieButtonFocusDelegation(page);
        const buttonPage = new ButtonDefaultPage(page);
        await buttonPage.load();

        const host = buttonPage.buttonComponent.componentLocator;
        await expect.poll(() => host.evaluate((element) => element.shadowRoot?.delegatesFocus)).toBe(false);
        await host.evaluate((element) => (element as HTMLElement).focus());

        await expect(host.locator('button')).toBeFocused();
    });

    test('should forward focus options to the real internal button', async ({ page }) => {
        await disablePieButtonFocusDelegation(page);
        const buttonPage = new ButtonDefaultPage(page);
        await buttonPage.load();
        const host = buttonPage.buttonComponent.componentLocator;
        await expect.poll(() => host.evaluate((element) => element.shadowRoot?.delegatesFocus)).toBe(false);

        const forwardedOptions = await host.evaluate((element) => {
            const hostElement = element as HTMLElement;
            const button = hostElement.shadowRoot?.querySelector<HTMLButtonElement>('button');
            if (!button) throw new Error('Expected the internal button');
            let preventScroll: boolean | undefined;
            const nativeFocus = button.focus.bind(button);
            Object.defineProperty(button, 'focus', {
                configurable: true,
                value: (options?: FocusOptions) => {
                    preventScroll = options?.preventScroll;
                    nativeFocus(options);
                },
            });
            hostElement.focus({ preventScroll: true });
            return preventScroll;
        });

        expect(forwardedOptions).toBe(true);
        await expect(host.locator('button')).toBeFocused();
    });

    test('should focus the real internal link when focus delegation is unavailable', async ({ page }) => {
        await disablePieButtonFocusDelegation(page);
        const buttonPage = new ButtonAnchorPage(page);
        await buttonPage.load();

        const host = buttonPage.buttonComponent.componentLocator;
        await expect.poll(() => host.evaluate((element) => element.shadowRoot?.delegatesFocus)).toBe(false);
        await host.evaluate((element) => (element as HTMLElement).focus({ preventScroll: true }));

        await expect(host.locator('a')).toBeFocused();
    });

    test('should focus the current internal control after changing the rendered tag', async ({ page }) => {
        await disablePieButtonFocusDelegation(page);
        const buttonPage = new ButtonDefaultPage(page);
        await buttonPage.load();

        const host = buttonPage.buttonComponent.componentLocator;
        await expect.poll(() => host.evaluate((element) => element.shadowRoot?.delegatesFocus)).toBe(false);

        await host.evaluate(async (element) => {
            const pieButton = element as HTMLElement & { tag: 'button' | 'a'; href: string; updateComplete: Promise<unknown> };
            pieButton.tag = 'a';
            pieButton.href = '/focus-target';
            await pieButton.updateComplete;
            pieButton.focus();
        });

        await expect(host.locator('a')).toBeFocused();
    });

    test('should keep focus on the previously focused element if focus is called before rendering', async ({ page }) => {
        await disablePieButtonFocusDelegation(page);
        const buttonPage = new ButtonDefaultPage(page);
        await buttonPage.load();

        const activeElementId = await page.evaluate(async () => {
            const focusTarget = document.createElement('input');
            focusTarget.id = 'focus-sentinel';
            document.body.append(focusTarget);
            focusTarget.focus();

            const pieButton = document.createElement('pie-button') as HTMLElement;
            pieButton.focus({ preventScroll: true });
            document.body.append(pieButton);
            await (pieButton as HTMLElement & { updateComplete: Promise<unknown> }).updateComplete;

            return (document.activeElement as HTMLElement | null)?.id;
        });

        expect(activeElementId).toBe('focus-sentinel');
    });

    test('should preserve disabled button focus behaviour when focus delegation is unavailable', async ({ page }) => {
        await disablePieButtonFocusDelegation(page);
        const buttonPage = new ButtonDefaultPage(page);
        await buttonPage.load({ disabled: true });

        const host = buttonPage.buttonComponent.componentLocator;
        await expect.poll(() => host.evaluate((element) => element.shadowRoot?.delegatesFocus)).toBe(false);
        await page.evaluate(() => {
            const sentinel = document.createElement('input');
            sentinel.id = 'disabled-focus-sentinel';
            document.body.append(sentinel);
            sentinel.focus();
            (document.querySelector('pie-button') as HTMLElement).focus();
        });

        await expect(host.locator('button')).not.toBeFocused();
        await expect(page.locator('#disabled-focus-sentinel')).toBeFocused();
    });

    test('should not throw when focus is called before the first render', async ({ page }) => {
        await page.evaluate(() => {
            const element = document.createElement('pie-button') as HTMLElement;
            element.focus({ preventScroll: true });
        });
        await expect(page.locator('body')).toBeVisible();
    });
});

test('should update the controlled element relationship when the rendered tag changes', async ({ page }) => {
    const buttonPage = new ButtonDefaultPage(page);
    await buttonPage.load();
    const host = buttonPage.buttonComponent.componentLocator;
    await host.evaluate(async (element) => {
        const button = element as HTMLElement & { aria: unknown; tag: string; href: string; updateComplete: Promise<unknown> };
        const target = document.createElement('div');
        target.id = 'controlled-target';
        document.body.append(target);
        button.aria = { controlsElement: target, expanded: true };
        await button.updateComplete;
    });
    await expect.poll(() => host.locator('button').evaluate((element) => element.ariaControlsElements?.[0]?.id)).toBe('controlled-target');

    await host.evaluate(async (element) => {
        const button = element as HTMLElement & { tag: string; href: string; updateComplete: Promise<unknown> };
        button.tag = 'a';
        button.href = '/';
        await button.updateComplete;
    });
    await expect.poll(() => host.locator('a').evaluate((element) => element.ariaControlsElements?.[0]?.id)).toBe('controlled-target');

    await host.evaluate(async (element) => {
        const button = element as HTMLElement & { aria: unknown; updateComplete: Promise<unknown> };
        button.aria = { controls: 'replacement-id' };
        await button.updateComplete;
    });
    await expect(host.locator('a')).toHaveAttribute('aria-controls', 'replacement-id');

    await host.evaluate(async (element) => {
        const button = element as HTMLElement & { tag: string; updateComplete: Promise<unknown> };
        button.tag = 'button';
        await button.updateComplete;
    });
    await expect(host.locator('button')).toHaveAttribute('aria-controls', 'replacement-id');

    await host.evaluate(async (element) => {
        const button = element as HTMLElement & { aria: unknown; updateComplete: Promise<unknown> };
        button.aria = {};
        await button.updateComplete;
    });
    await expect(host.locator('button')).not.toHaveAttribute('aria-controls');
});

test('should omit an element relationship when ARIA element reflection is unavailable', async ({ page }) => {
    await page.addInitScript(() => { delete (Element.prototype as Partial<Element>).ariaControlsElements; });
    const buttonPage = new ButtonDefaultPage(page);
    await buttonPage.load();
    const host = buttonPage.buttonComponent.componentLocator;
    await host.evaluate(async (element) => {
        const button = element as HTMLElement & { aria: unknown; updateComplete: Promise<unknown> };
        button.aria = { controls: 'fallback-id' };
        await button.updateComplete;
    });
    await expect(host.locator('button')).toHaveAttribute('aria-controls', 'fallback-id');
    await host.evaluate(async (element) => {
        const button = element as HTMLElement & { aria: unknown; updateComplete: Promise<unknown> };
        button.aria = { controls: 'fallback-id', controlsElement: document.body };
        await button.updateComplete;
    });
    await expect(host.locator('button')).not.toHaveAttribute('aria-controls');
});

test('should correctly work with native click events', async ({ page }) => {
    // Arrange
    const buttonDefaultPage = new ButtonDefaultPage(page);
    await buttonDefaultPage.load();

    // Set up a listener for console messages
    const consoleMessages: string[] = [];
    page.on('console', (message) => {
        if (message.type() === 'info') {
            consoleMessages.push(message.text());
        }
    });

    // Act
    await buttonDefaultPage.clickButtonWithText('Label');

    // Assert
    expect(consoleMessages).toContain('Button clicked!');
});

test.describe('Form Actions', () => {
    test.describe('Submit', () => {
        test('should correctly submit an HTML form when type is `submit`', async ({ page }) => {
            // Arrange
            const formIntegrationPage = new FormIntegrationPage(page);
            await formIntegrationPage.load();

            // Act
            await formIntegrationPage.fillForm(formInputData);
            await formIntegrationPage.clickButtonWithText('Submit');

            // Assert
            await expect(formIntegrationPage.formSubmittedFlag).toHaveCount(1);
            await expect(formIntegrationPage.formSubmittedFlag).toBeHidden();
        });

        test('should trigger native HTML form validation for required fields and submit after correcting when type is `submit`', async ({ page }) => {
            // Arrange
            const formIntegrationPage = new FormIntegrationPage(page);
            await formIntegrationPage.load();

            // Act
            await formIntegrationPage.clickButtonWithText('Submit');

            // Assert
            await expect.soft(formIntegrationPage.formSubmittedFlag).toHaveCount(0);

            await formIntegrationPage.fillForm(formInputData);
            await formIntegrationPage.clickButtonWithText('Submit');

            // Assert
            await expect(formIntegrationPage.formSubmittedFlag).toHaveCount(1);
        });

        test('should not submit the form when button is disabled and type is `submit`', async ({ page }) => {
            // Arrange
            const formIntegrationPage = new FormIntegrationPage(page);
            await formIntegrationPage.load({ disabled: true });

            // Act
            await formIntegrationPage.clickButtonWithText('Submit');

            // Assert
            await expect(formIntegrationPage.formSubmittedFlag).toHaveCount(0);
        });

        test('should not submit the form when button has isLoading set and type is `submit`', async ({ page }) => {
            // Arrange
            const formIntegrationPage = new FormIntegrationPage(page);
            await formIntegrationPage.load({ isLoading: true });

            // Act
            await formIntegrationPage.clickButtonWithText('Submit');

            // Assert
            await expect(formIntegrationPage.formSubmittedFlag).toHaveCount(0);
        });

        test('should include pie-button\'s name and value in the form submission data when it triggers submission', async ({ page }) => {
            // Arrange
            const formSubmissionPage = new FormSubmissionPage(page);
            await formSubmissionPage.load();

            // Act
            const requestPromise = page.waitForRequest(/submit-endpoint/);
            await page.fill('input[name="username"]', 'testUser');

            await formSubmissionPage.clickButtonWithText('Submit');

            const request = await requestPromise;
            const formData = request.postData();

            // Assert
            expect(formData).toContain('submitButton=submitValue');
        });

        test('should respect all form-related attributes on the pie-button', async ({ page }) => {
            // Arrange
            const formAttributesPage = new FormAttributesPage(page);
            await formAttributesPage.load();

            // Act
            const requestPromise = page.waitForRequest(/custom-endpoint/);
            await page.fill('input[name="username"]', 'testUser');
            await formAttributesPage.clickButtonWithText('Submit');

            const request = await requestPromise;

            const postData = request.postData();
            const method = request.method();
            const headers = request.headers();

            // Assert
            expect(postData).not.toBeNull();
            const submitButtonDisposition = 'Content-Disposition: form-data; name="submitButton"';
            const submitButtonValuePosition = (postData as string).indexOf(submitButtonDisposition) + submitButtonDisposition.length;
            expect((postData as string).includes(submitButtonDisposition)).toBeTruthy();
            expect((postData as string).substring(submitButtonValuePosition)).toContain('submitValue');
            expect(headers['content-type']).toMatch(/^multipart\/form-data;/);
            expect(method).toBe('POST');
        });

        const submitTestCases = [
            { titlePrefix: 'should submit', showSubmitButton: true, expectedFormSubmittedFlagCount: 1 },
            { titlePrefix: 'should not submit', showSubmitButton: false, expectedFormSubmittedFlagCount: 0 },
        ];

        submitTestCases.forEach((testCase) => {
            test(` ${testCase.titlePrefix} the form when pressing Enter with pie-button type 'submit': ${testCase.showSubmitButton}`, async ({ page }) => {
                // Arrange
                const formIntegrationPage = new FormIntegrationPage(page);
                await formIntegrationPage.load({ showSubmitButton: testCase.showSubmitButton });

                // Act
                await formIntegrationPage.fillForm(formInputData);
                await formIntegrationPage.userPasswordInput.focus();
                await formIntegrationPage.userPasswordInput.press('Enter');

                // Assert
                await expect(formIntegrationPage.formSubmittedFlag).toHaveCount(testCase.expectedFormSubmittedFlagCount);
            });
        });

        test('should NOT submit the form when pressing Enter on a pie-button that is not type of submit', async ({ page }) => {
            // Arrange
            const formIntegrationPage = new FormIntegrationPage(page);
            await formIntegrationPage.load();

            // Fill out the form
            await formIntegrationPage.fillForm(formInputData);

            // Act
            await page.keyboard.press('Tab');
            await page.keyboard.press('Enter');

            // Assert
            await expect(formIntegrationPage.formSubmittedFlag).toHaveCount(0);
        });

        test('should NOT submit the form when pressing Enter on a native non-submit button', async ({ page }) => {
            // Arrange
            const formIntegrationPage = new FormIntegrationPage(page);
            await formIntegrationPage.load({ showNativeResetButton: true });

            await formIntegrationPage.fillForm(formInputData);

            // Act
            await formIntegrationPage.resetNativeButton.focus();
            await formIntegrationPage.resetNativeButton.press('Enter');

            // Assert
            await expect(formIntegrationPage.formSubmittedFlag).toHaveCount(0);
        });
    });

    test.describe('Reset', () => {
        test('should reset the form by clicking the reset button when type is `reset`', async ({ page }) => {
            // Arrange
            const formIntegrationPage = new FormIntegrationPage(page);
            await formIntegrationPage.load();

            await formIntegrationPage.fillForm(formInputData);

            // Act
            await formIntegrationPage.clickButtonWithText('Reset');

            // Assert
            const formFieldValues = await formIntegrationPage.getFormFieldValues();

            const expectedFormFieldValues: FormInput = {
                userName: '',
                userEmail: '',
                userPassword: '',
                userPaymentCardType: 'visa',
                userPaymentCardNumber: '',
                userPaymentCardExpiration: '',
            };

            expect(formFieldValues).toEqual(expectedFormFieldValues);
        });

        test('should not reset the form when button is disabled and type is `reset`', async ({ page }) => {
            // Arrange
            const formIntegrationPage = new FormIntegrationPage(page);
            await formIntegrationPage.load({ disabled: true });

            await formIntegrationPage.fillForm(formInputData);

            // Act
            await formIntegrationPage.clickButtonWithText('Reset');

            // Assert
            const formFieldValues = await formIntegrationPage.getFormFieldValues();
            expect(formFieldValues).toEqual(formInputData);
        });

        test('should not reset the form when button has `isLoading` set and type is `reset`', async ({ page }) => {
            // Arrange
            const formIntegrationPage = new FormIntegrationPage(page);
            await formIntegrationPage.load({ isLoading: true });

            await formIntegrationPage.fillForm(formInputData);

            // Act
            await formIntegrationPage.clickButtonWithText('Reset');

            // Assert
            const formFieldValues = await formIntegrationPage.getFormFieldValues();
            expect(formFieldValues).toEqual(formInputData);
        });
    });

    test.describe('Association', () => {
        test('should correctly associate with its containing form and not with other forms', async ({ page }) => {
            // Arrange
            const formIntegrationPage = new FormIntegrationPage(page);
            await formIntegrationPage.load({ renderIncorrectForm: true });

            // Wait for the submit button to be rendered before evaluating form association,
            // as page.evaluate does not auto-wait for custom element upgrade
            await formIntegrationPage.submitPieButton.waitFor({ state: 'visible' });

            // Act
            const associatedFormId = await formIntegrationPage.getAssociatedFormIdForButton('pie-button-submit');

            // Assert
            expect(associatedFormId).toBe('testForm');
        });
    });
});

test.describe('props', () => {
    test.describe('tag', () => {
        test.describe('when set to "button"', () => {
            test('should render a button element', async ({ page }) => {
                // Arrange
                const props: ButtonProps = {
                    tag: 'button',
                };

                const buttonDefaultPage = new ButtonDefaultPage(page);
                await buttonDefaultPage.load({ ...props });

                // Assert
                await expect(buttonDefaultPage.buttonComponent.componentLocator.locator('button')).toBeVisible();
            });

            test('should not render anchor-specific attributes', async ({ page }) => {
                // Arrange
                const props: ButtonProps = {
                    tag: 'button',
                    // Anchor-specific props
                    href: '/test',
                    rel: 'noopener noreferrer',
                    target: '_blank',
                };
                const buttonDefaultPage = new ButtonDefaultPage(page);
                await buttonDefaultPage.load({ ...props });

                const buttonShadowElement = buttonDefaultPage.buttonComponent.componentLocator.locator('button');

                // Assert
                await expect(buttonShadowElement).not.toHaveAttribute('rel', props.rel as string);
                await expect(buttonShadowElement).not.toHaveAttribute('target', props.target as string);
                await expect(buttonShadowElement).not.toHaveAttribute('href', props.href as string);
            });
        });

        test.describe('when set to "a"', () => {
            test('should render an anchor element', async ({ page }) => {
                // Arrange
                const buttonAnchorPage = new ButtonAnchorPage(page);
                await buttonAnchorPage.load();

                const anchor = buttonAnchorPage.buttonComponent.componentLocator.locator('a');

                // Assert
                await expect(anchor).toBeVisible();
            });

            test('should not render button-specific attributes', async ({ page }) => {
                // Arrange
                const props: ButtonProps = {
                    tag: 'a',
                    // Button-specific props
                    disabled: true,
                    isLoading: true,
                    type: 'submit',
                };

                const buttonAnchorPage = new ButtonAnchorPage(page);
                await buttonAnchorPage.load({ ...props });

                // Assert
                const anchor = buttonAnchorPage.buttonComponent.componentLocator.locator('a');
                const spinner = anchor.locator('pie-spinner');

                await expect.soft(anchor).not.toHaveClass(/is-loading/);
                await expect.soft(anchor).not.toHaveAttribute('disabled');
                await expect.soft(anchor).not.toHaveAttribute('type');
                await expect(spinner).not.toBeVisible();
            });

            test('should correctly download files when download is an empty string', async ({ page }) => {
                // Arrange
                const buttonAnchorPage = new ButtonAnchorWithDownloadPage(page);
                await buttonAnchorPage.load();

                // Act
                const anchor = buttonAnchorPage.buttonComponent.componentLocator;
                const downloadPromise = page.waitForEvent('download');
                await anchor.click();
                const download = await downloadPromise;

                // Assert
                expect(download.suggestedFilename()).toBe('logo--pie--dark.svg');
                expect(download.url()).toContain('/static/images/logo--pie--dark.svg');
            });

            test('should correctly download files with custom filename when download is a non-empty string', async ({ page }) => {
                // Arrange
                const buttonAnchorPage = new ButtonAnchorWithDownloadFilenamePage(page);
                await buttonAnchorPage.load();

                // Act
                const anchor = buttonAnchorPage.buttonComponent.componentLocator;
                const downloadPromise = page.waitForEvent('download');
                await anchor.click();
                const download = await downloadPromise;

                // Assert
                expect(download.suggestedFilename()).toBe('pie-logo.svg');
                expect(download.url()).toContain('/static/images/logo--pie--dark.svg');
            });
        });
    });

    test.describe('aria', () => {
        test.describe('label', () => {
            test('should apply aria-label to the underlying button element', async ({ page }) => {
                // Arrange
                const props: ButtonProps = {
                    aria: { label: 'Close dialog' },
                };

                const buttonDefaultPage = new ButtonDefaultPage(page);
                await buttonDefaultPage.load({ ...props });

                const button = buttonDefaultPage.buttonComponent.componentLocator.locator('button');

                // Assert
                await expect(button).toHaveAttribute('aria-label', 'Close dialog');
            });

            test('should apply aria-label to the underlying anchor element when tag is "a"', async ({ page }) => {
                // Arrange
                const props: ButtonProps = {
                    aria: { label: 'Visit homepage' },
                };

                const buttonAnchorPage = new ButtonAnchorPage(page);
                await buttonAnchorPage.load({ ...props });

                const anchor = buttonAnchorPage.buttonComponent.componentLocator.locator('a');

                // Assert
                await expect(anchor).toHaveAttribute('aria-label', 'Visit homepage');
            });

            test('should not set aria-label when aria prop is not provided', async ({ page }) => {
                // Arrange
                const buttonDefaultPage = new ButtonDefaultPage(page);
                await buttonDefaultPage.load();

                const button = buttonDefaultPage.buttonComponent.componentLocator.locator('button');

                // Assert
                await expect(button).not.toHaveAttribute('aria-label');
            });
        });

        test.describe('description', () => {
            test('should apply aria-description to the underlying button element', async ({ page }) => {
                // Arrange
                const props: ButtonProps = {
                    aria: { description: 'Opens the delivery times panel' },
                };

                const buttonDefaultPage = new ButtonDefaultPage(page);
                await buttonDefaultPage.load({ ...props });

                const button = buttonDefaultPage.buttonComponent.componentLocator.locator('button');

                // Assert
                await expect(button).toHaveAttribute('aria-description', 'Opens the delivery times panel');
            });

            test('should apply aria-description to the underlying anchor element when tag is "a"', async ({ page }) => {
                // Arrange
                const props: ButtonProps = {
                    aria: { description: 'Links to the delivery times page' },
                };

                const buttonAnchorPage = new ButtonAnchorPage(page);
                await buttonAnchorPage.load({ ...props });

                const anchor = buttonAnchorPage.buttonComponent.componentLocator.locator('a');

                // Assert
                await expect(anchor).toHaveAttribute('aria-description', 'Links to the delivery times page');
            });

            test('should not set aria-description when the description is not provided', async ({ page }) => {
                // Arrange
                const buttonDefaultPage = new ButtonDefaultPage(page);
                await buttonDefaultPage.load({ aria: { label: 'Close dialog' } });

                const button = buttonDefaultPage.buttonComponent.componentLocator.locator('button');

                // Assert
                await expect(button).not.toHaveAttribute('aria-description');
            });
        });

        test.describe('haspopup', () => {
            test('should apply aria-haspopup to the underlying button element', async ({ page }) => {
                // Arrange
                const props: ButtonProps = {
                    aria: { haspopup: 'dialog' },
                };

                const buttonDefaultPage = new ButtonDefaultPage(page);
                await buttonDefaultPage.load({ ...props });

                const button = buttonDefaultPage.buttonComponent.componentLocator.locator('button');

                // Assert
                await expect(button).toHaveAttribute('aria-haspopup', 'dialog');
            });

            test('should not set aria-haspopup when haspopup is not provided', async ({ page }) => {
                // Arrange
                const buttonDefaultPage = new ButtonDefaultPage(page);
                await buttonDefaultPage.load({ aria: { label: 'Close dialog' } });

                const button = buttonDefaultPage.buttonComponent.componentLocator.locator('button');

                // Assert
                await expect(button).not.toHaveAttribute('aria-haspopup');
            });
        });

        test.describe('expanded', () => {
            test('should apply aria-expanded to the underlying button element', async ({ page }) => {
                // Arrange
                const props: ButtonProps = {
                    aria: { expanded: true },
                };

                const buttonDefaultPage = new ButtonDefaultPage(page);
                await buttonDefaultPage.load({ ...props });

                const button = buttonDefaultPage.buttonComponent.componentLocator.locator('button');

                // Assert
                await expect(button).toHaveAttribute('aria-expanded', 'true');
            });

            test('should not set aria-expanded when expanded is not provided', async ({ page }) => {
                // Arrange
                const buttonDefaultPage = new ButtonDefaultPage(page);
                await buttonDefaultPage.load({ aria: { label: 'Close dialog' } });

                const button = buttonDefaultPage.buttonComponent.componentLocator.locator('button');

                // Assert
                await expect(button).not.toHaveAttribute('aria-expanded');
            });
        });

        test.describe('controls', () => {
            test('should apply aria-controls to the underlying button element', async ({ page }) => {
                const buttonDefaultPage = new ButtonDefaultPage(page);
                await buttonDefaultPage.load({ aria: { controls: 'popover-panel' } });

                await expect(buttonDefaultPage.buttonComponent.componentLocator.locator('button'))
                    .toHaveAttribute('aria-controls', 'popover-panel');
            });

            test('should apply aria-controls to the underlying anchor element', async ({ page }) => {
                const buttonAnchorPage = new ButtonAnchorPage(page);
                await buttonAnchorPage.load({ aria: { controls: 'popover-panel' } });

                await expect(buttonAnchorPage.buttonComponent.componentLocator.locator('a'))
                    .toHaveAttribute('aria-controls', 'popover-panel');
            });

            test('should not set aria-controls when it is not provided', async ({ page }) => {
                const buttonDefaultPage = new ButtonDefaultPage(page);
                await buttonDefaultPage.load();

                await expect(buttonDefaultPage.buttonComponent.componentLocator.locator('button'))
                    .not.toHaveAttribute('aria-controls');
            });
        });
    });

    test.describe('isLoading', () => {
        test('should render aria-busy as "true" on the underlying button element when isLoading is `true`', async ({ page }) => {
            // Arrange
            const props: ButtonProps = {
                isLoading: true,
            };

            const buttonDefaultPage = new ButtonDefaultPage(page);
            await buttonDefaultPage.load({ ...props });

            const button = buttonDefaultPage.buttonComponent.componentLocator.locator('button');

            // Assert
            await expect(button).toHaveAttribute('aria-busy', 'true');
        });

        test('should render aria-busy as "false" on the underlying button element when isLoading is `false`', async ({ page }) => {
            // Arrange
            const buttonDefaultPage = new ButtonDefaultPage(page);
            await buttonDefaultPage.load();

            const button = buttonDefaultPage.buttonComponent.componentLocator.locator('button');

            // Assert
            await expect(button).toHaveAttribute('aria-busy', 'false');
        });

        test('should not render aria-busy on the anchor element when tag is "a"', async ({ page }) => {
            // Arrange
            const props: ButtonProps = {
                tag: 'a',
                isLoading: true,
            };

            const buttonAnchorPage = new ButtonAnchorPage(page);
            await buttonAnchorPage.load({ ...props });

            const anchor = buttonAnchorPage.buttonComponent.componentLocator.locator('a');

            // Assert
            await expect(anchor).not.toHaveAttribute('aria-busy');
        });
    });
});
