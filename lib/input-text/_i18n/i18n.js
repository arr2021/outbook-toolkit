const defaultLiterals = {
  password: {
    invisible: "Show password",
    visible: "Hide password"
  }
};

// Cache to avoid re-fetching the same language file.
const cache = new Map();
cache.set('en', defaultLiterals);

export async function loadLiterals(lang) {
  if (cache.has(lang)) {
    return cache.get(lang);
  }

  // NOTE: This path assumes files are served from the root.
  // This may need to be configured depending on your final server setup.
  const path = `/lib/input-text/_i18n/${lang}.json`;

  try {
    const response = await fetch(path);
    if (response.ok) {
      const literals = await response.json();
      cache.set(lang, literals);
      return literals;
    }
  } catch (error) {
    console.error(`Failed to load translation for '${lang}':`, error);
  }

  // For any error or missing file, cache the fallback to prevent future failed fetches.
  cache.set(lang, defaultLiterals);
  return defaultLiterals;
}
