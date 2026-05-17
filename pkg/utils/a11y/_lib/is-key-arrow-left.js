import { assertKeyboardEvent } from './_lib/assert-keyboard-event.js';

/**
 * Check if arrow left key is pressed
 * @function isKeyArrowLeft
 * @param {object} ev The event object.
 * @return {boolean} The result of check pressed keys.
 */

export function isKeyArrowLeft(ev) {
  assertKeyboardEvent(ev);

  if (ev.key === 'ArrowLeft') {
    ev.preventDefault?.();
    return true;
  }

  return false;
}
