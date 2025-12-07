import es from './es.json';
import en from './en.json';
import vi from './vi.json';

const DEFAULT_LOCALE = 'en';

export function locale() {
  return DEFAULT_LOCALE;
}

export const getI18n = () => ({ es, en, vi })[locale()];
