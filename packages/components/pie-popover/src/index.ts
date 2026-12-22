import {
    html,
    isServer,
    unsafeCSS,
    type PropertyValues,
} from 'lit';
import { property } from 'lit/decorators.js';
import { PieElement } from '@justeattakeaway/pie-webc-core/src/internals/PieElement';
import {
    safeCustomElement,
    validPropertyValues,
} from '@justeattakeaway/pie-webc-core';
import styles from './popover.scss?inline';
import {
    type PopoverProps,
    type PieTrigger,
    type OriginalNativeAria,
    defaultProps,
    focusManagementModes,
    positions,
} from './defs';

// Valid values available to consumers
export * from './defs';

const componentSelector = 'pie-popover';
const ON_POPOVER_OPEN_EVENT = 'pie-popover-open';
const ON_POPOVER_CLOSE_EVENT = 'pie-popover-close';

const isShadowRoot = (root: Node): root is ShadowRoot => root instanceof ShadowRoot;

type TriggerRegistration = { owner: PiePopover; waiting: Set<PiePopover> };
const triggerRegistrations = new WeakMap<HTMLElement, TriggerRegistration>();

// The first popover or registered trigger in the composed path owns the interaction.
const interactionPopover = (path: EventTarget[]): PiePopover | undefined => {
    const target = path.find((item) => item instanceof PiePopover || (item instanceof HTMLElement && triggerRegistrations.has(item)));
    if (target instanceof PiePopover) return target;
    return target instanceof HTMLElement ? triggerRegistrations.get(target)?.owner : undefined;
};

/**
 * @tagname pie-popover
 * @event {Event} pie-popover-open - Requests that the consumer sets `isOpen` to `true` after trigger activation.
 * @event {Event} pie-popover-close - Requests that the consumer sets `isOpen` to `false` after trigger activation, an outside interaction or Escape.
 * @slot - Default slot for popover content.
 * @cssprop [--popover-background-color=var(--dt-color-container-default)] - Surface background.
 * @cssprop [--popover-padding-block=var(--dt-spacing-b)] - Surface block-axis padding.
 * @cssprop [--popover-padding-inline=var(--dt-spacing-b)] - Surface inline-axis padding.
 * @cssprop [--popover-border-radius=var(--dt-radius-rounded-c)] - Surface corner radius.
 * @cssprop [--popover-box-shadow=var(--dt-elevation-below-10)] - Surface elevation.
 * @cssprop [--popover-offset=var(--dt-spacing-b)] - Gap from the trigger.
 * @cssprop [--popover-inline-size=max-content] - Surface width.
 * @cssprop [--popover-min-inline-size=160px] - Minimum surface width.
 * @cssprop [--popover-max-inline-size=none] - Maximum surface width.
 * @cssprop [--popover-max-block-size=none] - Maximum surface height; overflowing content scrolls.
 */
@safeCustomElement('pie-popover')
export class PiePopover extends PieElement implements PopoverProps {
    @property({ type: String })
    public trigger: PopoverProps['trigger'];

    @property({ type: Boolean, reflect: true })
    public isOpen = defaultProps.isOpen;

    @property({ type: String })
    @validPropertyValues(componentSelector, focusManagementModes, defaultProps.focusManagement)
    public focusManagement = defaultProps.focusManagement;

    @property({ type: String })
    @validPropertyValues(componentSelector, positions, defaultProps.position)
    public position = defaultProps.position;

    private _triggerElement: HTMLElement | null = null;

    private _waitingTrigger: HTMLElement | null = null;

    private _triggerController: AbortController | undefined;

    private _interactionController: AbortController | undefined;

    private _resizeObserver: ResizeObserver | undefined;

    private _idObserver: MutationObserver | undefined;

    private _directionObserver: MutationObserver | undefined;

    private _pieTriggerOriginalAria: PieTrigger['aria'] | undefined;

    private _nativeTriggerOriginalAria: OriginalNativeAria | undefined;

    private _positionFrame = 0;

