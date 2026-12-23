import {
    html, type PropertyValues, type TemplateResult, unsafeCSS,
} from 'lit';
import { PieElement } from '@justeattakeaway/pie-webc-core/src/internals/PieElement';
import {
    DelegatesFocusMixin, RtlMixin, parentDisabledContext, safeCustomElement, validPropertyValues,
} from '@justeattakeaway/pie-webc-core';
import '@justeattakeaway/pie-icons-webc/dist/IconUser.js';

import { consume } from '@lit/context';
import { property, query, state } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { classMap } from 'lit/directives/class-map.js';
import styles from './avatar.scss?inline';
import {
    type AvatarProps, defaultProps, tags, sizes, type Initials,
    variants,
} from './defs';

// Valid values available to consumers
export * from './defs';

const componentSelector = 'pie-avatar';

/**
 * @tagname pie-avatar
 */

@safeCustomElement('pie-avatar')
export class PieAvatar extends RtlMixin(DelegatesFocusMixin(PieElement)) implements AvatarProps {
    @property({ type: Object })
    public aria: AvatarProps['aria'];

    @property({ type: String })
    @validPropertyValues(componentSelector, tags, defaultProps.tag)
    public tag = defaultProps.tag;

    @property({ type: String })
    @validPropertyValues(componentSelector, sizes, defaultProps.size)
    public size = defaultProps.size;

    @property({ type: String })
    public label: AvatarProps['label'];

    @property({ type: String })
    public src: AvatarProps['src'];

    @property({ type: Boolean })
    public isIcon: AvatarProps['isIcon'] = defaultProps.isIcon;

    @property({ type: Boolean })
    public hasOutline: AvatarProps['hasOutline'] = defaultProps.hasOutline;

    @property({ type: String, reflect: true })
    public href: AvatarProps['href'];

    @property({ type: String, reflect: true })
    public target: AvatarProps['target'];

    @property({ type: String, reflect: true })
    public rel: AvatarProps['rel'];

    @property({ type: Boolean })
    public isSubtle: AvatarProps['isSubtle'] = defaultProps.isSubtle;

    @property({ type: Boolean })
    public isUnauthenticated: AvatarProps['isUnauthenticated'] = defaultProps.isUnauthenticated;

    @property({ type: Boolean })
    public disabled: AvatarProps['disabled'] = defaultProps.disabled;

    @property({ type: String })
    @validPropertyValues(componentSelector, variants, defaultProps.variant)
    public variant = defaultProps.variant;

    @consume({ context: parentDisabledContext, subscribe: true })
    @state()
    private _parentDisabled = false;

    @query('img')
    private img!: HTMLImageElement;

    @state()
    private _hasImageError = false;

    /**
     * Attempts to extract initials from the label string.
     * If the label is not provided or is invalid, it returns null.
     *
     * @private
     */
    private getInitials (name: string): Initials | null {
        try {
            if (!name || typeof name !== 'string' || name.trim().length === 0) {
                return null;
            }
            const nameSplit: string[] = name.trim().split(/\s+/)
                .map((word) => [...(word.match(/[\p{L}\p{N}]/u)?.[0].toUpperCase() ?? '')][0])
                .filter(Boolean);
            const initials: string[] = nameSplit.length > 1
                ? [nameSplit[0], nameSplit[nameSplit.length - 1]]
                : nameSplit;

            if (initials.length === 0) {
                return null;
            }

            return {
                visual: initials,
                screenreader: initials.join(', '), // joins the two words by comma so initials are correctly pronounced by screenreaders
            };
        } catch (error) {
            return null;
        }
    }

    /**
     * Renders the initials visually (one box per initial so joining scripts don't connect)
     * and for screen readers. `dir="auto"` orders initials by the name's script.
     *
     * @private
     */
    private renderInitials (initials: Initials): TemplateResult {
        const visualInitials = initials.visual.map((initial) => html`<span class="c-avatar-initial" data-test-id="pie-avatar-initial">${initial}</span>`);

        return html`
            <span aria-hidden="true" dir="auto" data-test-id="pie-avatar-initials-visual">${visualInitials}</span>
            <span class="c-avatar-visuallyHidden" data-test-id="pie-avatar-initials-screenreader">${initials.screenreader}</span>
        `;
    }

    /**
     * Renders the user icon.
     *
     * @private
     */
    private renderIcon (): TemplateResult {
        return html`<icon-user aria-hidden="true" data-test-id="pie-avatar-icon"></icon-user>`;
    }

    /**
     * Handles the image error event by flagging the image as failed,
     * so the user icon is rendered instead.
     *
     * @private
     */
    private _handleImageError (): void {
        this._hasImageError = true;
    }

