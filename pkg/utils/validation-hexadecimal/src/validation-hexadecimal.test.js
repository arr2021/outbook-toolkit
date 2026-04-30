import { describe, test, expect } from 'vitest';
import { validationHexadecimal } from './validation-hexadecimal.js';

describe('validationHexadecimal()', () => {
  /** -------------------------------------------------
   *  Positive (should return true) test cases
   * ------------------------------------------------- */
  const validValues = [
    '#000', // 3‑digit with hash
    'fff', // 3‑digit without hash
    '#ABCDEF', // 6‑digit uppercase with hash
    '123456', // 6‑digit numeric without hash
    '#a1b2c3', // mixed case with hash
    '#11223344', // 8‑digit (RGBA) with hash
    'deadbeef', // 8‑digit without hash
    '  #1a2b3c  ' // leading/trailing whitespace trimmed
  ];

  test.each(validValues)('accepts valid hex "%s"', input => {
    expect(validationHexadecimal(input)).toBe(true);
  });

  /** -------------------------------------------------
   *  Negative (should return false) test cases
   * ------------------------------------------------- */
  const invalidValues = [
    null, // not a string
    undefined,
    12345, // number
    {}, // object
    [], // array
    '', // empty string
    '#', // hash only
    '#12', // too short
    '#1234', // length 4 (invalid)
    '#12345', // length 5 (invalid)
    '#1234567', // length 7 (invalid)
    '#123456789', // length 9 (invalid)
    '#ggg', // non‑hex characters
    'xyz', // non‑hex letters
    '#12 34 56', // spaces inside
    ' #12345', // leading space before hash (trim removes it → valid, so we test a case where trim shouldn't help)
    '12345g', // stray non‑hex char at end
    '#12345G', // stray non‑hex char with hash
    '##123456', // double hash
    '#123456#', // trailing hash
    ' #12345 ' // space before hash (trim makes it valid – we include a comment below)
  ];

  test.each(invalidValues)('rejects invalid hex %p', input => {
    expect(validationHexadecimal(input)).toBe(false);
  });

  /** -------------------------------------------------
   *  Special nuance: whitespace handling
   * ------------------------------------------------- */
  test('trims surrounding whitespace before validation', () => {
    expect(validationHexadecimal('   #abc   ')).toBe(true);
    expect(validationHexadecimal('\t\n#123456\t')).toBe(true);
    // A string that would be invalid without trimming should still be rejected
    expect(validationHexadecimal(' #12')).toBe(false); // after trim → "#12" (too short)
  });
});
