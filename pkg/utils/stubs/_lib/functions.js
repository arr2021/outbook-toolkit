export const noop = () => {};
export const empty = () => {};
export const identity = x => x;
export const constant = x => () => x;  // constant(42)() → 42
export const stubString = () => '';
export const stubArray = () => [];
export const stubObject = () => ({});
export const stubNull = () => null;
export const stubUndefined = () => undefined;
