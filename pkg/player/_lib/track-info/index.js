import { virtual } from 'haunted';
import { html } from 'lit';
import { CoverFallback } from '../cover-fallback/index.js';
import { TrackText } from '../track-text/index.js';
import { getCover } from '../../_lib/get-cover.js';

export const TrackInfo = virtual(
  ({ track = {}, indexSelected, literals = {} }) => {
    const hasTrackInfo = Number.isInteger(indexSelected);
    return html`
      <div class="myth-track-info">
        <div class="myth-track-info__inner">
          <div class="myth-track-info__image">
            ${hasTrackInfo && track.cover
              ? html`<img
                  src="${getCover(track.cover)}"
                  alt=""
                  aria-hidden="true"
                />`
              : CoverFallback({})}
          </div>
          <div class="myth-track-info__data">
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
);
