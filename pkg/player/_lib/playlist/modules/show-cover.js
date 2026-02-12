import { virtual } from 'haunted';
import { html } from 'lit';
import { CoverFallback } from '../../cover-fallback/index.js';
import { getCover } from '../../../_lib/get-cover.js';

export const ShowCover = virtual(({ cover }) => {
  return html`
    <div class="myth-playlist__item-block myth-playlist__item-image">
      ${cover
        ? html`<img src="${getCover(cover)}" alt="" aria-hidden="true" />`
        : CoverFallback({ isInFileItem: true })}
    </div>
  `;
});
