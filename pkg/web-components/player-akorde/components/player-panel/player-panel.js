import { adoptStyles, html, nothing } from 'lit';
import { component, useEffect, useState } from 'haunted';
import { usePlayer } from '../../_lib/use-player.js';
import { PlayerPlaylistItem } from '@outbook/webcomponents-player-playlist-item';
import { PlayerArtwork } from '@outbook/webcomponents-player-artwork';
import { expand_more } from '@outbook/icons';
import { TypeIcon } from '@outbook/webcomponents-type-icon';
import { loadLiterals } from './_i18n/i18n.js';
import { useLangObserver } from '@outbook/hooks';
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

  return html`
    ${
      state.expanded
        ? html`
            <div class="akorde-panel" part="secondary">
              <button
                type="button"
                @click=${() => player.closePanel()}
                aria-label="${literals.closePlaylist}"
                class="akorde-panel__close"
              >
                ${TypeIcon({
                  icons: { current: expand_more },
                  icon: 'current',
                  size: 'auto'
                })}
              </button>
              <div class="akorde-panel__body">
                <ol class="akorde-panel__playlist">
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
                <div class="akorde-panel__track-info">
                  ${
                    currentIsActive
                      ? html`
                          ${PlayerArtwork({
                            src1x: current?.artwork?.src1x,
                            src2x: current?.artwork?.src2x
                          })}
                          <strong>${current.title}</strong>
                          <div class="artist">${current.artist ?? ''}</div>
                        `
                      : html`${literals.noPlaying}`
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
