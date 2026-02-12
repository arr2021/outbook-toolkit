import { adoptStyles, html, nothing } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { component, useEffect, useState } from 'haunted';
import { customEventConjurer } from 'custom-event-conjurer';
import styleComponent from './_style/player.style.js';
import { setupMediaSession } from './_lib/setup-media-session.js';
import { emptyBackground, getBackgroundColor } from './_lib/background.js';
import { getCover } from './_lib/get-cover.js';
import { classMap } from 'lit/directives/class-map.js';
import { Scrollable } from '@outbook/webcomponents-scrollable';
import { Playlist as ComponentPlaylist } from './_lib/playlist/index.js';
import { TrackInfo } from './_lib/track-info/index.js';
import { Controls } from './_lib/controls/index.js';
import { Timeline } from './_lib/timeline/index.js';
import { readable as formatTime } from 'mystic-format-time';
import { loadLiterals } from './_i18n/i18n.js';
import _literals from './_i18n/en.json' with { type: 'json' };
import { useLangObserver } from '@outbook/hooks';

function ComponentPlayer(element) {
  const { playlist = [], list } = element;
  const mediaId = 'mythical-media-element';
  const listId = 'mythical-list';
  const playlistScrollId = 'mythical-playlist-scroll';
  const timelineUniqueId = 'mythical-timeline';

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
  const [prominentColors, setProminentColors] = useState('');
  const [hasProminentColors, setHasProminentColors] = useState(false);
  const [coverUrl, setCoverUrl] = useState(null);

  useEffect(() => {
    let isActive = true; // 1. Flag to track if component is alive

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
    if (navigator.mediaSession && indexSelected !== null) {
      setupMediaSession({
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
    } else if (navigator.mediaSession) {
      navigator.mediaSession.metadata = null;
    }
  }, [indexSelected]);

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
    getMediaElement().pause();
    if (navigator.mediaSession) {
      navigator.mediaSession.playbackState = 'paused';
    }
    setIsPlaying(false);
  }

  function handleSessionPlay() {
    getMediaElement().play();
    setIsPlaying(true);
    if (navigator.mediaSession) {
      navigator.mediaSession.playbackState = 'playing';
    }
  }

  function handleSessionStop() {
    if (navigator.mediaSession) {
      navigator.mediaSession.playbackState = 'none';
    }

    const media = getMediaElement();

    if (media) {
      media.pause();
      media.currentTime = 0;
    }

    setTotalTime(0);
    setHasProminentColors(false);

    if (navigator.mediaSession) {
      navigator.mediaSession.metadata = null;
    }

    setIndexSelected(null);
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
      setIndexSelected(index);
      if (fromControls) {
        handleScroll({ index });
      }

      if (playlist[index]?.cover?.name) {
        setCoverUrl(getCover(playlist[index]?.cover));
      } else {
        setCoverUrl(null);
      }
      setTimeout(() => {
        this.playInitial();
      }, 100);
    },
    stop: handleSessionStop,
    play: handleSessionPlay,
    playInitial() {
      const mediaElement = getMediaElement();
      if (!mediaElement) {
        console.warn('Audio element not ready yet, retrying...');
        setTimeout(() => this.playInitial(), 50);
        return;
      }
      mediaElement.currentTime = 0;

      mediaElement
        .play()
        .then(function () {
          setTotalTime(mediaElement.duration);
          if (navigator.mediaSession) {
            navigator.mediaSession.playbackState = 'playing';
          }
          setIsPlaying(true);
        })
        .catch(err => console.error('Autoplay blocked:', err));
    },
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
    const currentSecs = media.currentTime;
    const duration = media.duration || totalTime; // fallback to state totalTime

    const bar = element.shadowRoot.getElementById(`bar-${timelineUniqueId}`);
    const txt = element.shadowRoot.getElementById(`txt-${timelineUniqueId}`);

    if (bar && duration > 0) {
      const percent = (currentSecs / duration) * 100;
      bar.style.width = `${percent}%`;
    }

    if (txt) {
      txt.textContent = formatTime(currentSecs);
    }
  }

  const mainClasses = classMap({
    'mythical-player': true,
    'root-container': true,
    'has-gradient': hasProminentColors
  });

  return literals
    ? html`
        <div class="${mainClasses}" style="${prominentColors}">
          <div class="mythical-player__inner">
            <div class="mythical-player__body">
              <div class="mythical-player__playlist">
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
              <div class="mythical-player__track-info">
                ${TrackInfo({
                  indexSelected,
                  track: playlist[indexSelected],
                  literals: literals.trackInfo
                })}
              </div>
            </div>
            <div class="mythical-player__timeline">
              ${Timeline({
                totalTime,
                currentTime: 0,
                getMediaElement,
                id: timelineUniqueId
              })}
            </div>
            <div class="mythical-player__controls">
              ${Controls({
                props: { isPlaying, playlist, indexSelected },
                handleAudio,
                literals: literals.controls
              })}
            </div>
          </div>
        </div>
        ${Number.isInteger(indexSelected)
          ? html`
              <audio
                src="${playlist[indexSelected]?.file}"
                id="${mediaId}"
                @ended="${handleAudioEnd}"
                @timeupdate="${handleTimeUpdate}"
              ></audio>
            `
          : nothing}
      `
    : html`Loading...`;
}

if (!customElements.get('outbook-player')) {
  customElements.define(
    'outbook-player',
    component(ComponentPlayer, {
      observedAttributes: ['lang'],
      useShadowDOM: true
    })
  );
}

export function Player(props) {
  const { extraClasses, lang = 'en', playlist = [] } = props;
  return html`
    <outbook-player
      class="${ifDefined(extraClasses || undefined)}"
      lang="${lang}"
      .playlist="${playlist}"
    ></outbook-player>
  `;
}
