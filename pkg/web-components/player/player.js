import { adoptStyles, html, nothing } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { component, useEffect, useRef, useState } from 'haunted';
import { customEventConjurer } from 'custom-event-conjurer';
import styleComponent from './_style/player.style.js';
import {
  clearMediaSession,
  isMediaSessionOwner,
  syncMediaSession
} from './_lib/setup-media-session.js';
import { isValidTrackIndex } from './_lib/is-valid-track-index.js';
import {
  emptyBackground,
  getBackgroundColor
} from './_lib/get-background-color.js';
import { playerGetArtwork } from '@outbook/player-get-artwork';
import { classMap } from 'lit/directives/class-map.js';
import { Scrollable } from '@outbook/webcomponents-scrollable';
import { Playlist as ComponentPlaylist } from './_lib/playlist/index.js';
import { TrackInfo } from './_lib/track-info/index.js';
import { Controls } from './_lib/controls/index.js';
import { PlayerTimeline } from '@outbook/webcomponents-player-timeline';
import { loadLiterals } from './_i18n/i18n.js';
import _literals from './_i18n/en.json';
import { useLangObserver } from '@outbook/hooks';
import { toBoolean } from './_lib/to-boolean.js';
import { PlayerAudioDecoy } from '@outbook/webcomponents-player-audio-decoy';

