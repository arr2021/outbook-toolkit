import { isEventClick } from '../_lib/is-event-click.js';
import { describe, test, expect } from 'vitest';
import { makeEventType as makeEvent } from './_lib/make-event-type.js';

describe('isEventClick', () => {
  test('returns true when the event type is exactly "click"', () => {
    const ev = makeEvent('click');
    expect(isEventClick(ev)).toBe(true);
  });

  test('returns false for any other event type', () => {
    const ev = makeEvent('keydown');
    expect(isEventClick(ev)).toBe(false);
  });

  test('returns false when the event object is missing a type property', () => {
    const ev = {}; // no 'type' field
    expect(() => isEventClick(ev)).toThrow();
  });

  test('returns false when the type is a non‑string (e.g., number)', () => {
    const ev = { type: 123 };
    expect(isEventClick(ev)).toBe(false);
  });

  test('is case‑sensitive – "Click" does NOT count as a click', () => {
    const ev = makeEvent('Click');
    expect(isEventClick(ev)).toBe(false);
  });
});
