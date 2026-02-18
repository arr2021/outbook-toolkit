import { virtual } from 'haunted';
import { html, nothing } from 'lit';
import { isKeyEnterOrKeySpace, isEventClick } from 'a11y-key-conjurer';
import { classMap } from 'lit/directives/class-map.js';
import { TrackText } from '../track-text/index.js';
import { TypeIcon } from '@outbook/webcomponents-type-icon/shadow';
import { play_arrow, pause } from '@outbook/icons';
import { BadgeFileExtension } from '@outbook/webcomponents-badge-file-extension';
import { ItemDuration } from './modules/item-duration.js';
import { ShowCover } from './modules/show-cover.js';

export const Playlist = virtual(
  ({
    playlist: _playlist,
    list = {},
    indexSelected,
    isPlaying,
    handleAudio,
    listId
  }) => {
    const {
      showCovers = true,
      showTrackNumber = true,
      showIconIsPlaying = true,
      showFileExtension = true
    } = list;
    function handleButton(index) {
      return ev => {
        if (isEventClick(ev) || isKeyEnterOrKeySpace(ev)) {
          handleAudio.setTrack({ index, fromControls: false });
        }
      };
    }
    return html`
      <div class="player-playlist" id="${listId}">
        <ul class="player-playlist__items">
          ${_playlist.map((item, index) => {
            const isPlayingItem = indexSelected === index;
            const itemClasses = classMap({
              'player-playlist__item': true,
              'is-playing': isPlayingItem
            });
            return html`
              <li class="${itemClasses}" data-playlist-item="${index}">
                <div
                  class="player-playlist__item-button"
                  tabindex="0"
                  role="button"
                  @click="${handleButton(index)}"
                  @keydown="${handleButton(index)}"
                >
                  ${showCovers ? ShowCover({ cover: item.cover }) : nothing}
                  ${showIconIsPlaying && isPlayingItem
                    ? html`
                        <div
                          class="player-playlist__item-block player-playlist__item-playing-icon"
                        >
                          ${TypeIcon({
                            icon: isPlaying ? 'play_arrow' : 'pause',
                            icons: { play_arrow, pause },
                            extraClasses:
                              'player-playlist__item-playing-icon-inner'
                          })}
                        </div>
                      `
                    : nothing}
                  ${showTrackNumber
                    ? html`
                        <div
                          class="player-playlist__item-block track-text__item size-small"
                        >
                          ${item.trackNumber || index + 1}
                        </div>
                      `
                    : nothing}
                  <div class="player-playlist__item-block">
                    ${TrackText({
                      title: item.title,
                      artist: item.artist,
                      album: item.album
                    })}
                  </div>
                  ${item.duration || showFileExtension
                    ? html`
                        <div class="player-playlist__item-group is-last-right">
                          ${ItemDuration({ duration: item.duration })}
                          ${showFileExtension
                            ? html`
                                <div class="player-playlist__item-block">
                                  ${BadgeFileExtension({ text: item.format })}
                                </div>
                              `
                            : nothing}
                        </div>
                      `
                    : nothing}
                </div>
              </li>
            `;
          })}
        </ul>
      </div>
    `;
  }
);
