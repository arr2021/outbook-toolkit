// player-controls.js

import { v4 as uuid } from 'uuid';
import { html, nothing, adoptStyles } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { classMap } from 'lit/directives/class-map.js';
import {
  useMemo,
  useState,
  useEffect,
  useLayoutEffect,
  component
} from 'haunted';
import { TypeIcon } from '@outbook/webcomponents-type-icon';
import {
  skip_previous,
  pause,
  play_arrow,
  stop,
  skip_next,
  repeat,
  repeat_one_on,
  repeat_on,
  shuffle,
  shuffle_on,
  fullscreen,
  picture_in_picture,
  subtitles_off,
  tv_off,
  tv_on,
  favorite_border,
  favorite,
  more_vert
} from '@outbook/icons';
import { getI18n } from './_i18n/i18n.js';
import { resolveLocale } from '@outbook/resolve-locale';
import styleComponent from './_style/player-controls.style.js';

function getNumberItems(
  element,
  { container: _containerId, item: _itemId, gap = 8 }
) {
  const containerWidth =
    element.shadowRoot?.getElementById(_containerId)?.clientWidth;
  const itemDummyWidth =
    element.shadowRoot?.getElementById(_itemId)?.clientWidth;
  return containerWidth && itemDummyWidth
    ? Math.floor(containerWidth / (itemDummyWidth + gap))
    : Infinity;
}

function filterItemsByPlayingState(items = [], isPlaying) {
  return items.filter(item => {
    if (item.id === 'play') return !isPlaying;
    if (item.id === 'pause') return isPlaying;
    return true;
  });
}

