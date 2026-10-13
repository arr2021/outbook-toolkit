import { playerGetArtwork } from '@outbook/player-get-artwork';
import { isValidTrackIndex } from './is-valid-track-index.js';

const MEDIA_SESSION_ACTIONS = [
  'play',
  'pause',
  'stop',
  'nexttrack',
  'previoustrack'
];
let mediaSessionOwner = null;

function getMediaSession() {
  return navigator.mediaSession || null;
}

export function isMediaSessionOwner({ owner }) {
  return owner !== null && owner !== undefined && mediaSessionOwner === owner;
}

export function clearMediaSession({ owner }) {
  const mediaSession = getMediaSession();
  if (!mediaSession || !isMediaSessionOwner({ owner })) {
    return false;
  }

  mediaSession.metadata = null;
  MEDIA_SESSION_ACTIONS.forEach(action => {
    mediaSession.setActionHandler(action, null);
  });
  mediaSessionOwner = null;
  return true;
}

export function setupMediaSession({ owner, index, playlist, handleAudio }) {
  const mediaSession = getMediaSession();
  if (!mediaSession || owner === null || owner === undefined) {
    return false;
  }

  if (!isValidTrackIndex({ index, playlist })) {
    return false;
  }

  mediaSessionOwner = owner;
  const metadata = playlist[index];
  const coverUrl = playerGetArtwork({
    artwork: metadata.artwork,
    size: 512,
    density: '1x'
  });
  const extension = metadata.cover?.extension?.toLowerCase().replace(/^\./, '');
  const subtype = { jpg: 'jpeg', svg: 'svg+xml' }[extension] || extension;
  const type = subtype ? `image/${subtype}` : undefined;
  mediaSession.metadata = new MediaMetadata({
    title: metadata.title,
    artist: metadata.artist,
    album: metadata.album,
    artwork: coverUrl ? [{ src: coverUrl, ...(type ? { type } : {}) }] : []
  });
  mediaSession.setActionHandler(
    'nexttrack',
    index < playlist.length - 1 ? handleAudio.next : null
  );
  mediaSession.setActionHandler(
    'previoustrack',
    index > 0 ? handleAudio.previous : null
  );
  mediaSession.setActionHandler('play', handleAudio.play);
  mediaSession.setActionHandler('pause', handleAudio.pause);
  mediaSession.setActionHandler('stop', handleAudio.stop);
  return true;
}

export function syncMediaSession({ owner, index, playlist, handleAudio }) {
  if (!getMediaSession()) {
    return () => {};
  }

  if (index !== null) {
    setupMediaSession({ owner, index, playlist, handleAudio });
  } else {
    clearMediaSession({ owner });
  }

  return () => {
    clearMediaSession({ owner });
  };
}
