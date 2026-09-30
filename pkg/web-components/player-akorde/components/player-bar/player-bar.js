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
import styleComponent from './_style/player-bar.style.js';
import { tmplInfo } from '../../_lib/tmpl-info.js';
import { useCoverColors } from '../../_lib/use-cover-colors.js';

function AudioPlayerBar(host) {
  const playerId = host.getAttribute('player-id') || 'default';
  const [player, state] = usePlayer(playerId);
  const currentLang = useLangObserver(host);
  const [literals, setLiterals] = useState(_literals);
  const current = player.current;
  const currentIsActive = !!current && (state.playing || state.currentTime > 0);
  const colorStyles = useCoverColors(current?.artwork);
  const timelineDuration = current ? state.duration : 0;
  const [currentTime, setCurrentTime] = useState(
    current ? state.currentTime : 0
  );

  useEffect(() => {
    let isMounted = true;

    loadLiterals(currentLang)
      .then(data => {
        if (isMounted) {
          setLiterals(data);
        }
      })
      .catch(() => {
        if (isMounted) {
          setLiterals(_literals);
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

  function handleRepeat() {
    player.handleRepeat();
  }

  const mainClasses = classMap({
    'akorde-bar': true,
    'is-expanded': state.expanded,
    'has-gradient': !!colorStyles
  });

  return html`
    <div class="${mainClasses}" part="primary" style="${colorStyles}">
      <div class="akorde-bar__row akorde-bar__row--wrap">
        <div class="akorde-bar__track-info">
          ${tmplInfo({
            name: 'akorde-bar',
            size1x: 96,
            size2x: 192,
            artwork: current?.artwork,
            textItems: currentIsActive
              ? [current.title, current.artist ?? '']
              : [literals.trackInfo.noPlaying]
          })}
        </div>
        <div class="akorde-bar__control-row">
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
          <div class="akorde-bar__row">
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
                    state: state.repeatMode,
                    isDisabled: !current,
                    eventFn: () => handleRepeat()
                  }
                ],
                isPlaying: state.playing
              })}
            </div>
          </div>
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
