import { adoptStyles, html, nothing, LitElement } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { classMap } from 'lit/directives/class-map.js';
import { getStrings } from './_i18n/i18n.js';
import { TypeIcon } from '@outbook/webcomponents-type-icon';
import { isKeyEnterOrKeySpace, isEventClick } from '@outbook/a11y';
import { ShowCover } from './_lib/show-cover.js';
import { TrackText } from './_lib/track-text.js';
import { BadgeDefault } from '@outbook/webcomponents-badge-default';
import { ItemDuration } from './_lib/item-duration.js';
import { DEFAULT_SIZE, SIZES, SIMPLE_SIZES } from './_lib/constants.js';
import { trackNumber } from './_lib/track-number.js';
import styleComponent from './_style/player-playlist-item.style.js';
import {
  favorite,
  segment,
  explicit,
  lyrics,
  expand_more,
  expand_less,
  play_arrow,
  pause
} from '@outbook/icons';
import { formatString } from '@outbook/format-string';
import { chapterTimeData } from './_lib/chapters.js';
import { playState as renderPlayState } from './_lib/play-state.js';

const PLAY_STATES = ['playing', 'paused', 'stopped'];
const ACTIVE_PLAY_STATES = ['playing', 'paused'];
const DEFAULT_PLAY_STATE = 'stopped';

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

// Allows show-*="false" in plain HTML for options that default to true
const booleanDefaultTrue = {
  fromAttribute: value => value !== null && value !== 'false',
  toAttribute: value => (value ? '' : null)
};

class ComponentPlayerPlaylistItem extends LitElement {
  static styles = [styleComponent];

