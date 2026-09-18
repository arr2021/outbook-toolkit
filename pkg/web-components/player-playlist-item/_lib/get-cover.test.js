import { describe, expect, it } from 'vitest';
import { getCover } from './get-cover.js';

describe('getCover', () => {
  it('builds a cover URL from path, name, and extension', () => {
    expect(
      getCover({ path: '/images/', name: 'cover', extension: '.png' })
    ).toBe('/images/cover.png');
  });

  it('accepts a direct URL or file name', () => {
    expect(getCover({ name: 'https://example.com/cover.webp' })).toBe(
      'https://example.com/cover.webp'
    );
  });

  it('preserves a root path and removes repeated trailing slashes', () => {
    expect(getCover({ path: '/', name: 'cover', extension: 'jpg' })).toBe(
      '/cover.jpg'
    );
    expect(getCover({ path: '/images///', name: 'cover.png' })).toBe(
      '/images/cover.png'
    );
  });

  it.each([undefined, null, {}, { name: '' }, { name: '   ' }])(
    'returns undefined for invalid cover data: %s',
    cover => {
      expect(getCover(cover)).toBeUndefined();
    }
  );
});

