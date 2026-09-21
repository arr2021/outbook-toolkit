import { html, nothing } from 'lit';
import { component, useEffect } from 'haunted';
import { usePlayer } from '../../_lib/use-player.js';

function AudioPlayerPanel(host) {
  const playerId = host.getAttribute('player-id') || 'default';
  const [player, state] = usePlayer(playerId);
  const current = player.current;

  useEffect(() => {
    host.toggleAttribute('open', state.expanded);
  }, [state.expanded]);

  return html`
    <style>
      :host {
        display: none;
        width: 100%;
        height: 100%;
        box-sizing: border-box;
      }

      :host([open]) {
        display: block;
      }

      .panel {
        width: 100%;
        height: 100%;
        overflow: auto;
        box-sizing: border-box;
        padding: 20px;
        background: #f5f5f5;
        border-bottom: 1px solid #ccc;
      }

      header {
        display: flex;
        justify-content: space-between;
        gap: 16px;
        align-items: start;
        margin-bottom: 18px;
      }

      .current {
        min-width: 0;
      }

      .artist {
        margin-top: 4px;
        font-size: 14px;
      }

      ol {
        margin: 0;
        padding: 0;
        list-style: none;
      }

      li + li {
        margin-top: 4px;
      }

      .track {
        width: 100%;
        padding: 10px;
        text-align: left;
        border: 1px solid #ccc;
        background: #fff;
        cursor: pointer;
      }

      .track[aria-current='true'] {
        font-weight: 700;
        border-width: 2px;
      }

      button {
        min-height: 36px;
      }
    </style>

    ${
      state.expanded
        ? html`
            <section class="panel" part="secondary">
              <header>
                <div class="current">
                  ${
                    current
                      ? html`
                          <strong>${current.title}</strong>
                          <div class="artist">${current.artist ?? ''}</div>
                        `
                      : html`Sin elemento seleccionado`
                  }
                </div>

                <button type="button" @click=${() => player.closePanel()}>
                  Cerrar
                </button>
              </header>

              <ol>
                ${state.playlist.map(
                  (item, index) => html`
                    <li>
                      <button
                        type="button"
                        class="track"
                        aria-current=${index === state.index ? 'true' : 'false'}
                        @click=${() => player.select(index)}
                      >
                        ${item.title}
                        ${item.artist ? html` — ${item.artist}` : nothing}
                      </button>
                    </li>
                  `
                )}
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
