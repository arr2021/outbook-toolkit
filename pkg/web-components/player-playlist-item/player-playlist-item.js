import { adoptStyles, html, nothing, LitElement } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { component, useState, useMemo, useEffect } from 'haunted';
import { readable as formatTime } from '@outbook/format-time';
import { a11yTime } from './_lib/a11y-time.js';
import { loadLiterals } from './_i18n/i18n.js';
import _literals from './_i18n/en.json';
import { useLangObserver } from '@outbook/hooks';
import { TypeIcon } from '@outbook/webcomponents-type-icon';
import { play_arrow, pause } from '@outbook/icons';
import { ShowCover } from './_lib/show-cover.js';
import { TrackText } from './_lib/track-text.js';
import styleComponent from './_style/player-playlist-item.style.js';

const LIST_STATE = ['playing', 'paused', 'stopped'];
const LIST_STATE_ACTIVE = ['playing', 'paused'];
const DEFAULT_STATE = 'stopped';

class ComponentPlayerPlaylistItem extends LitElement {
  static styles = [styleComponent];

  static properties = {
    artwork: { type: String },
    duration: { type: Number },
    playState: { type: String, attribute: 'play-state' },
    trackNumber: { type: String, attribute: 'track-number' },
    trackIndex: { type: Number, attribute: 'track-index' },
    lang: { type: String },
    isCurrent: {
      type: Boolean,
      attribute: 'is-playing',
      reflect: true,
      converter: {
        fromAttribute(value) {
          if (value === null) return false;
          return value.toLowerCase() !== 'false';
        }
      }
    },
    showArtwork: {
      type: Boolean,
      attribute: 'show-artwork',
      reflect: true,
      converter: {
        fromAttribute(value) {
          if (value === null) return false;
          return value.toLowerCase() !== 'false';
        }
      }
    },
    showTrackNumber: {
      type: Boolean,
      attribute: 'show-track-number',
      reflect: true,
      converter: {
        fromAttribute(value) {
          if (value === null) return false;
          return value.toLowerCase() !== 'false';
        }
      }
    }
  };

  constructor() {
    super();
  }

  render() {
    const playState = LIST_STATE.includes(this.playState)
      ? this.playState
      : DEFAULT_STATE;
    const isPlaying = this.isCurrent && LIST_STATE_ACTIVE.includes(playState);
    return html`
      <div class="player-playlist-item" tabindex="0" role="button">
        ${this.showArtwork && this.artwork ? ShowCover({ cover: this.artwork }) : nothing}
        ${
          this.isCurrent
            ? html`
                <div
                  class="player-playlist__item-block player-playlist__item-playing-icon"
                >
                  ${TypeIcon({
                    icon: isPlaying ? 'play_arrow' : 'pause',
                    icons: { play_arrow, pause },
                    extraClasses: 'player-playlist__item-playing-icon-inner'
                  })}
                </div>
              `
            : nothing
        }
        ${
          this.showTrackNumber
            ? html`
                <div
                  class="player-playlist__item-block track-text__item size-small"
                >
                  ${this.trackNumber || this.trackIndex + 1}
                </div>
              `
            : nothing
        }
        <div class="player-playlist__item-block">
          ${TrackText({
            title: item.title,
            artist: item.artist,
            album: item.album
          })}
        </div>
      </div>
    `;
  }
}

if (!customElements.get('outbook-player-playlist-item')) {
  customElements.define(
    'outbook-player-playlist-item',
    component(ComponentPlayerPlaylistItem, {
      observedAttributes: [
        'lang',
        'play-state',
        'is-current',
        'duration',
        'show-artwork',
        'show-track-number',
        'artwork',
        'track-number',
        'track-index'
      ],
      useShadowDOM: true
    })
  );
}

export function PlayerPlaylistItem(props) {
  const {
    duration,
    lang = 'en',
    extraClasses,
    showArtwork = true,
    showTrackNumber = true,
    artwork = '',
    isCurrent = false,
    playState = DEFAULT_STATE,
    trackNumber = '',
    trackIndex
  } = props;
  return html`
    <outbook-player-playlist-item
      duration=${duration}
      lang="${lang}"
      class="${extraClasses}"
      track-number="${ifDefined(trackNumber)}"
      track-index="${ifDefined(trackIndex)}"
      .show-artwork="${Boolean(showArtwork)}"
      .show-track-number="${Boolean(showTrackNumber)}"
      .is-current="${Boolean(isCurrent)}"
      play-state="${playState}"
      artwork="${artwork}"
      .props="${props}"
    ></outbook-player-playlist-item>
  `;
}
