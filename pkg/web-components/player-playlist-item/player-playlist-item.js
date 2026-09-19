import { html, nothing, LitElement } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
//import { loadLiterals } from './_i18n/i18n.js';
//import _literals from './_i18n/en.json';
import { TypeIcon } from '@outbook/webcomponents-type-icon';
import { isKeyEnterOrKeySpace, isEventClick } from '@outbook/a11y';
import { play_arrow, pause } from '@outbook/icons';
import { ShowCover } from './_lib/show-cover.js';
import { TrackText } from './_lib/track-text.js';
import { BadgeFileExtension } from '@outbook/webcomponents-badge-file-extension';
import { ItemDuration } from './_lib/item-duration.js';
import styleComponent from './_style/player-playlist-item.style.js';

const LIST_STATE = ['playing', 'paused', 'stopped'];
const LIST_STATE_ACTIVE = ['playing', 'paused'];
const DEFAULT_STATE = 'stopped';

class ComponentPlayerPlaylistItem extends LitElement {
  static styles = [styleComponent];

  static properties = {
    playState: { type: String },
    isCurrent: { type: Boolean },
    showArtwork: { type: Boolean },
    showTrackNumber: { type: Boolean },
    showFileExtension: { type: Boolean },
    artwork: { type: String },
    trackNumber: { type: String },
    trackIndex: { type: Number },
    title: { type: String },
    artist: { type: String },
    album: { type: String },
    duration: { type: Number },
    format: { type: String },
    lang: { type: String }
  };

  constructor() {
    super();
  }

  _handleButtonInteraction(ev) {
    if (isEventClick(ev) || isKeyEnterOrKeySpace(ev)) {
      ev.preventDefault();
      this.dispatchEvent(
        new CustomEvent('playlist-item-action', {
          bubbles: true,
          composed: true,
          detail: { originalEvent: ev }
        })
      );
    }
  }

  render() {
    const {
      playState: _playState = DEFAULT_STATE,
      isCurrent = false,
      showArtwork = true,
      showTrackNumber = true,
      showFileExtension = true,
      artwork = '',
      trackNumber = '',
      trackIndex = 0,
      title = '',
      artist = '',
      album = '',
      duration = 0,
      format = ''
    } = this.props;
    const playState = LIST_STATE.includes(_playState)
      ? _playState
      : DEFAULT_STATE;
    const isPlaying = isCurrent && LIST_STATE_ACTIVE.includes(playState);
    return html`
      <div
        class=${classMap({
          'player-playlist-item': true,
          'is-current': isCurrent
        })}
        tabindex="0"
        role="button"
        @click="${this._handleButtonInteraction}"
        @keydown="${this._handleButtonInteraction}"
      >
        ${showArtwork && artwork ? ShowCover({ cover: artwork }) : nothing}
        ${
          isCurrent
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
          showTrackNumber
            ? html`
                <div
                  class="player-playlist__item-block track-text__item size-small"
                >
                  ${trackNumber || trackIndex + 1}
                </div>
              `
            : nothing
        }
        <div class="player-playlist__item-block">
          ${TrackText({
            title,
            artist,
            album
          })}
        </div>
        ${
          duration || showFileExtension
            ? html`
                <div class="player-playlist__item-group is-last-right">
                  ${ItemDuration({ duration })}
                  ${
                    showFileExtension
                      ? html`
                          <div class="player-playlist__item-block">
                            ${BadgeFileExtension({ text: format })}
                          </div>
                        `
                      : nothing
                  }
                </div>
              `
            : nothing
        }
      </div>
    `;
  }
}

if (!customElements.get('outbook-playlist-item')) {
  customElements.define('outbook-playlist-item', ComponentPlayerPlaylistItem);
}

export function PlayerPlaylistItem(props) {
  const { lang = 'en', extraClasses, eventFn = () => {} } = props;
  return html`
    <outbook-playlist-item
      lang="${lang}"
      class="${extraClasses}"
      .props="${props}"
      @playlist-item-action="${eventFn}"
    ></outbook-playlist-item>
  `;
}
