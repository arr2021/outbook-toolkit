import { assertKeyboardEvent } from './_lib/assert-keyboard-event.js';

/**
 * Check if arrow right key is pressed
 * @function isKeyArrowRight
 * @param {object} ev The event object.
 * @return {boolean} The result of check pressed keys.
 */

export function isKeyArrowRight(ev) {
  assertKeyboardEvent(ev);

  if (ev.key === 'ArrowRight') {
    ev.preventDefault?.();
    return true;
  }

  return false;
}
