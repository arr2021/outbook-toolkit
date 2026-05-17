import { assertKeyboardEvent } from './_lib/assert-keyboard-event.js';

/**
 * Check if enter key is pressed
 * @function isKeyEnter
 * @param {object} ev The event object.
 * @return {boolean} The result of check pressed keys.

 */

export function isKeyEnter(ev) {
  assertKeyboardEvent(ev);
  return ev.key === 'Enter';
}
