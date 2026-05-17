import { isKeySpace } from './is-key-space.js';
import { isKeyEnter } from './is-key-enter.js';

/**
 * Check if Enter or Space keys are pressed
 * @function isKeyEnterOrKeySpace
 * @param {object} ev The event object.
 * @return {boolean} The result of check pressed keys.
 */

export function isKeyEnterOrKeySpace(ev) {
  return isKeySpace(ev) || isKeyEnter(ev);
}
