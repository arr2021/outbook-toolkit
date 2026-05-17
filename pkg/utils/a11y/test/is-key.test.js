import { describe } from 'vitest';
import { keyTestHelper } from './_lib/key-test-helper.js';
import { isKeySpace } from '../_lib/is-key-space.js';
import { isKeyEnter } from '../_lib/is-key-enter.js';
import { isKeyEscape } from '../_lib/is-key-escape.js';
import { isKeyArrowUp } from '../_lib/is-key-arrow-up.js';
import { isKeyArrowRight } from '../_lib/is-key-arrow-right.js';
import { isKeyArrowDown } from '../_lib/is-key-arrow-down.js';
import { isKeyArrowLeft } from '../_lib/is-key-arrow-left.js';

const helpers = [
  {
    fn: isKeyEnter,
    keyMatch: 'Enter',
    shouldPrevent: false,
    description: 'Enter'
  },
  {
    fn: isKeySpace,
    keyMatch: ' ',
    shouldPrevent: true,
    description: 'Space'
  },
  {
    fn: isKeyEscape,
    keyMatch: 'Escape',
    shouldPrevent: false,
    description: 'Escape'
  },
  {
    fn: isKeyArrowUp,
    keyMatch: 'ArrowUp',
    shouldPrevent: true,
    description: 'Arrow up'
  },
  {
    fn: isKeyArrowRight,
    keyMatch: 'ArrowRight',
    shouldPrevent: true,
    description: 'Arrow right'
  },
  {
    fn: isKeyArrowDown,
    keyMatch: 'ArrowDown',
    shouldPrevent: true,
    description: 'Arrow down'
  },
  {
    fn: isKeyArrowLeft,
    keyMatch: 'ArrowLeft',
    shouldPrevent: true,
    description: 'Arrow left'
  }
];

helpers.forEach(({ fn, keyMatch, shouldPrevent, description }) => {
  describe(`Keyboard helper – ${description}`, () => {
    keyTestHelper({ fn, keyMatch, shouldPrevent });
  });
});
