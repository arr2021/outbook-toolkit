import { virtual } from 'haunted';
import { html } from 'lit';
import { TrackText } from '../track-text/index.js';
import { getCover } from '../get-cover.js';
import { PlayerArtwork } from '@outbook/webcomponents-player-artwork';

export function TrackInfo({ track = {}, indexSelected, literals = {} }) {
  const hasTrackInfo = Number.isInteger(indexSelected);
  const cover = hasTrackInfo && track.cover ? getCover(track.cover) : undefined;
  return html`
    <div class="track-info">
      <div class="track-info__inner">
        ${PlayerArtwork({
          src1x: cover,
          extraClasses: 'track-info__image'
        })}
        <div class="track-info__data">
          ${hasTrackInfo
            ? TrackText({
                title: track.title,
                artist: track.artist,
                album: track.album,
                hasTrackInfo
              })
            : TrackText({ title: literals.noPlaying, hasTrackInfo })}
        </div>
      </div>
    </div>
  `;
}
