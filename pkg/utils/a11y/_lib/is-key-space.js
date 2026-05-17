import { assertKeyboardEvent } from './_lib/assert-keyboard-event.js';

/**
 * Check if space key is pressed
 * @function isKeySpace
 * @param {object} ev The event object.
 * @return {boolean} The result of check pressed keys.
 */

export function isKeySpace(ev) {
  assertKeyboardEvent(ev);

  if (ev.key === ' ') {
    ev.preventDefault();
    return true;
  }

  return false;
}