function ComponentPlayerControls(element) {
  const { props } = element;
  const { items, isPlaying } = props;
  const literals = useMemo(() => getI18n(resolveLocale(element)), []);

  const CONTROLS_LIST = useMemo(
    () => ({
      previous: { icon: skip_previous, label: literals.control.previous },
      pause: { icon: pause, label: literals.control.pause, modifier: 'pause' },
      play: {
        icon: play_arrow,
        label: literals.control.play,
        modifier: 'play'
      },
      stop: { icon: stop, label: literals.control.stop },
      next: { icon: skip_next, label: literals.control.next },
      repeat: {
        off: { icon: repeat, label: literals.control.repeat },
        repeatOne: { icon: repeat_one_on, label: literals.control.repeatOne },
        repeatAll: { icon: repeat_on, label: literals.control.repeatAll }
      },
      shuffle: {
        shuffleOn: { icon: shuffle, label: literals.control.shuffleOn },
        shuffleOff: { icon: shuffle_on, label: literals.control.shuffleOff }
      },
      fullScreen: { icon: fullscreen, label: literals.control.fullScreen },
      pictureInPicture: {
        enterPictureInPicture: {
          icon: picture_in_picture,
          label: literals.control.enterPictureInPicture
        },
        exitPictureInPicture: {
          icon: picture_in_picture,
          label: literals.control.exitPictureInPicture
        }
      },
      subtitles: {
        subtitlesOn: { icon: 'subtitles', label: literals.control.subtitlesOn },
        subtitlesOff: {
          icon: subtitles_off,
          label: literals.control.subtitlesOff
        }
      },
      wakeLock: {
        activateWakeLock: {
          icon: tv_off,
          label: literals.control.activateWakeLock
        },
        deactivateWakeLock: {
          icon: tv_on,
          label: literals.control.deactivateWakeLock
        }
      },
      favorite: {
        addFavorite: {
          icon: favorite_border,
          label: literals.control.addFavorite
        },
        removeFavorite: {
          icon: favorite,
          label: literals.control.removeFavorite
        }
      }
    }),
    [literals]
  );
  const [itemsVisible, setItemsVisible] = useState([]);
  const [itemsOverflow, setItemsOverflow] = useState([]);
  const [showOverflow, setShowOVerflow] = useState(false);
  const baseId = useMemo(() => `player-controls-${uuid()}`, []);
  const filteredItems = useMemo(
    () => filterItemsByPlayingState(items, isPlaying),
    [items, isPlaying]
  );

  // Adopt styles once
  useEffect(() => {
    if (element.shadowRoot) {
      adoptStyles(element.shadowRoot, [styleComponent]);
    }
  }, []);

  const fnUpdate = (_items = []) => {
    const numberItems = getNumberItems(element, {
      container: `${baseId}-container`,
      item: `${baseId}-item`
    });
    setItemsVisible(_items.slice(0, numberItems));
    setItemsOverflow(_items.slice(numberItems));
  };

  useLayoutEffect(() => {
    setTimeout(() => {
      fnUpdate(filteredItems);
    }, 0);
  }, [filteredItems]);

  useEffect(() => {
    function handleResize() {
      fnUpdate(filteredItems);
    }

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [filteredItems]);

  function fnControlItem(item) {
    const controlDef = CONTROLS_LIST[item.id];
    const resolved = item.state ? controlDef?.[item.state] : controlDef;
    const icon = item.icon ?? resolved?.icon;
    const label = item.label ?? resolved?.label;
    const modifier = item.modifier ?? resolved?.modifier;

    const buttonClasses = {
      'player-controls__item-button': true,
      'is-disabled': item.isDisabled,
      'is-enabled': !item.isDisabled
    };
    function eventFn(ev) {
      const shouldTransferFocus =
        element.shadowRoot?.activeElement === ev.currentTarget;

      item.eventFn(ev);

      if (modifier && shouldTransferFocus) {
        const container = element.shadowRoot?.getElementById(
          `${baseId}-container`
        );
        const targetModifier = modifier === 'play' ? 'pause' : 'play';

        setTimeout(() => {
          const itemButton = container?.querySelector(
            `[data-modifier="${targetModifier}"]`
          );
          if (itemButton && getComputedStyle(itemButton).display !== 'none') {
            itemButton.focus();
          }
        }, 0);
      }
    }
    return html`
      <li
        class="player-controls__item ${
          modifier ? `player-controls__item--${modifier}` : ''
        }"
      >
        <button
          disabled="${ifDefined(item.isDisabled ? 'disabled' : undefined)}"
          class="${classMap(buttonClasses)}"
          aria-label="${label}"
          @click="${ifDefined(item.isDisabled ? undefined : eventFn)}"
          data-test-id="${ifDefined(item.testId || undefined)}"
          data-modifier="${ifDefined(modifier || undefined)}"
        >
          ${TypeIcon({
            icon: 'current',
            icons: { current: icon },
            extraClasses: 'player-controls__item-button-icon'
          })}
        </button>
      </li>
    `;
  }

  const mainClasses = classMap({
    'player-controls': true
  });

  return html`
    <div class="${mainClasses}">
      <div
        class="player-controls__item is-dummy"
        aria-hidden="true"
        id="${baseId}-item"
        data-player-control-item
      >
        item
      </div>
      <div class="player-controls__body">
        <ul
          class="player-controls__list player-controls__list--visible"
          id="${baseId}-container"
        >
          ${itemsVisible.map(fnControlItem)}
        </ul>
        ${
          itemsOverflow.length
            ? html`
                <div class="player-controls__more-controls">
                  <div class="player-controls__item">
                    <button
                      aria-label="${literals.moreControls}"
                      class="player-controls__item-button"
                      aria-controls="${baseId}-overflow"
                      aria-expanded="${String(showOverflow)}"
                      @click="${() => setShowOVerflow(!showOverflow)}"
                    >
                      ${TypeIcon({
                        icon: 'current',
                        icons: { current: more_vert },
                        extraClasses: 'player-controls__item-button-icon'
                      })}
                    </button>
                  </div>
                  ${
                    showOverflow
                      ? html`
                          <div
                            class="player-controls__more-controls-container"
                            id="${baseId}-overflow"
                          >
                            <div
                              class="player-controls__more-controls-container__inner"
                            >
                              <ul
                                class="player-controls__list player-controls__list--overflow"
                              >
                                ${itemsOverflow.map(fnControlItem)}
                              </ul>
                            </div>
                          </div>
                        `
                      : nothing
                  }
                </div>
              `
            : nothing
        }
      </div>
    </div>
  `;
}

if (!customElements.get('outbook-player-controls')) {
  customElements.define(
    'outbook-player-controls',
    component(ComponentPlayerControls, {
      useShadowDOM: true
    })
  );
}

export function PlayerControls(props) {
  const { extraClasses } = props;

  return html`
    <outbook-player-controls
      .props="${props}"
      class="${ifDefined(extraClasses || undefined)}"
    ></outbook-player-controls>
  `;
}
