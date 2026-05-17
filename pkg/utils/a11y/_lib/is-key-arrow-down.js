import { assertKeyboardEvent } from './_lib/assert-keyboard-event.js';

/**
 * Check if arrow down key is pressed
 * @function isKeyArrowDown
 * @param {object} ev The event object.
 * @return {boolean} The result of check pressed keys.
 */

export function isKeyArrowDown(ev) {
  assertKeyboardEvent(ev);

  if (ev.key === 'ArrowDown') {
    ev.preventDefault?.();
    return true;
  }

  return false;
}
