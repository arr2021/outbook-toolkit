import { adoptStyles, html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { useEffect, useState, useMemo, useCallback, component } from 'haunted';
import { parseLyric } from './_lib/parse-lyric.js';
import { syncLyric } from './_lib/sync-lyric.js';
import { TypeIcon } from '@outbook/webcomponents-type-icon/shadow';
import { NotificationAlert } from 'pkg/web-components/notification-alert/notification-alert.js';
import { audiotrack, lyrics } from '@outbook/icons';
import { loadLiterals } from './_i18n/i18n.js';
import _literals from './_i18n/en.json' with { type: 'json' };
import styleComponent from './_style/lyrics.style.js';
import { useLangObserver } from '@outbook/hooks';

const TITLE_ICON_PROPS = {
  icon: 'lyrics',
  icons: { lyrics },
  extraClasses: 'lyrics__title-icon'
};

const PLACEHOLDER_ICON_PROPS = {
  icon: 'audiotrack',
  icons: { audiotrack },
  extraClasses: 'lyrics__icon'
};

const PLACEHOLDER_ICONS = [...Array(3).keys()].map(() => {
  return TypeIcon(PLACEHOLDER_ICON_PROPS);
});

function ComponentLyrics(element) {
  const { text = null, route, currentTime = 0 } = element;
  const currentLang = useLangObserver(element);
  const [lyricsLoaded, setLyricsLoaded] = useState(false);
  const [lyricsModel, setLyricsModel] = useState(null);
  const [lyricsDisplay, setLyricsDisplay] = useState(null);
  const [literals, setLiterals] = useState(_literals);
  const [error, setError] = useState(null);

  // Load literals when language changes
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

  const loadLyrics = useCallback(async () => {
    // If text is provided, parse it directly
    if (text) {
      try {
        setLyricsLoaded(false);
        setError(null);
        const parsed = parseLyric(text);

        if (parsed.length === 0) {
          throw new Error('No lyrics found in text');
        }

        setLyricsModel(parsed);
        setLyricsLoaded(true);
      } catch (err) {
        console.error('Failed to parse lyrics:', err);
        setError(err.message);
        setLyricsLoaded(false);
      }
      return;
    }

    // Otherwise, fetch from route
    if (!route) {
      return;
    }

    const controller = new AbortController();

    try {
      setLyricsLoaded(false);
      setError(null);
      const res = await fetch(route, { signal: controller.signal });

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const fetchedText = await res.text();
      const parsed = parseLyric(fetchedText);

      if (parsed.length === 0) {
        throw new Error('No lyrics found in file');
      }

      setLyricsModel(parsed);
      setLyricsLoaded(true);
    } catch (err) {
      if (err.name !== 'AbortError') {
        console.error('Failed to load lyrics:', err);
        setError(err.message);
        setLyricsLoaded(false);
      }
    }

    return () => {
      controller.abort();
    };
  }, [text, route]);

  // Adopt styles once
  useEffect(() => {
    if (element.shadowRoot) {
      adoptStyles(element.shadowRoot, [styleComponent]);
    }
  }, []);

  // Load lyrics when text or route changes
  useEffect(() => {
    const cleanup = loadLyrics();
    return () => cleanup?.then(fn => fn?.());
  }, [loadLyrics]);

  // Sync lyrics with current time
  useEffect(() => {
    if (lyricsLoaded && lyricsModel && lyricsModel.length > 0) {
      const indexLyric = syncLyric(lyricsModel, currentTime);
      setLyricsDisplay(
        indexLyric !== null ? lyricsModel[indexLyric].text : null
      );
    }
  }, [currentTime, lyricsLoaded, lyricsModel]);

  const titleIcon = useMemo(() => TypeIcon(TITLE_ICON_PROPS), []);

  const placeholderContent = useMemo(() => {
    return html` <div class="lyrics__icons">${PLACEHOLDER_ICONS}</div> `;
  }, []);

  const lyricsContent = useMemo(() => {
    if (error) {
      return html`<div class="lyrics__error">
        ${NotificationAlert({
          type: 'error',
          text: literals?.errorLoading || 'Failed to load lyrics'
        })}
      </div>`;
    }

    if (lyricsLoaded && lyricsDisplay) {
      return html`<div class="lyrics__text">${lyricsDisplay}</div>`;
    }

    return placeholderContent;
  }, [lyricsLoaded, lyricsDisplay, error, literals, placeholderContent]);

  return html`
    <div class="lyrics">
      <div class="lyrics__inner">
        <div class="lyrics__title">
          ${titleIcon}
          <div class="lyrics__title-text">${literals?.title}</div>
        </div>
        ${lyricsContent}
      </div>
    </div>
  `;
}

if (!customElements.get('outbook-lyrics')) {
  customElements.define(
    'outbook-lyrics',
    component(ComponentLyrics, {
      observedAttributes: ['lang', 'route', 'current-time'],
      useShadowDOM: true
    })
  );
}

export function Lyrics(props) {
  const { extraClasses, lang = 'en', text, route, currentTime = 0 } = props;

  return html`
    <outbook-lyrics
      class="${ifDefined(extraClasses)}"
      lang="${lang}"
      route="${ifDefined(route)}"
      .text="${text}"
      .currentTime="${currentTime}"
    ></outbook-lyrics>
  `;
}
