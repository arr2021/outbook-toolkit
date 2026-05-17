export function assertHasProp(obj, prop) {
  if (!obj || !(prop in obj)) {
    throw new TypeError(`Event object must have a "${prop}" property`);
  }
}
