// player-bar.js

import { adoptStyles, html } from 'lit';
import { component, useEffect, useState, useLayoutEffect } from 'haunted';
import { usePlayer } from '../../_lib/use-player.js';
import { tmplToggle } from '../../_lib/tmpl-toggle.js';
import { loadLiterals } from './_i18n/i18n.js';
import _literals from './_i18n/en.json';
import { useLangObserver } from '@outbook/hooks';
import { PlayerTimeline } from '@outbook/webcomponents-player-timeline';
import styleComponent from './_style/player-bar.style.js';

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

  return html`
    <style>
      :host {
        display: block;
        width: 100%;
        box-sizing: border-box;
      }

      .player {
        min-height: 72px;
        display: grid;
        grid-template-columns:
          auto auto auto auto auto auto auto minmax(0, 1fr) minmax(140px, 260px)
          auto;
        align-items: center;
        gap: 8px;
        box-sizing: border-box;
        padding: 10px 12px;
        border-top: 1px solid #ccc;
        background: #fff;
      }

      .current {
        min-width: 0;
      }

      .title,
      .artist {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .artist,
      .time {
        font-size: 12px;
      }

      .progress {
      }

      button {
        min-height: 36px;
        cursor: pointer;
      }

      button.is-active {
        background: #efefef;
        border-color: #666;
        font-weight: 700;
      }

      input[type='range'] {
        width: 100%;
      }

      @media (max-width: 700px) {
        .player {
          grid-template-columns: auto auto auto auto auto minmax(0, 1fr) auto;
        }

        .progress {
          display: none;
        }
      }
    </style>

    <div class="player" part="primary">
      <button
        type="button"
        @click=${() => player.previous()}
        ?disabled=${!current}
        aria-label="Anterior"
      >
        ◀
      </button>

      <button
        type="button"
        @click=${() => player.togglePlay()}
        ?disabled=${!current}
      >
        ${state.playing ? 'Pause' : 'Play'}
      </button>

      <button
        type="button"
        @click=${() => player.next()}
        ?disabled=${!current}
        aria-label="Siguiente"
      >
        ▶
      </button>

      <button
        type="button"
        @click=${() => player.stop()}
        ?disabled=${!current}
        aria-label="Detener"
        title="Detener"
      >
        ■
      </button>

      <button
        type="button"
        class=${state.shuffle ? 'is-active' : ''}
        @click=${() => player.toggleShuffle()}
        ?disabled=${!current}
        aria-label=${state.shuffle ? 'Desactivar aleatorio' : 'Activar aleatorio'}
        aria-pressed=${String(state.shuffle)}
        title="Aleatorio"
      >
        ⇄
      </button>

      <button
        type="button"
        class=${state.repeatMode === 'one' ? 'is-active' : ''}
        @click=${() => player.toggleRepeatOne()}
        ?disabled=${!current}
        aria-label=${state.repeatMode === 'one' ? 'Desactivar repetición de una' : 'Activar repetición de una'}
        aria-pressed=${String(state.repeatMode === 'one')}
        title="Repetir una"
      >
        ↻1
      </button>

      <button
        type="button"
        class=${state.repeatMode === 'all' ? 'is-active' : ''}
        @click=${() => player.toggleRepeatAll()}
        ?disabled=${!current}
        aria-label=${state.repeatMode === 'all' ? 'Desactivar repetición total' : 'Activar repetición total'}
        aria-pressed=${String(state.repeatMode === 'all')}
        title="Repetir todas"
      >
        ↻
      </button>

      ${
        !state.expanded && currentIsActive
          ? html`
              <div class="current">
                <div class="title">${current.title}</div>
                <div class="artist">${current.artist ?? ''}</div>
              </div>
            `
          : html`<div></div>`
      }
      <div class="progress" @reposition=${handleReposition}>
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
          literals.controls[state.expanded ? 'closePlaylist' : 'openPlaylist'],
        isExpanded: state.expanded,
        itemClass: 'akorde-bar__toggle'
      })}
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
