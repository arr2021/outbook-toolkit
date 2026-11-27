import { readable as formatTime } from '@outbook/format-time';

export function chapterTimeData({ chapter, currentTime = 0 }) {
  const timeBase = parseInt(chapter.time_base?.split('/')[1]) || 1000;
  const timeStart = chapter.start / timeBase;
  const timeEnd = chapter.end / timeBase;
  return {
    timeStartReal: timeStart === 0 ? 0.0001 : timeStart,
    timeVisible: formatTime(timeEnd - timeStart),
    timeVisibleStart: formatTime(timeStart),
    isPlayingChapter: currentTime > timeStart && currentTime <= timeEnd
  };
}
