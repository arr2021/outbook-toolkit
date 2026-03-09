import { PAGE_SIZE, SelectActions } from './constants.js';

export function getUpdatedIndex(currentIndex, maxIndex, action) {
  switch (action) {
    case SelectActions.First:
      return 0;
    case SelectActions.Last:
      return maxIndex;
    case SelectActions.Previous:
      return Math.max(0, currentIndex - 1);
    case SelectActions.Next:
      return Math.min(maxIndex, currentIndex + 1);
    case SelectActions.PageUp:
      return Math.max(0, currentIndex - PAGE_SIZE);
    case SelectActions.PageDown:
      return Math.min(maxIndex, currentIndex + PAGE_SIZE);
    default:
      return currentIndex;
  }
}
