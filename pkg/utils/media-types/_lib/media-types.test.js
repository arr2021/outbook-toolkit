import { describe, test, expect } from 'vitest';
import { mediaTypes } from './media-types.js';

const tests = [
  {
    extension: 'mp3',
    result: 'audio/mp3'
  },
  {
    extension: 'MP4',
    result: 'video/mp4'
  },
  {
    extension: '.WebM',
    result: 'video/webm'
  },
  {
    extension: 'xyz',
    result: 'application/octet-stream'
  }
];

describe('format sizes', () => {
  tests.forEach(item => {
    test(`extension .${item.extension}`, () => {
      expect(mediaTypes(item.extension)).toEqual(item.result);
    });
  });
});
