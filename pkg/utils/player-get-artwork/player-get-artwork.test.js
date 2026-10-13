import { describe, expect, it } from 'vitest';
import { playerGetArtwork } from './player-get-artwork.js';

describe('playerGetArtwork', () => {
  it('replaces [size] and [density] placeholders', () => {
    expect(
      playerGetArtwork({
        artwork: '/path/of/images/[size]/[density]/image.jpg',
        size: 512,
        density: '1x'
      })
    ).toBe('/path/of/images/512/1x/image.jpg');
  });

  it('replaces every occurrence of a placeholder', () => {
    expect(
      playerGetArtwork({
        artwork: '/[size]/[size]/[density].png',
        size: 256,
        density: '2x'
      })
    ).toBe('/256/256/2x.png');
  });

  it('keeps artwork without placeholders unchanged', () => {
    expect(
      playerGetArtwork({ artwork: 'https://example.com/cover.webp' })
    ).toBe('https://example.com/cover.webp');
  });

  it('returns undefined when a placeholder has no value', () => {
    expect(
      playerGetArtwork({
        artwork: '/images/[size]/[density]/image.jpg',
        size: 512
      })
    ).toBeUndefined();
  });

  it.each([undefined, null, {}, { artwork: '' }, { artwork: '   ' }])(
    'returns undefined for invalid artwork data: %s',
    data => {
      expect(playerGetArtwork(data)).toBeUndefined();
    }
  );
});
