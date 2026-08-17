#!/usr/bin/env node

import { LOCALES } from '@outbook/i18n';

const _locales = Object.entries(LOCALES).map(([code, name]) => ({
  code,
  name
}));

console.log(JSON.stringify(_locales, null, 2));
