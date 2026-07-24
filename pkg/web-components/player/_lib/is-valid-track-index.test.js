import { describe, expect, it } from 'vitest';
import { isValidTrackIndex } from './is-valid-track-index.js';

const playlist = [{ file: '/audio/valid.mp3' }, { file: '/audio/other.mp3' }];

describe('isValidTrackIndex', () => {
  it('accepts an in-range integer for a track with an audio file', () => {
    expect(isValidTrackIndex({ index: 1, playlist })).toBe(true);
  });

  it.each([-1, 2, 0.5, '0', NaN])('rejects an invalid index: %s', index => {
    expect(isValidTrackIndex({ index, playlist })).toBe(false);
  });

  it.each([undefined, null, '', '   ', 42])(
    'rejects a track without a valid audio file: %s',
    file => {
      expect(isValidTrackIndex({ index: 0, playlist: [{ file }] })).toBe(false);
    }
  );
});
