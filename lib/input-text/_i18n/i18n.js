import defaultLiterals from './en.json';

/**
 * Cache maps a language code → Promise<literals>.
 * Storing the promise prevents duplicate network requests when
 * loadLiterals is called concurrently for the same language.
 */
const cache = new Map();

// Seed the cache with the fallback language.
cache.set('en', Promise.resolve(defaultLiterals));

/**
 * Dynamically import a JSON file as a module.
 *
 * @param {string} lang - ISO language code (e.g. "fr", "de").
 * @returns {Promise<Object>} Resolved with the language object.
 */
export async function loadLiterals(lang) {
  const key = String(lang).trim().toLowerCase();

  // Return the cached promise if we already started loading this language.
  if (cache.has(key)) {
    return cache.get(key);
  }

  const moduleUrl = `./${key}.json`;

  // Create a promise that attempts the dynamic import.
  const importPromise = import(/* @vite-ignore */ moduleUrl, {
    assert: { type: 'json' },
  })
    .then(module => {
      // The JSON content is available as the default export.
      return module.default;
    })
    .catch(err => {
      // Most browsers throw a TypeError for a 404 or a parsing error.
      console.warn(
        `[i18n] Could not load "${key}.json" via dynamic import – falling back to English.`,
        err
      );
      // Resolve with the fallback literals.
      return defaultLiterals;
    });

  // Store the promise immediately so parallel calls share it.
  cache.set(key, importPromise);

  return importPromise;
}

/**
 * Optional helper to preload a set of languages ahead of time.
 *
 * @param {string[]} langs - Array of language codes.
 * @returns {Promise<void>}
 */
export async function preloadLiterals(langs = []) {
  await Promise.all(langs.map(loadLiterals));
}

/* -------------------------------------------------------------
   Example usage (remove in production):
   ------------------------------------------------------------- */
// (async () => {
//   const fr = await loadLiterals('fr');
//   console.log('French literals:', fr);

//   // Pre‑load Spanish and German at startup:
//   await preloadLiterals(['es', 'de']);
// })();