function ComponentPlayer(element) {
  const {
    playlist = [],
    playlistAlign: _playlistAlign = 'right',
    showFileExtension: _showFileExtension = 'true',
    showArtwork: _showArtwork = 'true',
    showTrackNumber: _showTrackNumber = 'true'
  } = element;
  const showFileExtension = toBoolean(_showFileExtension);
  const showArtwork = toBoolean(_showArtwork);
  const showTrackNumber = toBoolean(_showTrackNumber);
  const list = {
    showArtwork,
    showTrackNumber,
    showFileExtension
  };
  const mediaId = 'mythical-media-element';
  const listId = 'mythical-list';
  const playlistScrollId = 'mythical-playlist-scroll';
  const playlistAlign = ['left', 'right'].includes(_playlistAlign)
    ? _playlistAlign
    : 'right';

  function getMediaElement() {
    const el = element.shadowRoot.getElementById(mediaId);
    if (!el) {
      console.warn('Media element not found yet');
    }
    return el;
  }

  const currentLang = useLangObserver(element);
  const [literals, setLiterals] = useState(_literals);
  const [indexSelected, setIndexSelected] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [totalTime, setTotalTime] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [prominentColors, setProminentColors] = useState('');
  const [hasProminentColors, setHasProminentColors] = useState(false);
  const [coverUrl, setCoverUrl] = useState(null);
  const [playbackRequestId, setPlaybackRequestId] = useState(0);
  const playbackRequestRef = useRef({
    id: 0,
    started: true,
    removeListeners: null
  });
  const selectedTrackRef = useRef(null);
  const mediaSessionOwner = useRef(Symbol('outbook-player-media-session'));
  const playlistMediaSessionSignature = playlist
    .map(track =>
      [
        track?.file,
        track?.title,
        track?.artist,
        track?.album,
        track?.cover?.path,
        track?.cover?.name,
        track?.cover?.extension
      ].join('\u0000')
    )
    .join('\u0001');

  function setMediaSessionPlaybackState(playbackState) {
    if (
      navigator.mediaSession &&
      isMediaSessionOwner({ owner: mediaSessionOwner.current })
    ) {
      navigator.mediaSession.playbackState = playbackState;
    }
  }

  function cancelPendingInitialPlayback() {
    const request = playbackRequestRef.current;
    request.removeListeners?.();
    playbackRequestRef.current = {
      id: request.id + 1,
      started: true,
      removeListeners: null
    };
    return playbackRequestRef.current.id;
  }

  function requestInitialPlayback() {
    const requestId = cancelPendingInitialPlayback();
    playbackRequestRef.current = {
      id: requestId,
      started: false,
      removeListeners: null
    };
    setPlaybackRequestId(requestId);
  }

  useEffect(() => {
    let isActive = true;

    if (coverUrl) {
      setHasProminentColors(true);

      getBackgroundColor(coverUrl)
        .then(colorString => {
          if (isActive) {
            setProminentColors(colorString);
          }
        })
        .catch(err => {
          console.warn('Color extraction failed', err);
          if (isActive) {
            setHasProminentColors(false);
          }
        });
    } else {
      setHasProminentColors(false);
      setProminentColors(emptyBackground);
    }

    return () => {
      isActive = false;
    };
  }, [coverUrl]);

  useEffect(() => {
    if (element.shadowRoot) {
      adoptStyles(element.shadowRoot, [styleComponent]);
    }
  }, []);

  useEffect(() => {
    if (!Number.isInteger(indexSelected)) {
      return undefined;
    }

    const request = playbackRequestRef.current;
    if (request.id !== playbackRequestId || request.started) {
      return undefined;
    }

    const mediaElement = getMediaElement();
    if (!mediaElement) {
      return undefined;
    }

    const playInitial = () => {
      if (playbackRequestRef.current !== request || request.started) {
        return;
      }

      request.started = true;
      request.removeListeners?.();
      request.removeListeners = null;
      mediaElement.currentTime = 0;
      setCurrentTime(0);
      playAudio(mediaElement);
    };

    if (mediaElement.readyState > 0) {
      playInitial();
      return undefined;
    }

    const removeListeners = () => {
      mediaElement.removeEventListener('loadedmetadata', playInitial);
      mediaElement.removeEventListener('canplay', playInitial);
    };
    request.removeListeners = removeListeners;
    mediaElement.addEventListener('loadedmetadata', playInitial, {
      once: true
    });
    mediaElement.addEventListener('canplay', playInitial, { once: true });

    return () => {
      if (playbackRequestRef.current === request) {
        removeListeners();
        request.removeListeners = null;
      }
    };
  }, [indexSelected, playbackRequestId]);

  useEffect(() => () => cancelPendingInitialPlayback(), []);

  useEffect(() => {
    if (!Number.isInteger(indexSelected)) {
      selectedTrackRef.current = null;
      return;
    }

    const selectedTrack = playlist[indexSelected];
    if (
      !isValidTrackIndex({ index: indexSelected, playlist }) ||
      selectedTrackRef.current?.file !== selectedTrack.file
    ) {
      handleSessionStop();
      return;
    }

    selectedTrackRef.current = selectedTrack;
    setCoverUrl(
      selectedTrack.cover?.name ? playerGetArtwork(selectedTrack.cover) : null
    );
  }, [indexSelected, playlist, playlistMediaSessionSignature]);

  useEffect(() => {
    if (
      indexSelected !== null &&
      (!isValidTrackIndex({ index: indexSelected, playlist }) ||
        selectedTrackRef.current?.file !== playlist[indexSelected].file)
    ) {
      return undefined;
    }

    return syncMediaSession({
      owner: mediaSessionOwner.current,
      index: indexSelected,
      playlist,
      handleAudio: {
        stop: handleAudio.stop,
        play: handleAudio.play,
        pause: handleSessionPause,
        next: handleSessionNext,
        previous: handleSessionPrevious
      }
    });
  }, [indexSelected, playlist, playlistMediaSessionSignature]);

  useEffect(() => {
    let isMounted = true;

    loadLiterals(currentLang).then(data => {
      if (isMounted) {
        setLiterals(data);
      }
    });

    return () => {
      isMounted = false;
    };
  }, [currentLang]);

  function handleSessionPrevious() {
    handleAudio.setTrack({ index: indexSelected - 1, fromControls: true });
  }

  function handleSessionNext() {
    handleAudio.setTrack({ index: indexSelected + 1, fromControls: true });
  }

  function handleSessionPause() {
    cancelPendingInitialPlayback();
    const media = getMediaElement();
    if (!media) {
      return;
    }
    media.pause();
    setIsPlaying(false);
    setMediaSessionPlaybackState('paused');
  }

  async function playAudio(mediaElement) {
    try {
      await mediaElement.play();
    } catch (err) {
      console.error('Playback failed:', err);
      setIsPlaying(false);
      setMediaSessionPlaybackState('paused');
    }
  }

  async function handleSessionPlay() {
    const media = getMediaElement();
    if (!media) {
      return;
    }
    await playAudio(media);
  }

  function handleAudioNativePlay() {
    setIsPlaying(true);
    setMediaSessionPlaybackState('playing');
  }

  function handleAudioNativePause() {
    setIsPlaying(false);
    setMediaSessionPlaybackState('paused');
  }

  function handleAudioNativeError(ev) {
    cancelPendingInitialPlayback();
    console.error('Audio error:', ev.currentTarget?.error);
    setIsPlaying(false);
    setMediaSessionPlaybackState('paused');
  }

  function handleSessionStop() {
    cancelPendingInitialPlayback();
    setMediaSessionPlaybackState('none');

    const media = getMediaElement();

    if (media) {
      media.pause();
      media.currentTime = 0;
    }

    setTotalTime(0);
    setCurrentTime(0);
    setHasProminentColors(false);
    setIsPlaying(false);
    clearMediaSession({ owner: mediaSessionOwner.current });

    setIndexSelected(null);
    selectedTrackRef.current = null;
    setCoverUrl(null);
  }

  function handleScroll({ index }) {
    customEventConjurer({
      name: 'scrollToPlayingItem',
      detail: {
        selectedItem: element.shadowRoot
          .getElementById(listId)
          .querySelector(`[data-playlist-item="${index}"]`)
      },
      bubbles: true
    });
  }

  const handleAudio = {
    next: handleSessionNext,
    previous: handleSessionPrevious,
    setTrack({ index, fromControls = false }) {
      if (!isValidTrackIndex({ index, playlist })) {
        return false;
      }

      const media = getMediaElement();
      if (media) {
        media.pause();
        media.currentTime = 0;
      }
      setTotalTime(0);
      setCurrentTime(0);
      setIndexSelected(index);
      selectedTrackRef.current = playlist[index];
      if (fromControls) {
        handleScroll({ index });
      }

      setCoverUrl(
        playlist[index].cover?.name
          ? playerGetArtwork(playlist[index].cover)
          : null
      );
      requestInitialPlayback();
      return true;
    },
    stop: handleSessionStop,
    play: handleSessionPlay,
    pause: handleSessionPause
  };

  function handleAudioEnd() {
    if (playlist.length - 1 === indexSelected) {
      handleAudio.stop();
    } else {
      handleAudio.setTrack({ index: indexSelected + 1, fromControls: true });
    }
  }

  function handleTimeUpdate(ev) {
    const media = ev.currentTarget;
    setCurrentTime(media.currentTime);
  }

  function handleDurationChange(ev) {
    const duration = ev.currentTarget.duration;
    setTotalTime(Number.isFinite(duration) && duration > 0 ? duration : 0);
  }

  function handleReposition(ev) {
    const newTime = ev.detail.currentTime;
    const media = getMediaElement();
    if (
      !media ||
      !Number.isFinite(totalTime) ||
      totalTime <= 0 ||
      !Number.isFinite(newTime)
    ) {
      return;
    }
    const safeTime = Math.max(0, Math.min(newTime, totalTime));
    media.currentTime = safeTime;
    setCurrentTime(safeTime);
  }

  const mainClasses = classMap({
    player: true,
    [`playlist-align-${playlistAlign}`]: true,
    'has-gradient': hasProminentColors
  });

  return literals
    ? html`
        <div class="${mainClasses}" style="${prominentColors}">
          <div class="player__inner">
            <div class="player__body">
              <div class="player__playlist">
                ${Scrollable({
                  extraClasses: 'scrollable--default',
                  eventScrollToPlayingItem: true,
                  id: playlistScrollId,
                  content: function () {
                    return ComponentPlaylist({
                      playlist,
                      list,
                      indexSelected,
                      isPlaying,
                      handleAudio,
                      listId
                    });
                  }
                })}
              </div>
              <div class="player__track-info">
                ${TrackInfo({
                  indexSelected,
                  track: playlist[indexSelected],
                  literals: literals.trackInfo
                })}
              </div>
            </div>
            <div class="player__timeline" @reposition="${handleReposition}">
              ${PlayerTimeline({
                duration: totalTime,
                currentTime,
                currentItem: playlist[indexSelected],
                lang: currentLang
              })}
            </div>
            <div class="player__controls">
              ${Controls({
                props: { isPlaying, playlist, indexSelected },
                handleAudio,
                literals: literals.controls
              })}
            </div>
          </div>
        </div>
        ${isPlaying ? html`${PlayerAudioDecoy({ mode: 'auto' })}` : nothing}
        ${
          Number.isInteger(indexSelected)
            ? html`
                <audio
                  src="${playlist[indexSelected]?.file}"
                  id="${mediaId}"
                  @ended="${handleAudioEnd}"
                  @timeupdate="${handleTimeUpdate}"
                  @loadedmetadata="${handleDurationChange}"
                  @durationchange="${handleDurationChange}"
                  @play="${handleAudioNativePlay}"
                  @pause="${handleAudioNativePause}"
                  @error="${handleAudioNativeError}"
                ></audio>
              `
            : nothing
        }
      `
    : html`Loading...`;
}

if (!customElements.get('outbook-player')) {
  customElements.define(
    'outbook-player',
    component(ComponentPlayer, {
      observedAttributes: [
        'lang',
        'show-file-extension',
        'show-track-number',
        'show-artwork',
        'playlist-align'
      ],
      useShadowDOM: true
    })
  );
}

export function Player(props) {
  const {
    extraClasses,
    lang = 'en',
    playlist = [],
    showFileExtension = true,
    showArtwork = true,
    showTrackNumber = true,
    playlistAlign = 'right'
  } = props;
  return html`
    <outbook-player
      class="${ifDefined(extraClasses || undefined)}"
      lang="${lang}"
      show-file-extension="${showFileExtension.toString()}"
      show-artwork="${showArtwork.toString()}"
      show-track-number="${showTrackNumber.toString()}"
      playlist-align="${playlistAlign}"
      .playlist="${playlist}"
    ></outbook-player>
  `;
}
