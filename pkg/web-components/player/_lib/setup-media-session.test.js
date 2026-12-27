import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  clearMediaSession,
  setupMediaSession,
  syncMediaSession
} from './setup-media-session.js';

const originalMediaSession = navigator.mediaSession;
const originalMediaMetadata = globalThis.MediaMetadata;
const MEDIA_SESSION_ACTIONS = [
  'play',
  'pause',
  'stop',
  'nexttrack',
  'previoustrack'
];

function createMediaSessionSpy() {
  const actionHandlers = new Map();
  return {
    actionHandlers,
    mediaSession: {
      setActionHandler: vi.fn((action, handler) => {
        actionHandlers.set(action, handler);
      })
    }
  };
}

afterEach(() => {
  Object.defineProperty(navigator, 'mediaSession', {
    configurable: true,
    value: originalMediaSession
  });
  globalThis.MediaMetadata = originalMediaMetadata;
});

describe('setupMediaSession', () => {
  it('does not change Media Session for an invalid track selection', () => {
    const { mediaSession } = createMediaSessionSpy();
    Object.defineProperty(navigator, 'mediaSession', {
      configurable: true,
      value: mediaSession
    });

    expect(
      setupMediaSession({
        owner: Symbol('player-owner'),
        index: 0,
        playlist: [{ file: '' }],
        handleAudio: {}
      })
    ).toBe(false);
    expect(mediaSession.setActionHandler).not.toHaveBeenCalled();
    expect(mediaSession.metadata).toBeUndefined();
  });

  it('configures Media Session for a valid track selection', () => {
    const { mediaSession } = createMediaSessionSpy();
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
        owner: Symbol('player-owner'),
        index: 0,
        playlist: [
          {
            file: '/audio/valid.mp3',
            title: 'Valid track',
            artwork: '/images/cover.png',
            cover: { extension: 'png' }
          }
        ],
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
    expect(mediaSession.metadata.artwork).toEqual([
      { src: '/images/cover.png', type: 'image/png' }
    ]);
    expect(mediaSession.setActionHandler).toHaveBeenCalledTimes(5);
  });

  it('only lets the owning player clear Media Session handlers', () => {
    const { actionHandlers, mediaSession } = createMediaSessionSpy();
    const firstOwner = Symbol('first-player');
    const secondOwner = Symbol('second-player');
    const firstHandleAudio = {
      next: vi.fn(),
      previous: vi.fn(),
      play: vi.fn(),
      pause: vi.fn(),
      stop: vi.fn()
    };
    const secondHandleAudio = {
      next: vi.fn(),
      previous: vi.fn(),
      play: vi.fn(),
      pause: vi.fn(),
      stop: vi.fn()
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

    setupMediaSession({
      owner: firstOwner,
      index: 0,
      playlist: [{ file: '/audio/first.mp3', title: 'First track' }],
      handleAudio: firstHandleAudio
    });
    setupMediaSession({
      owner: secondOwner,
      index: 0,
      playlist: [{ file: '/audio/second.mp3', title: 'Second track' }],
      handleAudio: secondHandleAudio
    });

    expect(clearMediaSession({ owner: firstOwner })).toBe(false);
    expect(mediaSession.metadata.title).toBe('Second track');
    expect(actionHandlers.get('play')).toBe(secondHandleAudio.play);

    expect(clearMediaSession({ owner: secondOwner })).toBe(true);
    expect(mediaSession.metadata).toBeNull();
    MEDIA_SESSION_ACTIONS.forEach(action => {
      expect(actionHandlers.get(action)).toBeNull();
    });
  });

  it('returns unmount cleanup that clears the owning player session', () => {
    const { actionHandlers, mediaSession } = createMediaSessionSpy();
    const owner = Symbol('player-owner');
    Object.defineProperty(navigator, 'mediaSession', {
      configurable: true,
      value: mediaSession
    });
    globalThis.MediaMetadata = class MediaMetadata {
      constructor(metadata) {
        Object.assign(this, metadata);
      }
    };

    const cleanup = syncMediaSession({
      owner,
      index: 0,
      playlist: [{ file: '/audio/track.mp3', title: 'Track to clean up' }],
      handleAudio: {
        next: vi.fn(),
        previous: vi.fn(),
        play: vi.fn(),
        pause: vi.fn(),
        stop: vi.fn()
      }
    });

    expect(mediaSession.metadata.title).toBe('Track to clean up');
    expect(mediaSession.metadata.artwork).toEqual([]);

    cleanup();

    expect(clearMediaSession({ owner })).toBe(false);
    expect(mediaSession.metadata).toBeNull();
    MEDIA_SESSION_ACTIONS.forEach(action => {
      expect(actionHandlers.get(action)).toBeNull();
    });
  });
});
