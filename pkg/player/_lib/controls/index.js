import { virtual } from 'haunted';
import { html } from 'lit';
import { TypeIcon } from '@outbook/webcomponents-type-icon/shadow';
import { skip_next, skip_previous, play_arrow, pause, stop } from '@outbook/icons';
import { ifDefined } from 'lit/directives/if-defined.js';
import { isEventClick, isKeyEnterOrKeySpace } from 'a11y-key-conjurer';
import { classMap } from 'lit/directives/class-map.js';

export const Controls = virtual(({ props, handleAudio, literals = {} }) => {
  const { isPlaying = false, playlist, indexSelected } = props;
  const controlsDisabled = !Number.isInteger(indexSelected);
  const controlItems = [
    {
      label: literals.previousTrack,
      icon: 'skip_previous',
      isDisabled: controlsDisabled || indexSelected === 0,
      action: handleAudio.previous,
      id: 'previous'
    },
    isPlaying && !controlsDisabled
      ? {
          label: literals.pause,
          icon: 'pause',
          action: handleAudio.pause,
          isDisabled: false,
          id: 'pause'
        }
      : {
          label: literals.play,
          icon: 'play_arrow',
          action: handleAudio.play,
          isDisabled: controlsDisabled,
          id: 'play'
        },
    {
      label: literals.stop,
      icon: 'stop',
      isDisabled: controlsDisabled,
      action: handleAudio.stop,
      id: 'stop'
    },
    {
      label: literals.nextTrack,
      icon: 'skip_next',
      isDisabled: controlsDisabled || playlist.length - 1 === indexSelected,
      action: handleAudio.next,
      id: 'next'
    }
  ];

  function handleControl(action) {
    return ev => {
      if (isEventClick(ev) || isKeyEnterOrKeySpace(ev)) {
        action();
      }
    };
  }

  return html`
    <div class="myth-controls">
      <ul class="myth-controls__items">
        ${controlItems.map(item => {
          const buttonClasses = classMap({
            'myth-controls__button': true,
            'is-disabled': item.isDisabled
          });
          return html`
            <li class="myth-controls__item">
              <button
                class="${buttonClasses}"
                aria-label="${item.label}"
                disabled="${ifDefined(
                  item.isDisabled ? 'disabled' : undefined
                )}"
                data-test-id="player-button-${item.id}"
                @click="${handleControl(item.action)}"
                @keydown="${handleControl(item.action)}"
              >
                ${TypeIcon({
                  icon: item.icon,
                  icons: { skip_next, skip_previous, play_arrow, pause, stop },
                  extraClasses: 'myth-controls__icon'
                })}
              </button>
            </li>
          `;
        })}
      </ul>
    </div>
  `;
});
