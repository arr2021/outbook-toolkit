import { base } from './_lib/base.js';

export function readable(time) {
  return base(time).readable;
}

export function iso(time) {
  return base(time).iso;
}
