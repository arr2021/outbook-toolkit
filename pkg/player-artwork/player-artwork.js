import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { component } from 'haunted';
import { TypeIcon } from '@outbook/webcomponents-type-icon/shadow';
import { music_note } from '@outbook/icons';

function ComponentCoverFallback(element) {
  const { icon = music_note } = element;

  return html`
    <div class="player-artwork player-artwork--fallback">
      ${TypeIcon({
        icon: 'current',
        icons: { current: icon },
        extraClasses: 'player-artwork__icon'
      })}
    </div>
  `;
}

function ComponentPlayerArtwork(element) {
  const { src1x, src2x, icon } = element;

  return src1x
    ? html`
        <picture class="player-artwork player-artwork--image">
          <source media="(min-width: 0px)" srcset="${src1x} 1x, ${src2x} 2x" />
          <img src="${src1x}" alt="" aria-hidden="true" loading="lazy" />
        </picture>
      `
    : ComponentCoverFallback({ icon });
}

if (!customElements.get('outbook-player-artwork')) {
  customElements.define(
    'outbook-player-artwork',
    component(ComponentPlayerArtwork, {
      observedAttributes: ['src1x', 'src2x', 'icon'],
      useShadowDOM: true
    })
  );
}

export function PlayerArtwork(props) {
  const { extraClasses, src1x, src2x, icon } = props;

  return html`
    <outbook-player-artwork
      class="${ifDefined(extraClasses)}"
      src1x="${src1x}"
      src2x="${src2x}"
      .icon="${icon}"
    ></outbook-player-artwork>
  `;
}
