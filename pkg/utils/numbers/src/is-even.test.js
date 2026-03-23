import { describe, expect, it } from 'vitest';
import { isEven } from './is-even.js';

describe('isEven', () => {
  it('should return true for even positive numbers', () => {
    expect(isEven(0)).toBe(true);
    expect(isEven(2)).toBe(true);
    expect(isEven(4)).toBe(true);
    expect(isEven(100)).toBe(true);
  });

  it('should return false for odd positive numbers', () => {
    expect(isEven(1)).toBe(false);
    expect(isEven(3)).toBe(false);
    expect(isEven(99)).toBe(false);
  });

  it('should return true for even negative numbers', () => {
    expect(isEven(-2)).toBe(true);
    expect(isEven(-4)).toBe(true);
    expect(isEven(-100)).toBe(true);
  });

  it('should return false for odd negative numbers', () => {
    expect(isEven(-1)).toBe(false);
    expect(isEven(-3)).toBe(false);
    expect(isEven(-99)).toBe(false);
  });

  it('should handle zero correctly', () => {
    expect(isEven(0)).toBe(true);
  });
});