    connectedCallback (): void {
        super.connectedCallback();

        if (typeof MutationObserver !== 'undefined') {
            this._idObserver = new MutationObserver(() => this._syncTriggerAria());
            this._idObserver.observe(this, { attributes: true, attributeFilter: ['id'] });
        }

        // firstUpdated only runs once; restore listeners and trigger state after reconnection.
        if (this.hasUpdated) {
            this._initialise();
        }
    }

    protected firstUpdated (): void {
        this._initialise();
    }

    protected updated (changedProperties: PropertyValues<this>): void {
        if (changedProperties.has('trigger')) {
            this._setTrigger();

            if (this.isOpen) {
                this._stopInteractionListeners();
                this._startInteractionListeners();
                this._schedulePosition();
            }
        }

        if (changedProperties.has('isOpen')) {
            this._syncTriggerAria();

            if (this.isOpen) {
                this._startInteractionListeners();
                this._schedulePosition();
            } else {
                this._stopInteractionListeners();
            }
        }

        if (changedProperties.has('position') && this.isOpen) {
            this._schedulePosition();
        }
    }

    disconnectedCallback (): void {
        this._idObserver?.disconnect();
        this._idObserver = undefined;
        this._stopInteractionListeners();
        this._removeTriggerListener();
        this._restoreTriggerAria();
        this._releaseTrigger();
        this._triggerElement = null;
        super.disconnectedCallback();
    }

    private _initialise (): void {
        if (isServer || !this.isConnected) return;

        this._setTrigger();

        if (this.isOpen) {
            this._startInteractionListeners();
            this._schedulePosition();
        }
    }

    private _findTrigger (): HTMLElement | null {
        if (isServer || !this.trigger) return null;

        const root = this.getRootNode();

        if (!(root instanceof Document) && !isShadowRoot(root)) return null;

        const trigger = root.getElementById(this.trigger);
        return trigger instanceof HTMLElement && trigger !== this ? trigger : null;
    }

    private _setTrigger (): void {
        const trigger = this._findTrigger();

        if (trigger && trigger === this._triggerElement) {
            this._syncTriggerAria();
            return;
        }

        if (trigger && trigger === this._waitingTrigger) return;

        this._removeTriggerListener();
        this._restoreTriggerAria();
        this._releaseTrigger();
        this._triggerElement = null;

        if (!trigger) return;

        const registration = triggerRegistrations.get(trigger);
        if (registration && registration.owner !== this) {
            registration.waiting.add(this);
            this._waitingTrigger = trigger;
            console.warn(`<pie-popover> Trigger "${this.trigger}" is already associated with another popover.`);
            return;
        }

        triggerRegistrations.set(trigger, { owner: this, waiting: new Set() });
        this._triggerElement = trigger;

        const controller = new AbortController();
        trigger.addEventListener('click', this._handleTriggerClick, { signal: controller.signal });
        this._triggerController = controller;
        this._syncTriggerAria();
    }

    private _releaseTrigger (): void {
        if (this._waitingTrigger) {
            triggerRegistrations.get(this._waitingTrigger)?.waiting.delete(this);
            this._waitingTrigger = null;
        }
        const trigger = this._triggerElement;
        if (!trigger) return;
        const registration = triggerRegistrations.get(trigger);
        if (!registration || registration.owner !== this) return;
        triggerRegistrations.delete(trigger);
        const waiting = [...registration.waiting];
        waiting.forEach((popover) => { popover._waitingTrigger = null; });
        queueMicrotask(() => {
            waiting.forEach((popover) => {
                if (!popover.isConnected) return;
                popover._setTrigger();
                if (popover.isOpen) {
                    popover._stopInteractionListeners();
                    popover._startInteractionListeners();
                    popover._schedulePosition();
                }
            });
        });
    }

    private _removeTriggerListener (): void {
        this._triggerController?.abort();
        this._triggerController = undefined;
    }

