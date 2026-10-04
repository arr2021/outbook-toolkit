// is-touch.js

export function isTouch() {
  return 'ontouchstart' in window;
}
