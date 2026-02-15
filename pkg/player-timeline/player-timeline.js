import { html, nothing } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { component, useState, useMemo } from 'haunted';
import {
  handleTimeline,
  handleTimelinePosition,
  handleTimelinePositionTouch
} from './_lib/handle-timeline.js';
import { readable as formatTime } from 'mystic-format-time';
import { a11yTime } from './_lib/a11y-time.js';
import { getI18n } from './_i18n/i18n.js';

function isTouch() {
  return 'ontouchstart' in window;
}

function getChapter({ targetTime, chapters }) {
  const selected = chapters.find(
    chapter =>
      targetTime >= chapter.start / 1000 && targetTime < chapter.end / 1000
  );
  return selected?.tags?.title || null;
}

function ComponentPlayerTimeline(element) {
  const { props, duration: totalTime } = element;
  const { currentTime, currentItem } = props;
  const [timePosition, setTimePosition] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const literals = useMemo(() => getI18n(), []);
  const chapters = currentItem?.metadata?.chapters || [];
  const progress = useMemo(() => {
    return (100 / totalTime) * currentTime;
  }, [totalTime, currentTime]);
  const progressVisible = useMemo(() => {
    return (
      (100 / totalTime) *
      (timePosition?.number ? timePosition.number : currentTime)
    );
  }, [totalTime, currentTime, timePosition]);

  function handleTimelineIn(ev) {
    const target = ev.currentTarget;
    const leftPosition = ev.layerX;
    const targetWidth = target.offsetWidth;
    const targetTime = (leftPosition * totalTime) / targetWidth;
    setTimePosition({
      number: targetTime,
      visual: formatTime(targetTime),
      chapter:
        chapters.length > 0 ? getChapter({ targetTime, chapters }) : null,
      left: leftPosition
    });
  }

  function handleThumbMouseMove(ev) {
    if (isDragging) {
      const targetTime = (totalTime / 100) * handleTimelinePosition(ev);
      setTimePosition({
        number: targetTime,
        visual: formatTime(targetTime),
        chapter:
          chapters.length > 0 ? getChapter({ targetTime, chapters }) : null,
        left: ev.layerX
      });
    } else {
      handleTimelineIn(ev);
    }
  }

  function handleThumbTouchMove(ev) {
    const targetTime = (totalTime / 100) * handleTimelinePositionTouch(ev);
    setTimePosition({
      number: targetTime,
      visual: formatTime(targetTime),
      chapter:
        chapters.length > 0 ? getChapter({ targetTime, chapters }) : null,
      left: ev.changedTouches[0].clientX
    });
  }

  function handleTimelineOut() {
    setTimePosition(null);
  }

  function handleThumbMouseDown() {
    setIsDragging(true);
  }

  function handleThumbMouseUp() {
    setTimeout(() => {
      setIsDragging(false);
    }, 100);
  }

  function handleThumbTouchEnd(ev) {
    const percent = handleTimelinePositionTouch(ev);
    element.dispatchEvent(
      new CustomEvent('reposition', {
        bubbles: true,
        composed: true,
        detail: { currentTime: (totalTime / 100) * percent }
      })
    );
    handleTimelineOut();
    handleThumbMouseUp();
  }

  return html`
    <div class="timeline">
      <div class="timeline__track">
        <div class="timeline__track-fake">
          ${chapters.map(chapter => {
            const limitClasses = {
              'timeline__chapter-limit': true,
              'timeline__chapter-limit--played':
                (timePosition?.number || currentTime) > chapter.start / 1000
            };
            const position = (100 / totalTime) * (chapter.start / 1000);
            return html`
              <div
                class="${classMap(limitClasses)}"
                style="--timeline--chapter-limit-position: ${position}%;"
              ></div>
            `;
          })}
          <div
            class="timeline__completed"
            style="width:${isDragging ? progressVisible : progress}%;"
          >
            <div class="timeline__thumb"></div>
          </div>
        </div>
        <div
          class="timeline__track-real"
          @click="${handleTimeline}"
          @keydown="${handleTimeline}"
          @mousemove="${handleThumbMouseMove}"
          @touchmove="${ifDefined(
            isTouch() ? handleThumbTouchMove : undefined
          )}"
          @mouseout="${handleTimelineOut}"
          @mousedown="${handleThumbMouseDown}"
          @touchstart="${ifDefined(
            isTouch() ? handleThumbMouseDown : undefined
          )}"
          @mouseup="${handleThumbMouseUp}"
          @touchend="${ifDefined(isTouch() ? handleThumbTouchEnd : undefined)}"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow="${progress}"
          aria-valuetext="${a11yTime({ time: currentTime, literals })}"
          role="slider"
          tabindex="0"
        ></div>
      </div>
      <div class="timeline__numbers">
        <div>${formatTime(currentTime)}</div>
        <div>${formatTime(totalTime)}</div>
      </div>
      ${timePosition === null
        ? nothing
        : html`
            <div
              class="timeline__tooltip"
              style="--timeline-tooltip-position: ${timePosition.left}px;"
            >
              <div class="timeline__tooltip-inner">
                ${timePosition.chapter
                  ? html`
                      <span class="timeline__tooltip-chapter-title">
                        ${timePosition.chapter}
                      </span>
                    `
                  : nothing}
                <span class="timeline__tooltip-time">
                  ${timePosition.visual}
                </span>
              </div>
            </div>
          `}
    </div>
  `;
}

if (!customElements.get('outbook-player-timeline')) {
  customElements.define(
    'outbook-player',
    component(ComponentPlayerTimeline, {
      observedAttributes: ['lang', 'duration'],
      useShadowDOM: true
    })
  );
}

export function PlayerTimeline(props) {
  const { duration, lang = 'en', extraClasses } = props;
  return html`
    <outbook-player-timeline
      duration=${duration}
      lang="${lang}"
      class="${extraClasses}"
    ></outbook-player-timeline>
  `;
}
