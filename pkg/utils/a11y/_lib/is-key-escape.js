import { assertKeyboardEvent } from './_lib/assert-keyboard-event.js';

/**
 * Check if escape key is pressed
 * @function isKeyEscape
 * @param {object} ev The event object.
 * @return {boolean} The result of check pressed keys.
 */

export function isKeyEscape(ev) {
  assertKeyboardEvent(ev);
  return ev.key === 'Escape';
}
