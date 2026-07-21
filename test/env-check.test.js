import { expect, describe, it } from 'vitest';

describe('jsdom is loaded', () => {
  it('window should exist', () => {
    expect(typeof window).toBe('object');
  });
  it('document should exist', () => {
    expect(typeof document).toBe('object');
  });
});
