/**
 * Resolves the locale for a LitElement web component.
 *
 * Priority: component `lang` → component `locale` → closest ancestor `[lang]` → `<html lang>` → fallback.
 *
 * @param {LitElement} element - The web component instance.
 * @param {string} [fallback='en'] - Default locale when none is found.
 * @returns {string}
 */
export function resolveLocale(element, fallback = 'en') {
  return (
    element.lang ||
    element.locale ||
    element.closest('[lang]')?.lang ||
    document.documentElement.lang ||
    fallback
  );
}
