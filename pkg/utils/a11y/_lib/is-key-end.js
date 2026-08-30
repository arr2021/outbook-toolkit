import { assertKeyboardEvent } from './_lib/assert-keyboard-event.js';

export function isKeyEnd(ev) {
  assertKeyboardEvent(ev);
  return ev.key === 'End';
}
