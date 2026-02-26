import { locale } from '../../../js/config';
import es from './es.json';
import en from './en.json';
import vi from './vi.json';

export const getI18n = () => ({ es, en, vi })[locale()];
