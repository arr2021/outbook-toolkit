/**
 * Returns a new array with its elements shuffled using the Fisher–Yates algorithm.
 *
 * @param {Array} source   The array to shuffle (will **not** be mutated).
 * @returns {Array}        A new array containing the same elements in random order.
 */
export const shuffle = source => {
  // Work on a shallow copy so the original array stays untouched.
  const result = [...source];

  // `remaining` tracks the portion of the array that hasn't been placed yet.
  for (let remaining = result.length - 1; remaining > 0; remaining--) {
    // Pick a random index from 0 … remaining (inclusive).
    const randomIndex = Math.floor(Math.random() * (remaining + 1));

    // Swap the element at `randomIndex` with the element at `remaining`.
    const temp = result[remaining];
    result[remaining] = result[randomIndex];
    result[randomIndex] = temp;
  }

  return result;
};
