import { describe, expect, test } from 'vitest';

import {
  asyncAlwaysFalse,
  asyncAlwaysTrue,
  asyncIdentity,
  asyncNoop,
  rejects,
  resolves
} from './async.js';

describe('@outbook/stubs/async', () => {
  test('supports async no-op, identity and constant promise factories', async () => {
    await expect(asyncNoop()).resolves.toBeUndefined();
    await expect(asyncIdentity('async')).resolves.toBe('async');
    await expect(asyncAlwaysTrue()).resolves.toBe(true);
    await expect(asyncAlwaysFalse()).resolves.toBe(false);
    await expect(resolves('done')()).resolves.toBe('done');
  });
  test('creates rejecting async stubs', async () => {
    const error = new Error('expected failure');

    await expect(rejects(error)()).rejects.toBe(error);
  });
});