    /**
     * Checks if image load failed and triggers error handling if needed.
     * In case `<img>` is SSR-ed, loading can fail before the error listener is attached.
     *
     * @private
     */
    private _checkImageError (): void {
        if (this.img) {
            const { complete, naturalHeight } = this.img;
            const hasError = complete && naturalHeight === 0;
            if (hasError) this._handleImageError();
        }
    }

    /**
     * Resets the image error state whenever `src` changes, so a new image is
     * attempted and can fall back to the icon if it also fails.
     */
    protected willUpdate (changedProperties?: PropertyValues<this>): void {
        super.willUpdate();

        if (changedProperties?.has('src')) {
            this._hasImageError = false;
        }
    }

    protected firstUpdated (): void {
        this._checkImageError();
    }

    private get _isDisabled (): boolean {
        return this.disabled || this._parentDisabled;
    }

    /**
     * Prevents the default action and stops disabled avatar clicks bubbling beyond the host.
     *
     * @private
     */
    private _handleClick = (event: MouseEvent): void => {
        if (this._isDisabled) {
            event.preventDefault();
            event.stopPropagation();
        }
    };

    connectedCallback (): void {
        super.connectedCallback();
        this.addEventListener('click', this._handleClick);
    }

    disconnectedCallback (): void {
        this.removeEventListener('click', this._handleClick);
        super.disconnectedCallback();
    }

    /**
     * Renders an image.
     * We assign an empty string to the alt attribute for a11y clarity as it explicitly declares the image as decorative
     *
     * @private
    */
    private renderImage (imgSrc: string): TemplateResult {
        const imageClasses = {
            'c-avatar--image': true,
            'c-avatar--outline': this.hasOutline === true,
        };
        return html`<img class="${classMap(imageClasses)}" src="${imgSrc}" data-test-id="pie-avatar-image" alt="" @error=${this._handleImageError}/>`;
    }

    /**
     * Renders the inner content of the avatar such as initials, an icon or an image.
     * It is a getter because the value is computed based on properties
     *
     * @private
     */
    private get avatarContent (): TemplateResult {
        if (this.isIcon || this.isUnauthenticated) {
            return this.renderIcon();
        }

        if (this.src) {
            if (this._hasImageError) {
                return this.renderIcon();
            }
            return this.renderImage(this.src);
        }

        if (this.label) {
            const initials = this.getInitials(this.label);
            if (initials) {
                return this.renderInitials(initials);
            }
        }

        return this.renderIcon();
    }

    /**
     * Renders the avatar wrapper element based on the `tag` property.
     * Can be a `button`, `a` or a `div`.
     *
     * @private
     */
    private renderAvatarWrapper (content: TemplateResult): TemplateResult {
        const {
            tag, aria, href, target, rel,
        } = this;
        const classes = {
            'c-avatar': true,
            [`c-avatar--${this.size}`]: true,
            [`c-avatar--${this.variant}`]: !this.isUnauthenticated,
            'c-avatar--subtle': !this.isUnauthenticated && this.isSubtle === true,
            'c-avatar--unauthenticated': this.isUnauthenticated === true,
            'is-disabled': this._isDisabled,
            'c-avatar--button': tag === 'button',
            'c-avatar--anchor': tag === 'a',
        };

        if (tag === 'button') {
            return html`<button data-test-id="pie-avatar-button" class="${classMap(classes)}" aria-label="${ifDefined(aria?.label)}" ?disabled=${this._isDisabled}>${content}</button>`;
        }

        if (tag === 'a') {
            return html`<a
                data-test-id="pie-avatar-anchor"
                class="${classMap(classes)}"
                href=${ifDefined(this._isDisabled ? undefined : href)}
                target=${ifDefined(this._isDisabled ? undefined : target)}
                rel=${ifDefined(this._isDisabled ? undefined : rel)}
                role=${ifDefined(this._isDisabled ? 'link' : undefined)}
                aria-disabled=${ifDefined(this._isDisabled ? 'true' : undefined)}
                aria-label="${ifDefined(aria?.label)}">${content}</a>`;
        }

        return html`<div class="${classMap(classes)}" data-test-id="pie-avatar-div" ?aria-hidden="${this.src}">${content}</div>`;
    }

    render () {
        return this.renderAvatarWrapper(this.avatarContent);
    }

    // Renders a `CSSResult` generated from SCSS by Vite
    static styles = unsafeCSS(styles);
}

declare global {
    interface HTMLElementTagNameMap {
        [componentSelector]: PieAvatar;
    }
}
