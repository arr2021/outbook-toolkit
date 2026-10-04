// is-touch.test.js
import { describe, it, expect, afterEach } from 'vitest';
import { isTouch } from './is-touch.js';

describe('isTouch', () => {
  const originalOntouchstart =
    'ontouchstart' in window ? window.ontouchstart : undefined;
  const hadOntouchstart = 'ontouchstart' in window;

  afterEach(() => {
    // Restore original state
    if (hadOntouchstart) {
      window.ontouchstart = originalOntouchstart;
    } else {
      delete window.ontouchstart;
    }
  });

  it('returns true when ontouchstart exists in window', () => {
    window.ontouchstart = null;
    expect(isTouch()).toBe(true);
  });

  it('returns false when ontouchstart does not exist in window', () => {
    delete window.ontouchstart;
    expect(isTouch()).toBe(false);
  });

  it('uses the in operator (not undefined check)', () => {
    // Even if ontouchstart is undefined, `in` should return true
    window.ontouchstart = undefined;
    expect('ontouchstart' in window).toBe(true);
    expect(isTouch()).toBe(true);
  });
});