    private _syncTriggerAria (): void {
        const trigger = this._triggerElement;

        if (!trigger) return;

        const controls = this.id || undefined;
        const expanded = this.isOpen;

        if (trigger.localName === 'pie-button' || trigger.localName === 'pie-icon-button') {
            const pieTrigger = trigger as PieTrigger;

            const currentAria = pieTrigger.aria ?? {};
            this._pieTriggerOriginalAria ??= { ...currentAria };
            pieTrigger.aria = {
                ...currentAria,
                controlsElement: controls ? this : undefined,
                expanded,
            };
            return;
        }

        if (!this._nativeTriggerOriginalAria) {
            this._nativeTriggerOriginalAria = {
                controls: trigger.getAttribute('aria-controls'),
                expanded: trigger.getAttribute('aria-expanded'),
            };
        }

        const nativeControls = controls || this._nativeTriggerOriginalAria.controls;

        if (nativeControls) {
            trigger.setAttribute('aria-controls', nativeControls);
        } else {
            trigger.removeAttribute('aria-controls');
        }

        trigger.setAttribute('aria-expanded', String(expanded));
    }

    private _restoreTriggerAria (): void {
        const trigger = this._triggerElement;

        if (!trigger) return;

        if (trigger.localName === 'pie-button' || trigger.localName === 'pie-icon-button') {
            const pieTrigger = trigger as PieTrigger;
            const currentAria = { ...pieTrigger.aria };
            if (this._pieTriggerOriginalAria) {
                if (currentAria.controlsElement === this || currentAria.controlsElement === undefined) {
                    if (this._pieTriggerOriginalAria.controlsElement === undefined) delete currentAria.controlsElement;
                    else currentAria.controlsElement = this._pieTriggerOriginalAria.controlsElement;
                }
                if (currentAria.expanded === this.isOpen) {
                    if (this._pieTriggerOriginalAria.expanded === undefined) delete currentAria.expanded;
                    else currentAria.expanded = this._pieTriggerOriginalAria.expanded;
                }
                pieTrigger.aria = currentAria;
            } else {
                delete currentAria.controlsElement;
                delete currentAria.expanded;
                pieTrigger.aria = Object.keys(currentAria).length ? currentAria : undefined;
            }
            this._pieTriggerOriginalAria = undefined;
            return;
        }

        if (!this._nativeTriggerOriginalAria) return;

        const { controls, expanded } = this._nativeTriggerOriginalAria;

        if (controls === null) trigger.removeAttribute('aria-controls');
        else trigger.setAttribute('aria-controls', controls);

        if (expanded === null) trigger.removeAttribute('aria-expanded');
        else trigger.setAttribute('aria-expanded', expanded);

        this._nativeTriggerOriginalAria = undefined;
    }

    private _handleTriggerClick = (): void => {
        if (this.isOpen) this._requestClose();
        else this._requestOpen();
    };

    private _requestOpen (): void {
        if (this.isOpen) return;

        /** @ignore */
        this.dispatchEvent(new Event(ON_POPOVER_OPEN_EVENT, { bubbles: true, composed: true }));
    }

    private _requestClose (): void {
        if (!this.isOpen) return;

        /** @ignore */
        this.dispatchEvent(new Event(ON_POPOVER_CLOSE_EVENT, { bubbles: true, composed: true }));
    }

    private _startInteractionListeners (): void {
        if (this._interactionController || !this.isConnected) return;

        const controller = new AbortController();
        const { signal } = controller;
        const requestCloseOutside = (event: Event): void => {
            const path = event.composedPath();

            if (interactionPopover(path)) return;

            this._requestClose();
        };
        const handleKeydown = (event: KeyboardEvent): void => {
            if (!this.isOpen || event.key !== 'Escape' || event.defaultPrevented) return;

            const path = event.composedPath();
            if (interactionPopover(path) !== this) return;

            this._requestClose();

            if (this.focusManagement === 'auto' && this._triggerElement) {
                this._triggerElement?.focus();
            }
        };

        this.ownerDocument.addEventListener('click', requestCloseOutside, { capture: true, signal });
        this.ownerDocument.addEventListener('keydown', handleKeydown, { capture: true, signal });
        this.ownerDocument.addEventListener('scroll', this._schedulePosition, { capture: true, passive: true, signal });
        window.addEventListener('resize', this._schedulePosition, { passive: true, signal });

        let root: Node = this.getRootNode();
        while (isShadowRoot(root)) {
            root.addEventListener('scroll', this._schedulePosition, { capture: true, passive: true, signal });
            root = root.host.getRootNode();
        }

        if (typeof ResizeObserver !== 'undefined') {
            this._resizeObserver = new ResizeObserver(this._schedulePosition);
            if (this._triggerElement) this._resizeObserver.observe(this._triggerElement);
            if (this.parentElement) this._resizeObserver.observe(this.parentElement);
        }

        // Direction can be inherited through nested shadow hosts or changed while open.
        if (typeof MutationObserver !== 'undefined') {
            let { direction } = getComputedStyle(this);
            this._directionObserver = new MutationObserver((mutations) => {
                const currentDirection = getComputedStyle(this).direction;
                // Ignore our own positioning style updates unless they changed direction.
                if (currentDirection !== direction || mutations.some((mutation) => mutation.target !== this || mutation.attributeName !== 'style')) {
                    this._schedulePosition();
                }
                direction = currentDirection;
            });
            this._directionObserver.observe(this, { attributes: true, attributeFilter: ['dir', 'class', 'style'] });
            let ancestor: Node | null = this.parentNode;
            while (ancestor) {
                if (ancestor instanceof Element) {
                    this._directionObserver.observe(ancestor, {
                        attributes: true,
                        attributeFilter: ['dir', 'class', 'style'],
                    });
                }
                ancestor = ancestor.parentNode ?? (isShadowRoot(ancestor) ? ancestor.host : null);
            }
        }

        this._interactionController = controller;
    }

