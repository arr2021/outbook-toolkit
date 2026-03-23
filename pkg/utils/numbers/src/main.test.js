import { describe, expect, it } from 'vitest';
import { isEven } from './is-even.js';
import { isOdd } from './is-odd.js';

describe('isEven and isOdd relationship', () => {
  it('should be opposites for the same number', () => {
    const numbers = [0, 1, 2, 3, 4, 5, -1, -2, -3, 100, 99];
    numbers.forEach(n => {
      expect(isEven(n)).toBe(!isOdd(n));
    });
  });
});
