// custom-event-conjurer.js

/**
 * Create and dispatch a CustomEvent.
 *
 * @function customEventConjurer
 * @param {object}   [params={}]
 * @param {string}   params.name              Event name (required, non-empty).
 * @param {*}        [params.detail={}]       Payload available on `event.detail`.
 * @param {boolean}  [params.bubbles=true]    Whether the event bubbles.
 * @param {boolean}  [params.cancelable=true] Whether `preventDefault()` works.
 * @param {boolean}  [params.composed=false]  Whether the event crosses shadow DOM.
 * @param {EventTarget} [params.target=document] Target to dispatch on.
 * @returns {CustomEvent} The dispatched event (inspect `defaultPrevented`, etc.).
 * @throws {TypeError} If `name` is not a non-empty string.
 */
export function customEventConjurer(params = {}) {
  const {
    name,
    detail = {},
    bubbles = true,
    cancelable = true,
    composed = false,
    target = document
  } = params;

  if (typeof name !== 'string' || name.trim() === '') {
    throw new TypeError(
      'customEventConjurer: "name" must be a non-empty string'
    );
  }

  const event = new CustomEvent(name, {
    detail,
    bubbles,
    cancelable,
    composed
  });
  target.dispatchEvent(event);
  return event;
}