    private _stopInteractionListeners (): void {
        this._interactionController?.abort();
        this._interactionController = undefined;
        this._resizeObserver?.disconnect();
        this._resizeObserver = undefined;
        this._directionObserver?.disconnect();
        this._directionObserver = undefined;

        if (this._positionFrame) {
            cancelAnimationFrame(this._positionFrame);
            this._positionFrame = 0;
        }
    }

    private _schedulePosition = (): void => {
        if (isServer || this._positionFrame || !this.isOpen || !this.isConnected) return;

        this._positionFrame = requestAnimationFrame(() => {
            this._positionFrame = 0;
            if (this.isOpen && this.isConnected) this._position();
        });
    };

    private _position (): void {
        const trigger = this._triggerElement;
        const containingBlock = this.offsetParent as HTMLElement | null;

        if (!trigger) return;

        const triggerRect = trigger.getBoundingClientRect();
        const isRtl = getComputedStyle(this).direction === 'rtl';
        const isEnd = this.position.endsWith('-end');
        const isTop = this.position.startsWith('top-');
        const alignRight = isEnd !== isRtl;
        const triggerX = alignRight ? triggerRect.right : triggerRect.left;
        const triggerY = isTop ? triggerRect.top : triggerRect.bottom;
        let left = triggerX;
        let top = triggerY;

        if (containingBlock) {
            const rect = containingBlock.getBoundingClientRect();
            // Client rects are in viewport pixels; CSS offsets are in the containing block's coordinates.
            const width = containingBlock.offsetWidth;
            const height = containingBlock.offsetHeight;
            const scaleX = width && Number.isFinite(rect.width) && rect.width > 0 ? rect.width / width : 1;
            const scaleY = height && Number.isFinite(rect.height) && rect.height > 0 ? rect.height / height : 1;
            left = (triggerX - rect.left) / scaleX - containingBlock.clientLeft + containingBlock.scrollLeft;
            top = (triggerY - rect.top) / scaleY - containingBlock.clientTop + containingBlock.scrollTop;
        }

        this.style.setProperty('--popover-left', `${left}px`);
        this.style.setProperty('--popover-top', `${top}px`);
        this.style.setProperty('--popover-translate-inline', alignRight ? '-100%' : '0%');
        this.style.setProperty('--popover-translate-block', isTop ? '-100%' : '0%');
        this.style.setProperty('--popover-offset-direction', isTop ? '-1' : '1');
    }

    render () {
        const { isOpen } = this;

        return html`
            <div
                class="c-popover"
                aria-hidden="${!isOpen}"
                ?hidden="${!isOpen}"
                data-test-id="pie-popover">
                <slot></slot>
            </div>`;
    }

    // Renders a `CSSResult` generated from SCSS by Vite
    static styles = unsafeCSS(styles);
}

declare global {
    interface HTMLElementTagNameMap {
        [componentSelector]: PiePopover;
    }
}
