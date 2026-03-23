import { describe, expect, it } from 'vitest';
import { isOdd } from './is-odd.js';

describe('isOdd', () => {
  it('should return true for odd positive numbers', () => {
    expect(isOdd(1)).toBe(true);
    expect(isOdd(3)).toBe(true);
    expect(isOdd(99)).toBe(true);
  });

  it('should return false for even positive numbers', () => {
    expect(isOdd(0)).toBe(false);
    expect(isOdd(2)).toBe(false);
    expect(isOdd(4)).toBe(false);
    expect(isOdd(100)).toBe(false);
  });

  it('should return true for odd negative numbers', () => {
    expect(isOdd(-1)).toBe(true);
    expect(isOdd(-3)).toBe(true);
    expect(isOdd(-99)).toBe(true);
  });

  it('should return false for even negative numbers', () => {
    expect(isOdd(-2)).toBe(false);
    expect(isOdd(-4)).toBe(false);
    expect(isOdd(-100)).toBe(false);
  });

  it('should handle zero correctly', () => {
    expect(isOdd(0)).toBe(false);
  });
});
