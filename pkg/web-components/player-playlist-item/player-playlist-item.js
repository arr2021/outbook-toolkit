import { adoptStyles, html, nothing, LitElement } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { getStrings } from './_i18n/i18n.js';
import { TypeIcon } from '@outbook/webcomponents-type-icon';
import { isKeyEnterOrKeySpace, isEventClick } from '@outbook/a11y';
import { ShowCover } from './_lib/show-cover.js';
import { TrackText } from './_lib/track-text.js';
import { BadgeDefault } from '@outbook/webcomponents-badge-default';
import { ItemDuration } from './_lib/item-duration.js';
import { DEFAULT_SIZE, SIZES, SIMPLE_SIZES } from './_lib/constants.js';
import styleComponent from './_style/player-playlist-item.style.js';
import { favorite, segment, explicit, lyrics } from '@outbook/icons';
import { playState as _playStateTmpl } from './_lib/play-state.js';

const LIST_STATE = ['playing', 'paused', 'stopped'];
const LIST_STATE_ACTIVE = ['playing', 'paused'];
const DEFAULT_STATE = 'stopped';

const INDICATORS = {
  favorite: {
    icons: { current: favorite }
  },
  lyrics: {
    icons: { current: lyrics }
  },
  chapters: {
    icons: { current: segment }
  },
  explicit: {
    icons: { current: explicit }
  }
};

class ComponentPlayerPlaylistItem extends LitElement {
  static styles = [styleComponent];

  static properties = {
    playState: { type: String, reflect: true, attribute: 'play-state' },
    isCurrent: { type: Boolean, reflect: true, attribute: 'is-current' },
    showArtwork: { type: Boolean, reflect: true, attribute: 'show-artwork' },
    indicators: { type: Array },
    showTrackNumber: {
      type: Boolean,
      reflect: true,
      attribute: 'show-track-number'
    },
    showFileExtension: {
      type: Boolean,
      reflect: true,
      attribute: 'show-file-extension'
    },
    size: { type: String, reflect: true },
    artwork: { type: String },
    trackNumber: { type: String, attribute: 'track-number' },
    trackIndex: { type: Number, attribute: 'track-index' },
    title: { type: String },
    artist: { type: String },
    album: { type: String },
    duration: { type: Number },
    format: { type: String },
    lang: { type: String }
  };

  createRenderRoot() {
    const renderRoot = this.attachShadow({
      mode: 'open',
      delegatesFocus: true
    });
    adoptStyles(renderRoot, this.constructor.elementStyles);
    return renderRoot;
  }

  constructor() {
    super();
    this.playState = DEFAULT_STATE;
    this.isCurrent = false;
    this.showArtwork = true;
    this.showTrackNumber = true;
    this.showFileExtension = true;
    this.size = DEFAULT_SIZE;
    this.artwork = '';
    this.trackNumber = '';
    this.trackIndex = 0;
    this.title = '';
    this.artist = '';
    this.album = '';
    this.duration = 0;
    this.format = '';
    this.lang = 'en';
    this.indicators = [];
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

  _renderMeta({ indicators, showMeta }) {
    if (!showMeta) return nothing;
    return html`
      <div class="player-playlist__item-group is-last-right">
        ${
          indicators.length
            ? html`
                <div class="group-items--indicators">
                  ${indicators.map(
                    indicator => html`
                      <div class="player-playlist__item-indicator">
                        ${TypeIcon({
                          icon: 'current',
                          icons: INDICATORS[indicator].icons,
                          size: 'XXS'
                        })}
                      </div>
                    `
                  )}
                </div>
              `
            : nothing
        }
        ${
          this.duration || this.showFileExtension
            ? html`
                <div class="group-items--time-format">
                  ${ItemDuration({ duration: this.duration })}
                  ${
                    this.showFileExtension
                      ? BadgeDefault({
                          text: this.format,
                          extraClasses: 'group-items--file-format'
                        })
                      : nothing
                  }
                </div>
              `
            : nothing
        }
      </div>
    `;
  }

  render() {
    const literals = getStrings(this.lang);
    const listSizes = Object.keys(SIZES);
    const playState = LIST_STATE.includes(this.playState)
      ? this.playState
      : DEFAULT_STATE;
    const isSimple = SIMPLE_SIZES.includes(this.size);
    const isPlaying = this.isCurrent && LIST_STATE_ACTIVE.includes(playState);
    const size = listSizes.includes(this.size) ? this.size : DEFAULT_SIZE;
    const indicators = (this.indicators || []).filter(
      indicator => INDICATORS[indicator]
    );
    const showMeta =
      !isSimple &&
      (indicators.length > 0 || this.duration || this.showFileExtension);
    return html`
      <div
        class=${classMap({
          'player-playlist-item': true,
          'is-current': this.isCurrent,
          [`size-${size}`]: true
        })}
        tabindex="0"
        role="button"
        @click="${this._handleButtonInteraction}"
        @keydown="${this._handleButtonInteraction}"
      >
        ${this.showArtwork && this.artwork ? ShowCover({ artwork: this.artwork, size }) : nothing}
        ${_playStateTmpl({ playState, isPlaying, literals })}
        ${
          !isSimple && this.showTrackNumber
            ? html`
                <div
                  class="player-playlist__item-block track-text__item size-small"
                >
                  ${String(this.trackNumber || this.trackIndex + 1).padStart(2, '0')}
                </div>
              `
            : nothing
        }
        <div class="player-playlist__item-block">
          ${TrackText({
            title: this.title,
            artist: this.artist,
            album: this.album
          })}
        </div>
        ${this._renderMeta({ indicators, showMeta })}
      </div>
    `;
  }
}

if (!customElements.get('outbook-playlist-item')) {
  customElements.define('outbook-playlist-item', ComponentPlayerPlaylistItem);
}

export function PlayerPlaylistItem(props = {}) {
  const {
    lang = 'en',
    extraClasses = '',
    eventFn = () => {},
    playState = DEFAULT_STATE,
    isCurrent = false,
    indicators = [],
    showArtwork = true,
    showTrackNumber = true,
    showFileExtension = true,
    size = DEFAULT_SIZE,
    artwork = '',
    trackNumber = '',
    trackIndex = 0,
    title = '',
    artist = '',
    album = '',
    duration = 0,
    format = ''
  } = props;

  return html`
    <outbook-playlist-item
      lang="${lang}"
      play-state="${playState}"
      .isCurrent=${isCurrent}
      .showArtwork=${showArtwork}
      .showTrackNumber=${showTrackNumber}
      .showFileExtension=${showFileExtension}
      .indicators="${indicators}"
      size="${size}"
      artwork="${artwork}"
      track-number="${trackNumber}"
      track-index="${trackIndex}"
      title="${title}"
      artist="${artist}"
      album="${album}"
      duration="${duration}"
      format="${format}"
      class="${extraClasses}"
      @playlist-item-action="${eventFn}"
    ></outbook-playlist-item>
  `;
}
