function handleTimelinePositionBase({ ev, isTouchEvent }) {
  const clientX = isTouchEvent ? ev.changedTouches[0].clientX : ev.clientX;
  const target = ev.currentTarget;
  const rect = target.getBoundingClientRect();
  const x = clientX - rect.left;
  return (100 * x) / target.offsetWidth;
}

export function handleTimelinePosition(ev) {
  return handleTimelinePositionBase({ ev, isTouchEvent: false });
}

export function handleTimelinePositionTouch(ev) {
  return handleTimelinePositionBase({ ev, isTouchEvent: true });
}
