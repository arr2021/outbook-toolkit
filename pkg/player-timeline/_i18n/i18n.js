import defaultLiterals from './en.json';
import es from './es.json';
import vi from './vi.json';

const literals = {
  en: defaultLiterals,
  es,
  vi
};

/**
 * @param {string} lang - ISO language code (e.g. "fr", "de").
 * @returns {Promise<Object>} Resolved with the language object.
 */
export async function loadLiterals(lang) {
  const key = String(lang).trim().toLowerCase();
  const loadedLiterals = literals[key] || defaultLiterals;
  return Promise.resolve(loadedLiterals);
}
