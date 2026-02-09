export function syncLyric(lyrics, time) {
  const scores = [];

  lyrics.forEach(lyric => {
    // get the gap or distance or we call it score
    const score = time - lyric.time;

    // only accept score with positive values
    if (score >= 0) scores.push(score);
  });

  if (scores.length === 0) {
    return null;
  }

  // get the smallest value from scores
  const closest = Math.min(...scores);

  // return the index of closest lyric
  return scores.indexOf(closest);
}
