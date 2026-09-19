import { describe, expect, it } from 'vitest';
import { playerGetArtwork } from './player-get-artwork.js';

describe('playerGetArtwork', () => {
  it('builds a cover URL from path, name, and extension', () => {
    expect(
      playerGetArtwork({ path: '/images/', name: 'cover', extension: '.png' })
    ).toBe('/images/cover.png');
  });

  it('accepts a direct URL or file name', () => {
    expect(playerGetArtwork({ name: 'https://example.com/cover.webp' })).toBe(
      'https://example.com/cover.webp'
    );
  });

  it('preserves a root path and removes repeated trailing slashes', () => {
    expect(
      playerGetArtwork({ path: '/', name: 'cover', extension: 'jpg' })
    ).toBe('/cover.jpg');
    expect(playerGetArtwork({ path: '/images///', name: 'cover.png' })).toBe(
      '/images/cover.png'
    );
  });

  it.each([undefined, null, {}, { name: '' }, { name: '   ' }])(
    'returns undefined for invalid cover data: %s',
    cover => {
      expect(playerGetArtwork(cover)).toBeUndefined();
    }
  );
});
