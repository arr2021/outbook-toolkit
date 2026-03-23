import { isInteger } from './is-integer.js';

export function isEven(n) {
  if (!isInteger(n)) {
    throw new TypeError('Argument must be an integer!');
  }
  return n % 2 === 0;
}
