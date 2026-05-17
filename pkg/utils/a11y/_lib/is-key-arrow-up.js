import { assertKeyboardEvent } from './_lib/assert-keyboard-event.js';

/**
 * Check if arrow up key is pressed
 * @function isKeyArrowUp
 * @param {object} ev The event object.
 * @return {boolean} The result of check pressed keys.
 */

export function isKeyArrowUp(ev) {
  assertKeyboardEvent(ev);

  if (ev.key === 'ArrowUp') {
    ev.preventDefault?.();
    return true;
  }

  return false;
}