  static properties = {
    playState: { type: String, reflect: true, attribute: 'play-state' },
    isCurrent: { type: Boolean, reflect: true, attribute: 'is-current' },
    showArtwork: {
      type: Boolean,
      reflect: true,
      attribute: 'show-artwork',
      converter: booleanDefaultTrue
    },
    indicators: { type: Array },
    showTrackNumber: {
      type: Boolean,
      reflect: true,
      attribute: 'show-track-number',
      converter: booleanDefaultTrue
    },
    showFileExtension: {
      type: Boolean,
      reflect: true,
      attribute: 'show-file-extension',
      converter: booleanDefaultTrue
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
    lang: { type: String },
    chapters: { type: Array },
    currentTime: { type: Number, attribute: 'current-time' },
    expanded: { type: Boolean, reflect: true },
    expandable: { type: Boolean, reflect: true },
    toggleTestId: { type: String, attribute: 'toggle-test-id' },
    _hasExpandableContent: { state: true },
    _isChapterListExpanded: { state: true }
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
    this.playState = DEFAULT_PLAY_STATE;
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
    this.chapters = [];
    this.currentTime = 0;
    this.expanded = false;
    this.expandable = false;
    this.toggleTestId = '';
    this._hasExpandableContent = false;
    this._isChapterListExpanded = false;
  }

  _handleExpandableSlotChange(ev) {
    this._hasExpandableContent =
      ev.target.assignedNodes({ flatten: true }).length > 0;
  }

  _handleExpandToggle(ev) {
    ev.stopPropagation();
    if (isEventClick(ev) || isKeyEnterOrKeySpace(ev)) {
      ev.preventDefault();
      this.expanded = !this.expanded;
      this.dispatchEvent(
        new CustomEvent('playlist-item-toggle', {
          bubbles: true,
          composed: true,
          detail: { expanded: this.expanded }
        })
      );
    }
  }

  _handleChapterListToggle(ev) {
    if (isEventClick(ev) || isKeyEnterOrKeySpace(ev)) {
      ev.preventDefault();
      this._isChapterListExpanded = !this._isChapterListExpanded;
    }
  }

  _handleChapterActivate(ev, timeInit) {
    if (isEventClick(ev) || isKeyEnterOrKeySpace(ev)) {
      ev.preventDefault();
      this.dispatchEvent(
        new CustomEvent('playlist-item-chapter', {
          bubbles: true,
          composed: true,
          detail: { timeInit, trackIndex: this.trackIndex, originalEvent: ev }
        })
      );
    }
  }

  _renderChapters({ literals, isPlaying }) {
    const chapters = Array.isArray(this.chapters) ? this.chapters : [];
    if (!this.isCurrent || !chapters.length) {
      return nothing;
    }
    const listId = 'chapter-list';
    return html`
      <div class="chapter-list">
        <div class="chapter-list__toggle">
          <div
            tabindex="0"
            role="button"
            aria-controls="${listId}"
            aria-expanded="${String(this._isChapterListExpanded)}"
            class="chapter-list__toggle-button"
            @click="${this._handleChapterListToggle}"
            @keydown="${this._handleChapterListToggle}"
          >
            <div class="chapter-list__toggle-button-text">
              ${
                this._isChapterListExpanded
                  ? literals.chapters.showPlaying
                  : literals.chapters.showAll
              }
            </div>
            ${TypeIcon({
              icon: this._isChapterListExpanded ? 'expand_less' : 'expand_more',
              icons: { expand_less, expand_more },
              size: 'XS'
            })}
          </div>
        </div>
        <div class="chapter-list__items" role="list" id="${listId}">
          ${chapters.map(chapter => {
            const data = chapterTimeData({
              chapter,
              currentTime: this.currentTime
            });
            if (!this._isChapterListExpanded && !data.isPlayingChapter)
              return nothing;
            const handler = ev =>
              this._handleChapterActivate(ev, data.timeStartReal);
            return html`
              <div
                role="listitem"
                class=${classMap({
                  'chapter-item': true,
                  'is-playing': data.isPlayingChapter
                })}
              >
                <div
                  class="chapter-item__inner"
                  role="button"
                  tabindex="0"
                  @click="${handler}"
                  @keydown="${handler}"
                >
                  ${
                    data.isPlayingChapter
                      ? TypeIcon({
                          icon: isPlaying ? 'play_arrow' : 'pause',
                          icons: { play_arrow, pause },
                          extraClasses: 'chapter-item__status-play',
                          size: 'XXS'
                        })
                      : nothing
                  }
                  <div class="chapter-item__title">${chapter.tags?.title}</div>
                  <div class="chapter-item__time-wrapper">
                    <div class="chapter-item__time">${data.timeVisible}</div>
                    <div class="chapter-item__time--start">
                      (${data.timeVisibleStart})
                    </div>
                  </div>
                </div>
              </div>
            `;
          })}
        </div>
      </div>
    `;
  }

  _handleItemActivate(ev) {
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
                <div
                  class="group-items--indicators"
                  style="--_indicators-count: ${indicators.length}"
                >
                  ${indicators.map(
                    indicator => html`
                      <div
                        class="player-playlist__item-indicator"
                        data-test-id="indicator-${indicator}"
                      >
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
    const validSizes = Object.keys(SIZES);
    const playState = PLAY_STATES.includes(this.playState)
      ? this.playState
      : DEFAULT_PLAY_STATE;
    const isSimple = SIMPLE_SIZES.includes(this.size);
    const isPlaying = this.isCurrent && ACTIVE_PLAY_STATES.includes(playState);
    const size = validSizes.includes(this.size) ? this.size : DEFAULT_SIZE;
    const hasChapters =
      Array.isArray(this.chapters) && this.chapters.length > 0;
    const indicators = (this.indicators || []).filter(
      indicator => INDICATORS[indicator]
    );
    if (hasChapters && !indicators.includes('chapters')) {
      indicators.push('chapters');
    }
    const showMeta =
      !isSimple &&
      (indicators.length > 0 || this.duration || this.showFileExtension);
    return html`
      <div
        class=${classMap({
          'player-playlist-item': true,
          'is-current': this.isCurrent
        })}
      >
        <div class="player-playlist-item__row">
          <div
            class=${classMap({
              'player-playlist-item__main': true,
              'is-current': this.isCurrent,
              [`size-${size}`]: true
            })}
            tabindex="0"
            role="button"
            @click="${this._handleItemActivate}"
            @keydown="${this._handleItemActivate}"
          >
            ${
              this.showArtwork && this.artwork
                ? ShowCover({ artwork: this.artwork, size })
                : nothing
            }
            ${renderPlayState({ playState, isPlaying, literals })}
            ${
              !isSimple && this.showTrackNumber
                ? html`
                    <div class="player-playlist__item-block text-s">
                      ${trackNumber(this.trackNumber || this.trackIndex + 1)}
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
          ${
            this._hasExpandableContent || this.expandable
              ? html`
                  <div class="toggle-content">
                    <div
                      class="toggle-content__button"
                      tabindex="0"
                      role="button"
                      aria-label="${formatString(
                        literals[
                          this.expanded ? 'showLessOptions' : 'showMoreOptions'
                        ],
                        [this.title]
                      )}"
                      aria-controls="expandable"
                      data-test-id="${ifDefined(this.toggleTestId || undefined)}"
                      aria-expanded="${String(this.expanded)}"
                      @click="${this._handleExpandToggle}"
                      @keydown="${this._handleExpandToggle}"
                    >
                      ${TypeIcon({
                        icon: this.expanded ? 'expand_less' : 'expand_more',
                        icons: { expand_less, expand_more },
                        size: 'S'
                      })}
                    </div>
                  </div>
                `
              : nothing
          }
        </div>
        <div
          id="expandable"
          class="content"
          ?hidden=${!(this.expanded && (this._hasExpandableContent || this.expandable))}
        >
          <slot
            name="expandable"
            @slotchange="${this._handleExpandableSlotChange}"
          ></slot>
        </div>
        ${this._renderChapters({ literals, isPlaying })}
      </div>
    `;
  }
}

if (!customElements.get('outbook-player-playlist-item')) {
  customElements.define(
    'outbook-player-playlist-item',
    ComponentPlayerPlaylistItem
  );
}

export function PlayerPlaylistItem(props = {}) {
  const {
    lang = 'en',
    extraClasses = '',
    eventFn = () => {},
    playState = DEFAULT_PLAY_STATE,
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
    format = '',
    chapters = [],
    currentTime = 0,
    expanded = false,
    expandable = false,
    toggleTestId = '',
    testId = '',
    toggleFn = () => {},
    content = nothing,
    chapterFn = () => {}
  } = props;

  return html`
    <outbook-player-playlist-item
      lang="${lang}"
      play-state="${playState}"
      .isCurrent=${isCurrent}
      .showArtwork=${showArtwork}
      .showTrackNumber=${showTrackNumber}
      .showFileExtension=${showFileExtension}
      .indicators="${indicators}"
      .chapters=${chapters}
      .expanded=${expanded}
      .expandable=${expandable}
      toggle-test-id="${toggleTestId}"
      data-test-id="${ifDefined(testId || undefined)}"
      current-time="${currentTime}"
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
      @playlist-item-toggle="${ev => toggleFn(ev.detail.expanded)}"
      @playlist-item-chapter="${ev =>
        chapterFn({
          timeInit: ev.detail.timeInit,
          index: ev.detail.trackIndex
        })}"
    >
      ${content === nothing ? nothing : html`<div slot="expandable">${content}</div>`}
    </outbook-player-playlist-item>
  `;
}
