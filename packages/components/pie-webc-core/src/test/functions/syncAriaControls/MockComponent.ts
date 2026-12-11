import { syncAriaControls } from '../../../functions/syncAriaControls';

export class SyncAriaControlsMock extends HTMLElement {
    public sync = syncAriaControls;
}

customElements.define('sync-aria-controls-mock', SyncAriaControlsMock);

declare global {
    interface HTMLElementTagNameMap {
        'sync-aria-controls-mock': SyncAriaControlsMock;
    }
}
