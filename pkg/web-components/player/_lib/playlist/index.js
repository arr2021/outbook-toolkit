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
    listId,
    lang,
    currentTime = 0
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
                  title: item.title,
                  artist: item.artist,
                  album: item.album,
                  duration: item.duration,
                  format: item.format,
                  artwork: item.artwork,
                  trackNumber: item.trackNumber,
                  trackIndex: index,
                  isCurrent: isPlayingItem,
                  playState: isPlayingItem
                    ? isPlaying
                      ? 'playing'
                      : 'paused'
                    : 'stopped',
                  showArtwork,
                  showTrackNumber,
                  showFileExtension,
                  lang,
                  currentTime: isPlayingItem ? currentTime : 0,
                  eventFn: handleButton(index),
                  chapterFn: ({ timeInit }) => handleAudio.seek(timeInit)
                })}
              </li>
            `;
          })}
        </ul>
      </div>
    `;
  }
);
