import { afterEach, describe, expect, it, vi } from 'vitest';
import { setupMediaSession } from './setup-media-session.js';

const originalMediaSession = navigator.mediaSession;
const originalMediaMetadata = globalThis.MediaMetadata;

afterEach(() => {
  Object.defineProperty(navigator, 'mediaSession', {
    configurable: true,
    value: originalMediaSession
  });
  globalThis.MediaMetadata = originalMediaMetadata;
});

describe('setupMediaSession', () => {
  it('does not change Media Session for an invalid track selection', () => {
    const mediaSession = {
      setActionHandler: vi.fn()
    };
    Object.defineProperty(navigator, 'mediaSession', {
      configurable: true,
      value: mediaSession
    });

    expect(
      setupMediaSession({
        index: 0,
        playlist: [{ file: '' }],
        handleAudio: {}
      })
    ).toBe(false);
    expect(mediaSession.setActionHandler).not.toHaveBeenCalled();
    expect(mediaSession.metadata).toBeUndefined();
  });

  it('configures Media Session for a valid track selection', () => {
    const mediaSession = {
      setActionHandler: vi.fn()
    };
    Object.defineProperty(navigator, 'mediaSession', {
      configurable: true,
      value: mediaSession
    });
    globalThis.MediaMetadata = class MediaMetadata {
      constructor(metadata) {
        Object.assign(this, metadata);
      }
    };

    expect(
      setupMediaSession({
        index: 0,
        playlist: [{ file: '/audio/valid.mp3', title: 'Valid track' }],
        handleAudio: {
          next: vi.fn(),
          previous: vi.fn(),
          play: vi.fn(),
          pause: vi.fn(),
          stop: vi.fn()
        }
      })
    ).toBe(true);
    expect(mediaSession.metadata.title).toBe('Valid track');
    expect(mediaSession.setActionHandler).toHaveBeenCalledTimes(5);
  });
});
