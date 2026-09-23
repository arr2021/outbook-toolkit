import { adoptStyles, html, nothing } from 'lit';
import { component, useEffect, useState } from 'haunted';
import { usePlayer } from '../../_lib/use-player.js';
import { PlayerPlaylistItem } from '@outbook/webcomponents-player-playlist-item';
import { PlayerArtwork } from '@outbook/webcomponents-player-artwork';
import { playerGetArtwork } from '@outbook/player-get-artwork';
import { expand_more } from '@outbook/icons';
import { TypeIcon } from '@outbook/webcomponents-type-icon';
import { isEventClick, isKeyEnterOrKeySpace } from '@outbook/a11y';
import { loadLiterals } from './_i18n/i18n.js';
import { useLangObserver } from '@outbook/hooks';
import { Scrollable } from '@outbook/webcomponents-scrollable';
import _literals from './_i18n/en.json';
import styleComponent from './_style/player-panel.style.js';

function AudioPlayerPanel(host) {
  const playerId = host.getAttribute('player-id') || 'default';
  const [player, state] = usePlayer(playerId);
  const currentLang = useLangObserver(host);
  const [literals, setLiterals] = useState(_literals);
  const current = player.current;
  const currentIsActive = !!current && (state.playing || state.currentTime > 0);

  useEffect(() => {
    host.toggleAttribute('open', state.expanded);
  }, [state.expanded]);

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

  function handleClose(ev) {
    if (isEventClick(ev) || isKeyEnterOrKeySpace(ev)) {
      ev.preventDefault();
      player.closePanel();
    }
  }

  return html`
    ${
      state.expanded
        ? html`
            <div class="akorde-panel" part="secondary">
              <div class="akorde-panel__header">
                <div
                  role="button"
                  tabindex="0"
                  @click=${handleClose}
                  @keydown=${handleClose}
                  aria-label="${literals.closePlaylist}"
                  class="akorde-panel__close"
                >
                  ${TypeIcon({
                    icons: { current: expand_more },
                    icon: 'current',
                    size: 'auto'
                  })}
                </div>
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
                  ${
                    currentIsActive
                      ? html`
                          ${PlayerArtwork({
                            src1x: playerGetArtwork({
                              src: current.artwork,
                              size: 256
                            }),
                            src2x: playerGetArtwork({
                              src: current.artwork,
                              size: 512
                            })
                          })}
                          <strong>${current.title}</strong>
                          <div class="artist">${current.artist ?? ''}</div>
                        `
                      : html`
                          ${PlayerArtwork({})}
                          <strong>${literals.noPlaying}</strong>
                        `
                  }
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
