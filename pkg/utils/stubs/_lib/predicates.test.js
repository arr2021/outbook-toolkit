import { describe, expect, test } from 'vitest';

import {
  alwaysFalse,
  alwaysTrue,
  stubFalse,
  stubTrue
} from '../index.js';

describe('@outbook/stubs/predicates', () => {
  test('returns stable boolean stubs', () => {
    expect(alwaysTrue()).toBe(true);
    expect(alwaysFalse()).toBe(false);
    expect(stubTrue()).toBe(true);
    expect(stubFalse()).toBe(false);
  });
});
