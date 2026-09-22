import { adoptStyles, html, nothing } from 'lit';
import { component, useEffect, useState } from 'haunted';
import { usePlayer } from '../../_lib/use-player.js';
import { PlayerPlaylistItem } from '@outbook/webcomponents-player-playlist-item';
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
            <section class="panel" part="secondary">
              <header>
                <div class="current">
                  ${
                    currentIsActive
                      ? html`
                          <strong>${current.title}</strong>
                          <div class="artist">${current.artist ?? ''}</div>
                        `
                      : html`${literals.noPlaying}`
                  }
                </div>

                <button type="button" @click=${() => player.closePanel()}>
                  Cerrar
                </button>
              </header>

              <ol>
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
                    <li>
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
            </section>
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
