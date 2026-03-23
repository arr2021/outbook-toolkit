import { describe, expect, it } from 'vitest';
import { isInteger } from './is-integer.js';

describe('isInteger', () => {
  it('should return true for integers', () => {
    expect(isInteger(0)).toBe(true);
    expect(isInteger(1)).toBe(true);
    expect(isInteger(-1)).toBe(true);
    expect(isInteger(100)).toBe(true);
    expect(isInteger(-100)).toBe(true);
  });

  it('should return false for floats', () => {
    expect(isInteger(1.5)).toBe(false);
    expect(isInteger(0.1)).toBe(false);
    expect(isInteger(-2.7)).toBe(false);
    expect(isInteger(3.0)).toBe(true); // 3.0 is still an integer
  });

  it('should return false for non-numeric values', () => {
    expect(isInteger('1')).toBe(false);
    expect(isInteger(null)).toBe(false);
    expect(isInteger(undefined)).toBe(false);
    expect(isInteger(NaN)).toBe(false);
    expect(isInteger(Infinity)).toBe(false);
    expect(isInteger(-Infinity)).toBe(false);
  });

  it('should return false for objects and arrays', () => {
    expect(isInteger({})).toBe(false);
    expect(isInteger([])).toBe(false);
    expect(isInteger([1])).toBe(false);
  });
});
