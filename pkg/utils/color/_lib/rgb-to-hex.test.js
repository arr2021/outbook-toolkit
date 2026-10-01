// rgb-to-hex.test.js

import { describe, it, expect } from 'vitest';
import { componentToHex, rgbToHex } from './rgb-to-hex.js';

describe('componentToHex', () => {
  it('pads single-digit values to two characters', () => {
    expect(componentToHex(0)).toBe('00');
    expect(componentToHex(1)).toBe('01');
    expect(componentToHex(9)).toBe('09');
    expect(componentToHex(15)).toBe('0f');
  });

  it('does not pad values that already produce two hex digits', () => {
    expect(componentToHex(16)).toBe('10');
    expect(componentToHex(255)).toBe('ff');
  });

  it('returns lowercase hex', () => {
    expect(componentToHex(171)).toBe('ab');
    expect(componentToHex(205)).toBe('cd');
    expect(componentToHex(239)).toBe('ef');
  });

  it('always returns exactly two characters for valid input', () => {
    for (let n = 0; n <= 255; n++) {
      expect(componentToHex(n)).toHaveLength(2);
    }
  });

  it('clamps values above 255', () => {
    expect(componentToHex(256)).toBe('ff');
    expect(componentToHex(1000)).toBe('ff');
    expect(componentToHex(Infinity)).toBe('ff');
  });

  it('clamps negative values to 0', () => {
    expect(componentToHex(-1)).toBe('00');
    expect(componentToHex(-1000)).toBe('00');
    expect(componentToHex(-Infinity)).toBe('00');
  });

  it('rounds non-integer values', () => {
    expect(componentToHex(0.4)).toBe('00');
    expect(componentToHex(0.5)).toBe('01');
    expect(componentToHex(1.5)).toBe('02');
    expect(componentToHex(254.6)).toBe('ff');
  });
});

describe('rgbToHex', () => {
  it('converts black', () => {
    expect(rgbToHex({ r: 0, g: 0, b: 0 })).toBe('#000000');
  });

  it('converts white', () => {
    expect(rgbToHex({ r: 255, g: 255, b: 255 })).toBe('#FFFFFF');
  });

  it('converts a mid-range color', () => {
    expect(rgbToHex({ r: 18, g: 52, b: 86 })).toBe('#123456');
  });

  it('zero-pads single-digit hex components', () => {
    expect(rgbToHex({ r: 1, g: 2, b: 3 })).toBe('#010203');
  });

  it('returns uppercase hex digits', () => {
    expect(rgbToHex({ r: 171, g: 205, b: 239 })).toBe('#ABCDEF');
    expect(rgbToHex({ r: 0xde, g: 0xad, b: 0xbe })).toBe('#DEADBE');
  });

  it('handles pure primary colors', () => {
    expect(rgbToHex({ r: 255, g: 0, b: 0 })).toBe('#FF0000');
    expect(rgbToHex({ r: 0, g: 255, b: 0 })).toBe('#00FF00');
    expect(rgbToHex({ r: 0, g: 0, b: 255 })).toBe('#0000FF');
  });

  it('ignores extra properties on the input object', () => {
    expect(rgbToHex({ r: 255, g: 255, b: 255, a: 0.5 })).toBe('#FFFFFF');
  });

  it('clamps out-of-range channels instead of producing malformed output', () => {
    expect(rgbToHex({ r: 300, g: -20, b: 128 })).toBe('#FF0080');
    expect(rgbToHex({ r: 999, g: 999, b: 999 })).toBe('#FFFFFF');
    expect(rgbToHex({ r: -1, g: -1, b: -1 })).toBe('#000000');
  });

  it('rounds fractional channels', () => {
    expect(rgbToHex({ r: 0.5, g: 127.5, b: 254.6 })).toBe('#0180FF');
  });

  it('always produces a 7-character string', () => {
    for (let r = 0; r <= 255; r += 15) {
      for (let g = 0; g <= 255; g += 15) {
        for (let b = 0; b <= 255; b += 15) {
          expect(rgbToHex({ r, g, b })).toMatch(/^#[0-9A-F]{6}$/);
        }
      }
    }
  });

  it('matches a reference implementation across sampled byte values', () => {
    const ref = n => n.toString(16).padStart(2, '0');
    for (let r = 0; r <= 255; r += 17) {
      for (let g = 0; g <= 255; g += 17) {
        for (let b = 0; b <= 255; b += 17) {
          expect(rgbToHex({ r, g, b })).toBe(
            `#${ref(r)}${ref(g)}${ref(b)}`.toUpperCase()
          );
        }
      }
    }
  });

  it('produces a value consistent with componentToHex', () => {
    const { r, g, b } = { r: 12, g: 200, b: 7 };
    expect(rgbToHex({ r, g, b })).toBe(
      `#${componentToHex(r)}${componentToHex(g)}${componentToHex(b)}`.toUpperCase()
    );
  });
});
