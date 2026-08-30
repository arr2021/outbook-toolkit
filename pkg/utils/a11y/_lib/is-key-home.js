import { assertKeyboardEvent } from './_lib/assert-keyboard-event.js';

export function isKeyHome(ev) {
  assertKeyboardEvent(ev);
  return ev.key === 'Home';
}
