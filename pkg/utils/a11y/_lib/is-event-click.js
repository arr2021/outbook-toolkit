import { assertHasProp } from './_lib/assert-has-prop.js';

/**
 * Check if event type is click
 * @function isEventClick
 * @param {object} ev The event object.
 * @return {boolean} The result of check event type.
 */

export function isEventClick(ev) {
  assertHasProp(ev, 'type');
  return ev.type === 'click';
}
