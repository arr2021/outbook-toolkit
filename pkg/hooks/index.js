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

export function useDocumentEvent(eventName, handler, condition) {
  useEffect(() => {
    if (condition) {
      document.addEventListener(eventName, handler);
      return () => {
        document.removeEventListener(eventName, handler);
      };
    }
  }, [eventName, handler, condition]);
}

export function useWindowEvent(eventName, handler, condition = true) {
  useEffect(() => {
    if (condition) {
      window.addEventListener(eventName, handler);
      return () => {
        window.removeEventListener(eventName, handler);
      };
    }
  }, [eventName, handler, condition]);
}
