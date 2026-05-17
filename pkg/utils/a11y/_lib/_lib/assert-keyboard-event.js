/**
 * Ensures the argument looks like a KeyboardEvent with a string `key`.
 * @param {any} ev – The value to validate.
 * @throws {TypeError} If the value is missing or `key` isn’t a string.
 */
export function assertKeyboardEvent(ev) {
  if (!ev || typeof ev.key !== 'string') {
    throw new TypeError('Event object must have a string `key` property');
  }
}
