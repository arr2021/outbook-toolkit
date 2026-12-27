export function parseLyric(lrc) {
  // match [00:00.00]
  const regex = /^\[(?<time>\d{2}:\d{2}(\.\d{2,3})?)\](?<text>.*)/;

  // split to lines
  // eslint-disable-next-line prettier/prettier
  const lines = lrc.split('\n');

  const output = [];

  lines.forEach(line => {
    const match = line.match(regex);

    if (match == null) return;

    const { time, text } = match.groups;

    output.push({
      time: parseTime(time),
      text: text.trim()
    });
  });

  // parse formated time
  // "05:22.44" => 322.44 (seconds)
  function parseTime(time) {
    const minsec = time.split(':');

    const min = parseInt(minsec[0]) * 60;
    const sec = parseFloat(minsec[1]);

    return min + sec;
  }

  return output.sort((a, b) => a.time - b.time);
}
