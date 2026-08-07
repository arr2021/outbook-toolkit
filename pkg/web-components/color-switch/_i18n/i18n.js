import defaultLiterals from './en.json';
import es from './es.json';

const locales = {
  en: defaultLiterals,
  es
};

export function getI18n(lang = 'en') {
  return locales[lang] ?? locales['en'];
}
