import { virtual } from 'haunted';
import { html } from 'lit';
import { classMap } from 'lit/directives/class-map.js';

import { PlayerPlaylistItem } from '@outbook/webcomponents-player-playlist-item';

export const Playlist = virtual(
  ({
    playlist: _playlist,
    list = {},
    indexSelected,
    isPlaying,
    handleAudio,
    listId
  }) => {
    const { showArtwork, showTrackNumber, showFileExtension } = list;
    function handleButton(index) {
      return () => {
        handleAudio.setTrack({ index, fromControls: false });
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
                ${PlayerPlaylistItem({
                  ...item,
                  trackIndex: index,
                  isCurrent: isPlayingItem,
                  isPlaying,
                  showArtwork,
                  showTrackNumber,
                  showFileExtension,
                  eventFn: handleButton(index)
                })}
              </li>
            `;
          })}
        </ul>
      </div>
    `;
  }
);
