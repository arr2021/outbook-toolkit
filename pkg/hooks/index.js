import { useEffect, useState } from 'haunted';

/**
 * Custom hook to observe lang attribute changes on a custom element
 * @param {HTMLElement} element - The custom element to observe
 * @param {string} defaultLang - Default language (default: 'en')
 * @returns {string} Current language
 */
export function useLangObserver(element, defaultLang = 'en') {
  const [currentLang, setCurrentLang] = useState(element.lang || defaultLang);

  useEffect(() => {
    const observer = new MutationObserver(mutations => {
      mutations.forEach(mutation => {
        if (
          mutation.type === 'attributes' &&
          mutation.attributeName === 'lang'
        ) {
          setCurrentLang(element.getAttribute('lang') || defaultLang);
        }
      });
    });

    observer.observe(element, {
      attributes: true,
      attributeFilter: ['lang']
    });

    return () => observer.disconnect();
  }, [element, defaultLang]);

  return currentLang;
}
