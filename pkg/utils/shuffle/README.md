# @outbook/shuffle

Returns a new array with its elements shuffled using the Fisher-Yates algorithm.

## Install

```bash
npm install @outbook/shuffle
```

## Usage

```js
import { shuffle } from '@outbook/shuffle';

const original = ['a', 'b', 'c', 'd'];
const result = shuffle(original);

console.log(result);
// Example: ['c', 'a', 'd', 'b']

console.log(original);
// ['a', 'b', 'c', 'd']
```

## API

### `shuffle(source)`

Returns a shuffled copy of `source`.

- `source`: `Array` to shuffle.
- Returns: a new `Array` containing the same elements in random order.

Behavior:

- Does not mutate the original array.
- Uses a shallow copy of the input array.
- Works well for common application-level randomization where `Math.random()` is acceptable.

## Notes

- The package exposes a named `shuffle` export.
- Shuffling is random, so output order will vary between calls.

## Development

Source files live in [`src/`](./src). The public entry point is [`index.js`](./index.js).
