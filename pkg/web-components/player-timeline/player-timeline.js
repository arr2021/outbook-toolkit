import { adoptStyles, html, nothing } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { component, useState, useMemo, useEffect } from 'haunted';
import { readable as formatTime } from '@outbook/format-time';
import { a11yTime } from './_lib/a11y-time.js';
import { loadLiterals } from './_i18n/i18n.js';
import _literals from './_i18n/en.json';
import { useLangObserver } from '@outbook/hooks';
import styleComponent from './_style/player-timeline.style.js';
import { isEventClick, isKeyArrowLeft, isKeyArrowRight } from '@outbook/a11y';
import {
  handleTimelinePosition,
  handleTimelinePositionTouch
} from './_lib/handle-timeline-position.js';
import { isTouch } from '@outbook/capabilities';
import { SKIP_TIME } from './_lib/constants.js';

function getChapter({ targetTime, chapters }) {
  const selected = chapters.find(
    chapter =>
      targetTime >= chapter.start / 1000 && targetTime < chapter.end / 1000
  );
  return selected?.tags?.title || null;
}

function ComponentPlayerTimeline(element) {
  const { props = {}, duration } = element;
  const totalTime = Number(duration) || 0;
  const { currentTime = 0, currentItem } = props;

  const currentLang = useLangObserver(element);
  const [literals, setLiterals] = useState(_literals);
  const [timePosition, setTimePosition] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const chapters = Array.isArray(currentItem?.metadata?.chapters)
    ? currentItem.metadata.chapters
    : [];
  const [pendingTime, setPendingTime] = useState(null);

  const progress = useMemo(() => {
    return (100 / totalTime) * (pendingTime ?? currentTime);
  }, [totalTime, currentTime, pendingTime]);

  const progressVisible = useMemo(() => {
    return (100 / totalTime) * (timePosition?.number ?? currentTime);
  }, [totalTime, currentTime, timePosition]);

  function dispatchReposition(newTime) {
    const safeTime = Math.max(0, Math.min(newTime, totalTime));

    element.dispatchEvent(
      new CustomEvent('reposition', {
        bubbles: true,
        composed: true,
        detail: { currentTime: safeTime }
      })
    );
    return safeTime;
  }

  function handleTimeline(ev) {
    if (isEventClick(ev)) {
      const percent = handleTimelinePosition(ev);
      const targetTime = (totalTime / 100) * percent;
      setPendingTime(dispatchReposition(targetTime));
      setTimePosition(null);
    } else if (isKeyArrowLeft(ev)) {
      ev.preventDefault();
      setPendingTime(dispatchReposition(currentTime - SKIP_TIME));
    } else if (isKeyArrowRight(ev)) {
      ev.preventDefault();
      setPendingTime(dispatchReposition(currentTime + SKIP_TIME));
    }
  }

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
      left:
        ev.changedTouches[0].clientX -
        ev.currentTarget.getBoundingClientRect().left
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
    const targetTime = (totalTime / 100) * percent;
    dispatchReposition(targetTime);

    handleTimelineOut();
    handleThumbMouseUp();
  }

  useEffect(() => {
    if (element.shadowRoot) {
      adoptStyles(element.shadowRoot, [styleComponent]);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;

    loadLiterals(currentLang).then(data => {
      if (isMounted) {
        setLiterals(data);
      }
    });

    return () => {
      isMounted = false;
    };
  }, [currentLang]);

  useEffect(() => {
    if (pendingTime !== null && Math.abs(currentTime - pendingTime) < 0.5) {
      setPendingTime(null);
    }
  }, [currentTime, pendingTime]);

  return html`
    <div class="player-timeline">
      <div class="player-timeline__inner">
        <div class="player-timeline__track">
          <div class="player-timeline__track-fake">
            ${chapters.map(chapter => {
              const limitClasses = {
                'player-timeline__chapter-limit': true,
                'player-timeline__chapter-limit--played':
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
            ${
              totalTime > 0
                ? html`
                    <div
                      class="player-timeline__completed"
                      style="--_completed-width: ${
                        isDragging ? progressVisible : progress
                      }%;"
                    >
                      <div class="player-timeline__thumb"></div>
                    </div>
                  `
                : nothing
            }
          </div>
          ${
            totalTime > 0
              ? html`
                  <div
                    class="player-timeline__track-real"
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
                    @touchend="${ifDefined(
                      isTouch() ? handleThumbTouchEnd : undefined
                    )}"
                    aria-valuemin="0"
                    aria-valuemax="${totalTime}"
                    aria-valuenow="${pendingTime ?? currentTime}"
                    aria-valuetext="${a11yTime({
                      time: pendingTime ?? currentTime,
                      literals
                    })}"
                    aria-label="${literals.timeline ?? 'Timeline'}"
                    role="slider"
                    tabindex="0"
                  ></div>
                `
              : nothing
          }
        </div>
        <div class="player-timeline__numbers">
          <div>${formatTime(currentTime)}</div>
          <div>${formatTime(totalTime)}</div>
        </div>
        ${
          timePosition && totalTime > 0
            ? html`
                <div
                  class="player-timeline__tooltip"
                  style="--timeline-tooltip-position: ${timePosition.left}px;"
                >
                  <div class="player-timeline__tooltip-inner">
                    ${
                      timePosition.chapter
                        ? html`
                            <span
                              class="player-timeline__tooltip-chapter-title"
                            >
                              ${timePosition.chapter}
                            </span>
                          `
                        : nothing
                    }
                    <span class="player-timeline__tooltip-time">
                      ${timePosition.visual}
                    </span>
                  </div>
                </div>
              `
            : nothing
        }
      </div>
    </div>
  `;
}

if (!customElements.get('outbook-player-timeline')) {
  customElements.define(
    'outbook-player-timeline',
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
      .props="${props}"
    ></outbook-player-timeline>
  `;
}
