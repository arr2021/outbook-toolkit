// player-panel.js

import { adoptStyles, html, nothing } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { component, useEffect, useState } from 'haunted';
import { usePlayer } from '../../_lib/use-player.js';
import { useCoverColors } from '../../_lib/use-cover-colors.js';
import { PlayerPlaylistItem } from '@outbook/webcomponents-player-playlist-item';
import { loadLiterals } from './_i18n/i18n.js';
import _literals from './_i18n/en.json';
import { useLangObserver } from '@outbook/hooks';
import { Scrollable } from '@outbook/webcomponents-scrollable';
import { tmplToggle } from '../../_lib/tmpl-toggle.js';
import { tmplInfo } from '../../_lib/tmpl-info.js';
import styleComponent from './_style/player-panel.style.js';

function AudioPlayerPanel(host) {
  const playerId = host.getAttribute('player-id') || 'default';
  const [player, state] = usePlayer(playerId, { trackProgress: false });
  const currentLang = useLangObserver(host);
  const [literals, setLiterals] = useState(_literals);
  const current = player.current;
  const currentIsActive = !!current && (state.playing || state.currentTime > 0);
  const colorStyles = useCoverColors(current?.artwork);
  const innerClasses = classMap({
    'akorde-panel__inner': true,
    'has-gradient': !!colorStyles
  });

  useEffect(() => {
    host.toggleAttribute('open', state.expanded);
  }, [state.expanded]);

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

  function handleClose() {
    player.closePanel();
  }

  return html`
    ${
      state.expanded
        ? html`
            <div class="akorde-panel" part="secondary">
              <div class="${innerClasses}" style="${colorStyles}">
                <div class="akorde-panel__header">
                  ${tmplToggle({
                    eventFn: handleClose,
                    label: literals.closePlaylist,
                    isExpanded: state.expanded,
                    itemClass: 'akorde-panel__toggle'
                  })}
                </div>
                <div class="akorde-panel__body">
                  <div class="akorde-panel__playlist">
                    ${Scrollable({
                      extraClasses: 'scrollable--default',
                      content: () => {
                        return html`
                          <ol class="akorde-panel__playlist-items">
                            ${state.playlist.map((item, index) => {
                              const isCurrent =
                                index === state.index &&
                                (state.playing || state.currentTime > 0);
                              const playState = isCurrent
                                ? state.playing
                                  ? 'playing'
                                  : 'paused'
                                : 'stopped';

                              return html`
                                <li
                                  class="akorde-panel__playlist-item ${isCurrent ? 'is-current' : ''}"
                                >
                                  ${PlayerPlaylistItem({
                                    isCurrent,
                                    playState,
                                    showArtwork: true,
                                    showTrackNumber: true,
                                    showFileExtension: true,
                                    artwork: item.artwork,
                                    trackNumber: item.trackNumber || index + 1,
                                    trackIndex: index,
                                    title: item.title,
                                    artist: item.artist,
                                    album: item.album,
                                    duration: item.duration,
                                    format: item.format,
                                    eventFn: () => player.select(index)
                                  })}
                                </li>
                              `;
                            })}
                          </ol>
                        `;
                      }
                    })}
                  </div>
                  <div class="akorde-panel__track-info">
                    ${tmplInfo({
                      name: 'akorde-panel',
                      size1x: 256,
                      size2x: 512,
                      artwork: current?.artwork,
                      textItems: currentIsActive
                        ? [current.title, current.artist ?? '']
                        : [literals.trackInfo.noPlaying]
                    })}
                  </div>
                </div>
              </div>
            </div>
          `
        : nothing
    }
  `;
}

customElements.define(
  'audio-player-panel',
  component(AudioPlayerPanel, {
    observedAttributes: ['player-id'],
    useShadowDOM: true
  })
);
