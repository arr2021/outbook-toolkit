const cache = {};

async function loadLocale(lang) {
  if (cache[lang]) return cache[lang];

  try {
    const module = await import(`./${lang}.json`, { assert: { type: 'json' } });
    cache[lang] = module.default;
    return cache[lang];
  } catch {
    if (lang !== 'en') {
      console.warn(`[i18n] Locale "${lang}" not found, falling back to "en".`);
      return loadLocale('en');
    }
    console.error('[i18n] Default locale "en" could not be loaded.');
    return {};
  }
}

export async function getI18n(lang = 'en') {
  const locale = await loadLocale(lang);
  const scope = locale ?? {};

  return key => scope[key] ?? key;
}
