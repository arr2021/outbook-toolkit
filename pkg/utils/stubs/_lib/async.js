export const asyncNoop = async () => {};
export const asyncIdentity = async x => x;
export const asyncAlwaysTrue = async () => true;
export const asyncAlwaysFalse = async () => false;
export const resolves = value => () => Promise.resolve(value);
export const rejects = err => () => Promise.reject(err);
