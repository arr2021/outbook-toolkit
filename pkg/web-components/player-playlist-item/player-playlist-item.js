import { adoptStyles, html, nothing } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { component, useState, useMemo, useEffect } from 'haunted';
import { readable as formatTime } from '@outbook/format-time';
import { a11yTime } from './_lib/a11y-time.js';
import { loadLiterals } from './_i18n/i18n.js';
import _literals from './_i18n/en.json';
import { useLangObserver } from '@outbook/hooks';
import styleComponent from './_style/player-playlist-item.style.js';

function ComponentPlayerPlaylistItem(element) {
  const { props = {}, duration } = element;
  const totalTime = Number(duration) || 0;
  // const {  } = props;

  const currentLang = useLangObserver(element);
  const [literals, setLiterals] = useState(_literals);

  useEffect(() => {
    if (element.shadowRoot) {
      adoptStyles(element.shadowRoot, [styleComponent]);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;

    loadLiterals(currentLang).then(data => {
      if (isMounted) {
        setLiterals(data);
      }
    });

    return () => {
      isMounted = false;
    };
  }, [currentLang]);

  return html` <div class="player-timeline"></div> `;
}

if (!customElements.get('outbook-player-playlist-item')) {
  customElements.define(
    'outbook-player-playlist-item',
    component(ComponentPlayerPlaylistItem, {
      observedAttributes: ['lang', 'duration'],
      useShadowDOM: true
    })
  );
}

export function PlayerPlaylistItem(props) {
  const { duration, lang = 'en', extraClasses } = props;
  return html`
    <outbook-player-playlist-item
      duration=${duration}
      lang="${lang}"
      class="${extraClasses}"
      .props="${props}"
    ></outbook-player-playlist-item>
  `;
}
