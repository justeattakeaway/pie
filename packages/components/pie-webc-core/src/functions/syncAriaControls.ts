/**
 * Synchronises an interactive element's controlled element reference after rendering.
 * The template renders string ID references; this also restores them when an element
 * reference is replaced, because setting ariaControlsElements clears the attribute.
 */
export function syncAriaControls (
    element: HTMLElement | null,
    aria: { controls?: string; controlsElement?: Element } | undefined,
    ariaChanged: boolean,
): void {
    if (!element) return;

    if (aria?.controlsElement) {
        if ('ariaControlsElements' in Element.prototype) {
            element.ariaControlsElements = [aria.controlsElement];
        } else {
            element.removeAttribute('aria-controls');
        }
    } else if (ariaChanged) {
        if (aria?.controls) element.setAttribute('aria-controls', aria.controls);
        else element.removeAttribute('aria-controls');
    }
}
