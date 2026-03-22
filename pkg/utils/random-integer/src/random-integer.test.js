import { describe, test, expect } from 'vitest';
import { randomInteger } from './random-integer.js';

describe('randomInteger()', () => {
  // Helper to run the function many times and collect the observed values
  const sample = ({ min, max, inclusive = false, trials = 2000 }) => {
    const seen = new Set();
    for (let i = 0; i < trials; i++) {
      seen.add(randomInteger({ min, max, inclusive }));
    }
    return [...seen].sort((a, b) => a - b);
  };

  // Basic exclusive‑upper‑bound behaviour
  test('returns integers in [min, max) when inclusive is false', () => {
    const result = sample({ min: 1, max: 5, inclusive: false, trials: 5000 });
    expect(result).toEqual([1, 2, 3, 4]); // 5 should never appear
  });

  // Inclusive‑upper‑bound behaviour
  test('includes max when inclusive flag is true', () => {
    const result = sample({ min: 1, max: 5, inclusive: true, trials: 5000 });
    expect(result).toEqual([1, 2, 3, 4, 5]);
  });

  // Default arguments (min=0, max=10, inclusive=false)
  test('uses defaults when called with no arguments', () => {
    const result = sample({});
    // Should contain numbers from 0 up to 9 (10 is exclusive)
    expect(result[0]).toBe(0);
    expect(result[result.length - 1]).toBe(9);
    // Ensure we got at least three distinct values – a sanity check
    expect(result.length).toBeGreaterThanOrEqual(3);
  });

  // Validation – non‑numeric inputs
  test('throws TypeError for non‑numeric min or max', () => {
    expect(() => randomInteger({ min: 'a', max: 5 })).toThrow(TypeError);
    expect(() => randomInteger({ min: 0, max: null })).toThrow(TypeError);
  });

  // Validation – min greater than max
  test('throws RangeError when min > max', () => {
    expect(() => randomInteger({ min: 10, max: 5 })).toThrow(RangeError);
  });

  // Edge case – min === max (should return that exact number)
  test('returns the single value when min equals max', () => {
    const val = randomInteger({ min: 7, max: 7 });
    expect(val).toBe(7);
  });
});
