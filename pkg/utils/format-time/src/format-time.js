export function str_pad_left(string, pad, length) {
  return (new Array(length + 1).join(pad) + string).slice(-length);
}

function formatTimeBase(time) {
  time = Math.floor(time);
  const hours = Math.floor(time / 3600);
  time = time - hours * 3600;
  const minutes = Math.floor(time / 60);
  const seconds = time - minutes * 60;

  return {
    iso: `PT${hours ? `${hours}H` : ''}${minutes}M${seconds}S`,
    readable: `${hours ? `${hours}:` : ''}${str_pad_left(
      minutes,
      '0',
      2
    )}:${str_pad_left(seconds, '0', 2)}`
  };
}

export function readable(time) {
  return formatTimeBase(time).readable;
}

export function iso(time) {
  return formatTimeBase(time).iso;
}
