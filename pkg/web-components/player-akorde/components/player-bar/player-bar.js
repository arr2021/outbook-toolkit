// player-bar.js

import { adoptStyles, html } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { component, useEffect, useState, useLayoutEffect } from 'haunted';
import { usePlayer } from '../../_lib/use-player.js';
import { tmplToggle } from '../../_lib/tmpl-toggle.js';
import { loadLiterals } from './_i18n/i18n.js';
import _literals from './_i18n/en.json';
import { useLangObserver } from '@outbook/hooks';
import { PlayerTimeline } from '@outbook/webcomponents-player-timeline';
import { PlayerControls } from '@outbook/webcomponents-player-controls';
import { PlayerArtwork } from '@outbook/webcomponents-player-artwork';
import styleComponent from './_style/player-bar.style.js';
import { playerGetArtwork } from '@outbook/player-get-artwork';

function AudioPlayerBar(host) {
  const playerId = host.getAttribute('player-id') || 'default';
  const [player, state] = usePlayer(playerId);
  const currentLang = useLangObserver(host);
  const [literals, setLiterals] = useState(_literals);
  const current = player.current;
  const currentIsActive = !!current && (state.playing || state.currentTime > 0);
  const timelineDuration = current ? state.duration : 0;
  const [currentTime, setCurrentTime] = useState(
    current ? state.currentTime : 0
  );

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

  useEffect(() => {
    if (host.shadowRoot) {
      adoptStyles(host.shadowRoot, [styleComponent]);
    }
  }, []);

  useLayoutEffect(() => {
    setCurrentTime(player.state.currentTime);
  }, [player.state.currentTime]);

  function handleReposition(ev) {
    const newTime = ev.detail.currentTime;
    const media = player.audio;
    const totalDuration = Number.isFinite(state.duration) ? state.duration : 0;
    if (!current || !media || totalDuration <= 0 || !Number.isFinite(newTime)) {
      return;
    }
    const safeTime = Math.max(0, Math.min(newTime, totalDuration));
    media.currentTime = safeTime;
    setCurrentTime(safeTime);
  }

  function handleTogglePanel() {
    player.toggleExpanded();
  }

  const mainClasses = classMap({
    'akorde-bar': true,
    'is-expanded': state.expanded
  });

  return html`
    <div class="${mainClasses}" part="primary">
      <div class="akorde-bar__row">
        <div class="akorde-bar__progress" @reposition=${handleReposition}>
          ${PlayerTimeline({
            duration: timelineDuration,
            currentTime,
            currentItem: current,
            lang: currentLang
          })}
        </div>

        ${tmplToggle({
          eventFn: handleTogglePanel,
          label:
            literals.controls[
              state.expanded ? 'closePlaylist' : 'openPlaylist'
            ],
          isExpanded: state.expanded,
          itemClass: 'akorde-bar__toggle'
        })}
      </div>

      <div class="akorde-bar__row akorde-bar__row--wrap">
        <div class="akorde-bar__track-info">
          ${
            currentIsActive
              ? html`
                  <div class="akorde-bar__artwork">
                    ${PlayerArtwork({
                      src1x: playerGetArtwork({
                        src: current.artwork,
                        size: 96
                      }),
                      src2x: playerGetArtwork({
                        src: current.artwork,
                        size: 192
                      })
                    })}
                  </div>
                  <div class="akorde-bar__track-info-items">
                    <div class="akorde-bar__track-info-text">
                      ${current.title}
                    </div>
                    <div class="akorde-bar__track-info-text">
                      ${current.artist ?? ''}
                    </div>
                  </div>
                `
              : html`
                  <div class="akorde-bar__artwork">${PlayerArtwork({})}</div>
                  <div class="akorde-bar__track-info-items">
                    <div class="akorde-bar__track-info-text">No track</div>
                  </div>
                `
          }
        </div>
        <div class="akorde-bar__controls">
          ${PlayerControls({
            items: [
              {
                id: 'previous',
                isDisabled: !current,
                eventFn: () => player.previous()
              },
              {
                id: 'pause',
                isDisabled: !current,
                eventFn: () => player.togglePlay()
              },
              {
                id: 'play',
                isDisabled: !current,
                eventFn: () => player.togglePlay()
              },
              {
                id: 'next',
                isDisabled: !current,
                eventFn: () => player.next()
              },
              {
                id: 'stop',
                isDisabled: !current,
                eventFn: () => player.stop()
              },
              {
                id: 'shuffle',
                state: state.shuffle ? 'shuffleOff' : 'shuffleOn',
                isDisabled: !current,
                eventFn: () => player.toggleShuffle()
              },
              {
                id: 'repeat',
                state:
                  state.repeatMode === 'one'
                    ? 'repeatOne'
                    : state.repeatMode === 'all'
                      ? 'repeatAll'
                      : 'repeat',
                isDisabled: !current,
                eventFn: () =>
                  state.repeatMode === 'one'
                    ? player.toggleRepeatAll()
                    : state.repeatMode === 'all'
                      ? player.toggleRepeatOff()
                      : player.toggleRepeatOne()
              }
            ],
            isPlaying: state.playing
          })}
        </div>
      </div>
    </div>
  `;
}

customElements.define(
  'audio-player-bar',
  component(AudioPlayerBar, {
    observedAttributes: ['player-id'],
    useShadowDOM: true
  })
);
