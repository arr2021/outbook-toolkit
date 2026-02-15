import { virtual } from 'haunted';
import { html } from 'lit';
import { CoverFallback } from '../cover-fallback/index.js';
import { TrackText } from '../track-text/index.js';
import { getCover } from '../../_lib/get-cover.js';
import {PlayerArtwork} from "@outbook/webcomponents-player-artwork";

export const TrackInfo = virtual(
  ({ track = {}, indexSelected, literals = {} }) => {
    const hasTrackInfo = Number.isInteger(indexSelected);
    const cover =
      hasTrackInfo && track.cover ? getCover(track.cover) : undefined;
    return html`
      <div class="myth-track-info">
        <div class="myth-track-info__inner">
          ${PlayerArtwork({
            src1x: cover,
            extraClasses: 'myth-track-info__image'
          })}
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
