import { LitElement, html } from 'lit';
import { property, customElement } from 'lit/decorators.js';
import { dispatchCustomEvent } from '../../../functions/dispatchCustomEvent.js';

const componentSelector = 'dispatch-custom-event-mock';

@customElement('dispatch-custom-event-mock')
export class MockComponent extends LitElement {
    @property({ type: String })
    public eventName = 'pie-mock-event';

    @property({ type: Boolean })
    public cancelable = false;

    private _handleClick () {
        const dispatchedEvent = dispatchCustomEvent(
            this,
            this.eventName,
            undefined,
            { cancelable: this.cancelable },
        );

        this.dispatchEvent(new CustomEvent('mock-event-dispatched', {
            detail: { defaultPrevented: dispatchedEvent.defaultPrevented },
        }));
    }

    render () {
        return html`
            <button
                @click="${this._handleClick}"
                data-test-id="dispatch-custom-event-mock-button">
                Component with the event to dispatch
            </button>`;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        [componentSelector]: MockComponent;
    }
}
