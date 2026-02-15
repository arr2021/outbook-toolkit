import { ID_MEDIA, SKIP_TIME } from '../../../views/player/constants.js';
import {
  isEventClick,
  isKeyArrowLeft,
  isKeyArrowRight
} from 'a11y-key-conjurer';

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

function handleClick(ev) {
  const audioElement = document.getElementById(ID_MEDIA);
  const percent = handleTimelinePosition(ev);
  audioElement.currentTime = (audioElement.duration / 100) * percent;
}

function handleArrows({ ev, multiplier }) {
  ev.preventDefault();
  const audioElement = document.getElementById(ID_MEDIA);
  const newTime = audioElement.currentTime + SKIP_TIME * multiplier;
  const duration = audioElement.duration;
  audioElement.currentTime =
    newTime > 0 ? (newTime < duration ? newTime : duration) : 0;
}

function handleArrowLeft(ev) {
  handleArrows({ ev, multiplier: -1 });
}

function handleArrowRight(ev) {
  handleArrows({ ev, multiplier: 1 });
}

export function handleTimeline(ev) {
  if (isEventClick(ev)) {
    handleClick(ev);
  } else if (isKeyArrowLeft(ev)) {
    handleArrowLeft(ev);
  } else if (isKeyArrowRight(ev)) {
    handleArrowRight(ev);
  }
}
