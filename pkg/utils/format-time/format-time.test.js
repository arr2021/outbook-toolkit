import { describe, test, expect } from 'vitest';
import { iso, readable } from './format-time.js';
import { strPadLeft as originalStrPadLeft } from './_lib/pad-left.js';

describe('readable', () => {
  test('equal 04:05', () => {
    expect(readable(245)).toEqual('04:05');
  });
});

describe('iso', () => {
  test('equal PT4M5S', () => {
    expect(iso(245)).toEqual('PT4M5S');
  });
});

describe('str_pad_left', () => {
  test('pads single digit to length 2', () => {
    const result = originalStrPadLeft(1, '0', 2);
    expect(result).toBe('01');
  });

  test('pads two digits to length 3', () => {
    const result = originalStrPadLeft(12, '0', 3);
    expect(result).toBe('012');
  });

  test('pads three digits to length 4', () => {
    const result = originalStrPadLeft(123, '0', 4);
    expect(result).toBe('0123');
  });
  test('returns original string if length is greater than or equal to string length', () => {
    const result = originalStrPadLeft(1234, '0', 4);
    expect(result).toBe('1234');
  });
});
