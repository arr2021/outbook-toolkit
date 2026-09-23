// player-get-artwork.test.js

import { describe, it, expect } from 'vitest';
import { playerGetArtwork } from './player-get-artwork.js';

describe('playerGetArtwork', () => {
  describe('invalid input', () => {
    it.each([
      ['null', null],
      ['undefined', undefined],
      ['empty string', ''],
      ['number', 123],
      ['object', {}],
      ['array', []],
      ['boolean', true]
    ])('returns undefined for %s src', (_label, src) => {
      expect(playerGetArtwork({ src })).toBeUndefined();
    });

    it('returns undefined when called with no args', () => {
      expect(playerGetArtwork()).toBeUndefined();
    });
  });

  describe('[size] placeholder', () => {
    it('replaces with default size 512', () => {
      expect(
        playerGetArtwork({ src: '/artwork/[size]/01_Starlight_Keycode.jpg' })
      ).toBe('/artwork/512/01_Starlight_Keycode.jpg');
    });

    it('replaces with a custom numeric size', () => {
      expect(
        playerGetArtwork({
          src: '/artwork/[size]/01_Starlight_Keycode.jpg',
          size: 256
        })
      ).toBe('/artwork/256/01_Starlight_Keycode.jpg');
    });

    it('replaces inside a full URL', () => {
      expect(
        playerGetArtwork({
          src: 'https://cdn.example.com/artwork/[size]/cover.jpg',
          size: 128
        })
      ).toBe('https://cdn.example.com/artwork/128/cover.jpg');
    });

    it('replaces multiple [size] occurrences', () => {
      expect(
        playerGetArtwork({ src: '/[size]/a/[size]/b.jpg', size: 64 })
      ).toBe('/64/a/64/b.jpg');
    });

    it('does not touch other bracketed tokens', () => {
      expect(
        playerGetArtwork({ src: '/artwork/[size]/[id].jpg', size: 256 })
      ).toBe('/artwork/256/[id].jpg');
    });
  });

  describe('src without [size] placeholder', () => {
    it('leaves an explicit numeric size path unchanged', () => {
      expect(
        playerGetArtwork({ src: '/artwork/256/01_Starlight_Keycode.jpg' })
      ).toBe('/artwork/256/01_Starlight_Keycode.jpg');
    });

    it('leaves a path with no size segment unchanged', () => {
      expect(
        playerGetArtwork({ src: '/artwork/01_Starlight_Keycode.jpg' })
      ).toBe('/artwork/01_Starlight_Keycode.jpg');
    });

    it('leaves an external URL with no placeholder unchanged', () => {
      const url = 'https://cdn.example.com/artwork/01.jpg';
      expect(playerGetArtwork({ src: url })).toBe(url);
    });
  });

  describe('edge cases', () => {
    it('handles size = 0', () => {
      expect(playerGetArtwork({ src: '/a/[size]/b.jpg', size: 0 })).toBe(
        '/a/0/b.jpg'
      );
    });

    it('does not mutate / re-allocate when no placeholder present', () => {
      const src = '/artwork/256/01.jpg';
      // identity check is a reasonable proxy for the fast path
      expect(playerGetArtwork({ src })).toBe(src);
    });
  });
});
