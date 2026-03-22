import { describe, test, expect } from 'vitest';
import { shuffle } from './shuffle.js';

describe('shuffle()', () => {
  const ORIGINAL = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

  test('returns an array of the same length', () => {
    const result = shuffle(ORIGINAL);
    expect(result).toHaveLength(ORIGINAL.length);
  });

  test('contains exactly the same elements (order may differ)', () => {
    const result = shuffle(ORIGINAL);

    // Sort both arrays for easy comparison – order doesn’t matter.
    const sortedOriginal = [...ORIGINAL].sort();
    const sortedResult = [...result].sort();

    expect(sortedResult).toEqual(sortedOriginal);
  });

  test('does not mutate the original array (non‑mutating version)', () => {
    const copy = [...ORIGINAL]; // keep a snapshot
    shuffle(ORIGINAL); // call the function
    expect(ORIGINAL).toEqual(copy); // original should be unchanged
  });

  test('produces different permutations on subsequent calls', () => {
    const firstRun = shuffle(ORIGINAL);
    const secondRun = shuffle(ORIGINAL);

    // There is a tiny chance the two runs are identical; we guard against that
    // by repeating a few times before failing.
    let attempts = 5;
    let identical = firstRun.every((v, i) => v === secondRun[i]);

    while (identical && attempts > 0) {
      // Re‑run until we see a difference or exhaust attempts.
      const newRun = shuffle(ORIGINAL);
      identical = firstRun.every((v, i) => v === newRun[i]);
      attempts--;
    }

    expect(identical).toBe(false);
  });
});
