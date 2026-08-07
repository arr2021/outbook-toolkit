import { describe, test, expect, beforeEach } from 'vitest';
import { resolveLocale } from './resolve-locale.js';

const createElement = ({ locale = '', lang = '', parentLang = null } = {}) => {
  const el = document.createElement('div');
  if (lang) {
    el.lang = lang;
  } else {
    el.locale = locale;
  }

  if (parentLang) {
    const parent = document.createElement('div');
    parent.setAttribute('lang', parentLang);
    parent.appendChild(el);
    document.body.appendChild(parent);
  } else {
    document.body.appendChild(el);
  }

  return el;
};

describe('resolveLocale', () => {
  beforeEach(() => {
    document.documentElement.lang = '';
    document.body.innerHTML = '';
  });

  describe('element.locale property', () => {
    test('returns element.locale when set', () => {
      const el = createElement({ locale: 'fr' });
      expect(resolveLocale(el)).toBe('fr');
    });

    test('element.locale takes priority over ancestor lang', () => {
      const el = createElement({ locale: 'fr', parentLang: 'es' });
      expect(resolveLocale(el)).toBe('fr');
    });
  });

  describe('element.lang property', () => {
    test('returns element.lang when set', () => {
      const el = createElement({ lang: 'fr' });
      expect(resolveLocale(el)).toBe('fr');
    });

    test('element.lang takes priority over ancestor lang', () => {
      const el = createElement({ lang: 'fr', parentLang: 'es' });
      expect(resolveLocale(el)).toBe('fr');
    });
  });

  describe('closest [lang] ancestor', () => {
    test('returns ancestor lang when element.locale is empty', () => {
      const el = createElement({ parentLang: 'de' });
      expect(resolveLocale(el)).toBe('de');
    });

    test('ancestor lang takes priority over document lang', () => {
      document.documentElement.lang = 'it';
      const el = createElement({ parentLang: 'de' });
      expect(resolveLocale(el)).toBe('de');
    });
  });

  describe('document.documentElement.lang', () => {
    test('returns document lang when no locale or ancestor', () => {
      document.documentElement.lang = 'pt';
      const el = createElement();
      expect(resolveLocale(el)).toBe('pt');
    });
  });

  describe('fallback', () => {
    test('returns default fallback "en" when nothing is set', () => {
      const el = createElement();
      expect(resolveLocale(el)).toBe('en');
    });

    test('returns custom fallback when provided', () => {
      const el = createElement();
      expect(resolveLocale(el, 'ja')).toBe('ja');
    });
  });
});
