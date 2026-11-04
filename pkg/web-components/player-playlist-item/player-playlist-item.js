import { adoptStyles, html, nothing, LitElement } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { getStrings } from './_i18n/i18n.js';
import { TypeIcon } from '@outbook/webcomponents-type-icon';
import { isKeyEnterOrKeySpace, isEventClick } from '@outbook/a11y';
import { play_arrow, pause } from '@outbook/icons';
import { ShowCover } from './_lib/show-cover.js';
import { TrackText } from './_lib/track-text.js';
import { BadgeFileExtension } from '@outbook/webcomponents-badge-file-extension';
import { ItemDuration } from './_lib/item-duration.js';
import { DEFAULT_SIZE, SIZES } from './_lib/constants.js';
import styleComponent from './_style/player-playlist-item.style.js';
import { favorite, segment, explicit, lyrics } from '@outbook/icons';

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

  render() {
    const literals = getStrings(this.lang);
    const listSizes = Object.keys(SIZES);
    const playState = LIST_STATE.includes(this.playState)
      ? this.playState
      : DEFAULT_STATE;
    const isPlaying = this.isCurrent && LIST_STATE_ACTIVE.includes(playState);
    const size = listSizes.includes(this.size) ? this.size : DEFAULT_SIZE;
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
        ${
          isPlaying
            ? html`
                <div
                  class="player-playlist__item-block player-playlist__item-playing-icon"
                >
                  ${TypeIcon({
                    icon:
                      playState === 'playing'
                        ? 'play_arrow'
                        : playState === 'paused'
                          ? 'pause'
                          : '',
                    icons: { play_arrow, pause },
                    extraClasses: 'player-playlist__item-playing-icon-inner'
                  })}
                  <span class="sr-only">
                    ${
                      playState === 'playing'
                        ? literals.statusPlaying
                        : playState === 'paused'
                          ? literals.statusPaused
                          : ''
                    }
                  </span>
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
            title: this.title,
            artist: this.artist,
            album: this.album
          })}
        </div>
        ${
          this.indicators.length || this.duration || this.showFileExtension
            ? html`
                <div class="player-playlist__item-group is-last-right">
                  ${
                    this.indicators.length
                      ? html`
                          <div class="player-playlist__item-group">
                            ${this.indicators.map(indicator => {
                              const icons = INDICATORS[indicator]?.icons;
                              return icons
                                ? html`
                                    <div class="player-playlist__item-block">
                                      ${TypeIcon({ icon: 'current', icons, size: 'XXS' })}
                                    </div>
                                  `
                                : nothing;
                            })}
                          </div>
                        `
                      : nothing
                  }
                  ${
                    this.duration || this.showFileExtension
                      ? html`
                          <div class="player-playlist__item-group">
                            ${ItemDuration({ duration: this.duration })}
                            ${
                              this.showFileExtension
                                ? html`
                                    <div class="player-playlist__item-block">
                                      ${BadgeFileExtension({ text: this.format })}
                                    </div>
                                  `
                                : nothing
                            }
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
