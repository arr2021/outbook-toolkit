import { expect, test } from 'vitest';
import { mockKeyboardEvent } from './mock-keyboard-event.js';

export function keyTestHelper({ fn, keyMatch, shouldPrevent = true }) {
  test(`returns true when ev.key === '${keyMatch}'`, () => {
    const ev = mockKeyboardEvent(keyMatch);
    const result = fn(ev);

    expect(result).toBe(true);
    if (shouldPrevent) {
      expect(ev.preventDefault).toHaveBeenCalledTimes(1);
    } else {
      expect(ev.preventDefault).not.toHaveBeenCalled();
    }
  });

  test('returns false for a non-matching key', () => {
    const ev = mockKeyboardEvent('UnrelatedKey');
    expect(fn(ev)).toBe(false);
    expect(ev.preventDefault).not.toHaveBeenCalled();
  });

  test('gracefully handles a missing key property (throws)', () => {
    const ev = {};
    expect(() => fn(ev)).toThrow();
  });
}
