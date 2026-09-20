// custom-event-conjurer.test.js
// @vitest-environment jsdom

import { describe, it, expect, vi, afterEach } from 'vitest';
import { customEventConjurer } from './custom-event-conjurer.js';

describe('customEventConjurer', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('dispatches a CustomEvent on document by default', () => {
    const handler = vi.fn();
    document.addEventListener('ping', handler);

    customEventConjurer({ name: 'ping' });

    expect(handler).toHaveBeenCalledTimes(1);
    expect(handler.mock.calls[0][0]).toBeInstanceOf(CustomEvent);

    document.removeEventListener('ping', handler);
  });

  it('attaches the detail payload', () => {
    const payload = { id: 42, nested: { ok: true } };
    let received;
    const handler = e => {
      received = e.detail;
    };
    document.addEventListener('poke', handler);

    customEventConjurer({ name: 'poke', detail: payload });

    expect(received).toBe(payload);
    document.removeEventListener('poke', handler);
  });

  it('defaults detail to an empty object', () => {
    const event = customEventConjurer({ name: 'empty' });
    expect(event.detail).toEqual({});
  });

  it('bubbles by default', () => {
    const event = customEventConjurer({ name: 'bubble' });
    expect(event.bubbles).toBe(true);
  });

  it('respects bubbles: false', () => {
    const event = customEventConjurer({ name: 'nobubble', bubbles: false });
    expect(event.bubbles).toBe(false);
  });

  it('is cancelable by default and preventDefault is honored', () => {
    document.addEventListener('cancelme', e => e.preventDefault(), {
      once: true
    });

    const event = customEventConjurer({ name: 'cancelme' });

    expect(event.cancelable).toBe(true);
    expect(event.defaultPrevented).toBe(true);
  });

  it('returns the dispatched event', () => {
    const event = customEventConjurer({ name: 'ret', detail: { a: 1 } });
    expect(event).toBeInstanceOf(CustomEvent);
    expect(event.type).toBe('ret');
  });

  it('dispatches on a provided target', () => {
    const el = document.createElement('div');
    const handler = vi.fn();
    el.addEventListener('local', handler);

    customEventConjurer({ name: 'local', target: el });

    expect(handler).toHaveBeenCalledTimes(1);
  });

  it('bubbles up to document when target is a child', () => {
    const el = document.createElement('div');
    document.body.appendChild(el);

    const handler = vi.fn();
    document.addEventListener('fromchild', handler);

    customEventConjurer({ name: 'fromchild', target: el, bubbles: true });

    expect(handler).toHaveBeenCalledTimes(1);

    document.removeEventListener('fromchild', handler);
    el.remove();
  });

  it('throws when name is missing', () => {
    expect(() => customEventConjurer()).toThrow(TypeError);
    expect(() => customEventConjurer({})).toThrow(/non-empty string/);
  });

  it('throws when name is not a string / empty', () => {
    expect(() => customEventConjurer({ name: '' })).toThrow(TypeError);
    expect(() => customEventConjurer({ name: '   ' })).toThrow(TypeError);
    expect(() => customEventConjurer({ name: 123 })).toThrow(TypeError);
  });

  it('supports composed for shadow DOM traversal', () => {
    const event = customEventConjurer({ name: 'x', composed: true });
    expect(event.composed).toBe(true);
  });
});
