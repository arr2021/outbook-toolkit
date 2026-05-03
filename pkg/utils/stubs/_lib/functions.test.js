import { describe, expect, test } from 'vitest';

import {
  constant,
  empty,
  identity,
  noop,
  stubArray,
  stubNull,
  stubObject,
  stubString,
  stubUndefined
} from '../index.js';

describe('@outbook/stubs/functions', () => {
  test('returns inert function values and identity helpers', () => {
    expect(noop()).toBeUndefined();
    expect(empty()).toBeUndefined();
    expect(identity('value')).toBe('value');
    expect(constant(42)()).toBe(42);
  });

  test('returns common stubbed primitive and container values', () => {
    expect(stubString()).toBe('');
    expect(stubArray()).toEqual([]);
    expect(stubObject()).toEqual({});
    expect(stubNull()).toBeNull();
    expect(stubUndefined()).toBeUndefined();
  });
});
