import { html, nothing } from 'lit';

export function TrackText({ artist, album, title, hasTrackInfo }) {
  return html`
    <div class="track-text">
      <div
        class="text-m"
        data-test-id="player-data-${hasTrackInfo ? 'title' : 'stopped'}"
      >
        ${title}
      </div>
      <div class="text-s">
        ${artist ? html`<span>${artist}</span>` : nothing}
        ${artist && album ? html`<span> / </span>` : nothing}
        ${album ? html`<span>${album}</span>` : nothing}
      </div>
    </div>
  `;
}
