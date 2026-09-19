// to-boolean.test.js

import { describe, it, expect } from 'vitest';
import { toBoolean } from './to-boolean.js';

describe('toBoolean', () => {
  describe('boolean input', () => {
    it('returns true for true', () => {
      expect(toBoolean(true)).toBe(true);
    });

    it('returns false for false', () => {
      expect(toBoolean(false)).toBe(false);
    });
  });

  describe('string input', () => {
    it('returns false for the string "false"', () => {
      expect(toBoolean('false')).toBe(false);
    });

    it('returns true for the string "true"', () => {
      expect(toBoolean('true')).toBe(true);
    });

    it('returns true for any non-"false" string', () => {
      expect(toBoolean('')).toBe(true);
      expect(toBoolean('0')).toBe(true);
      expect(toBoolean('no')).toBe(true);
      expect(toBoolean('FALSE')).toBe(true); // case-sensitive
      expect(toBoolean('False')).toBe(true);
      expect(toBoolean('false ')).toBe(true); // trailing space
    });
  });

  describe('other types', () => {
    it('returns false for falsy values', () => {
      expect(toBoolean(0)).toBe(false);
      expect(toBoolean(NaN)).toBe(false);
      expect(toBoolean(null)).toBe(false);
      expect(toBoolean(undefined)).toBe(false);
    });

    it('returns true for truthy values', () => {
      expect(toBoolean(1)).toBe(true);
      expect(toBoolean(-1)).toBe(true);
      expect(toBoolean({})).toBe(true);
      expect(toBoolean([])).toBe(true);
    });
  });

  describe('edge cases', () => {
    it('handles boxed Boolean objects as objects (always truthy)', () => {
      // new Boolean(false) is an object, so Boolean(obj) === true
      expect(toBoolean(new Boolean(false))).toBe(true);
      expect(toBoolean(new Boolean(true))).toBe(true);
    });

    it('handles string "false" created via String()', () => {
      expect(toBoolean(String(false))).toBe(false);
    });
  });
});
