// a11y-time.js

export function a11yTime({ time: _time, literals }) {
  const time = Math.floor(_time);
  const hours = Math.floor(time / 3600);
  const minutes = Math.floor((time % 3600) / 60);
  const seconds = time % 60;

  const parts = [];

  if (hours) {
    parts.push(`${hours} ${hours === 1 ? literals.hour : literals.hours}`);
  }
  if (minutes) {
    parts.push(
      `${minutes} ${minutes === 1 ? literals.minute : literals.minutes}`
    );
  }
  parts.push(
    `${seconds} ${seconds === 1 ? literals.second : literals.seconds}`
  );

  return parts.join(' ');
}
