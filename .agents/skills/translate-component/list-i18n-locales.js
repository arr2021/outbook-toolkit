#!/usr/bin/env node

import { LOCALES } from '@outbook/i18n';

const locales = Object.entries(LOCALES).map(([code, name]) => ({
  code,
  name
}));

console.log(JSON.stringify(locales, null, 2));
