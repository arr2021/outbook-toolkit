#!/usr/bin/env node

import { availableLanguages } from '../../../config/available_translations.js';

const locales = Object.entries(availableLanguages).map(([code, name]) => ({
  code,
  name
}));

console.log(JSON.stringify(locales, null, 2));
