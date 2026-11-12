import { describe, expect, test } from 'vitest';
import { trackNumber } from './track-number.js';

describe('trackNumber', () => {
  test('pads single-digit values with a leading zero', () => {
    expect(trackNumber(1)).toBe('01');
    expect(trackNumber('7')).toBe('07');
  });

  test('keeps two-digit and higher values unchanged', () => {
    expect(trackNumber(10)).toBe('10');
    expect(trackNumber('42')).toBe('42');
  });

  test('returns 00 for empty or invalid values', () => {
    expect(trackNumber('')).toBe('00');
    expect(trackNumber(null)).toBe('00');
    expect(trackNumber(undefined)).toBe('00');
    expect(trackNumber('abc')).toBe('00');
    expect(trackNumber(-1)).toBe('00');
  });
});
