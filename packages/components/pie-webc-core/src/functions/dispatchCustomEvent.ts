/**
 * Dispatch a custom event.
 *
 * To be used whenever we have custom events we want to
 * bubble up through the component.
 * Bubbles and composed event props are set to true.
 * @param {Element} element The element to dispatch the event from.
 * @param {string} eventType
 * @param {any} detail
 * @param {object} [options] Optional event configuration.
 * @param {boolean} [options.cancelable] When true, consumers can call `preventDefault()`
 * on the event to cancel the component's default behaviour. Defaults to false.
 * @returns {CustomEvent} The dispatched event, so callers can check `defaultPrevented` after dispatch.
 */
export function dispatchCustomEvent (
    element: Element,
    eventType: string,
    detail?: CustomEventInit['detail'],
    options?: { cancelable?: boolean },
) : CustomEvent {
    if (!eventType.startsWith('pie-')) {
        console.warn('A custom event name should start with `pie-`');
    }
    const event = new CustomEvent(eventType, {
        bubbles: true,
        composed: true,
        cancelable: options?.cancelable ?? false,
        detail,
    });

    element.dispatchEvent(event);

    return event;
}
