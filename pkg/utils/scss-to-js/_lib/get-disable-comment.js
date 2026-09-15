import { LINTERS, LINTER_DEFAULT } from './constants.js';

export function getDisableComment(_linter = LINTER_DEFAULT) {
  const linter = LINTERS.includes(_linter) ? _linter : LINTER_DEFAULT;
  return `/* ${linter}-disable */`;
}
