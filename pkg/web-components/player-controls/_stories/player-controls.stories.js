import { PlayerControls } from '../player-controls.js';
import { defaultDecorator } from '../../../../src/stories/js/decorators.js';

export default {
  title: 'Components/PlayerControls',
  tags: ['autodocs'],
  decorators: [defaultDecorator],
  render: args => PlayerControls(args),
  args: {
    items: Array,
    isPlaying: Boolean
  }
};

const defaultProps = {
  items: [
    {
      id: 'previous',
      isDisabled: false,
      eventFn: () => true
    },
    {
      id: 'pause',
      isDisabled: false,
      eventFn: () => true
    },
    {
      id: 'play',
      isDisabled: false,
      eventFn: () => true
    },
    {
      id: 'stop',
      isDisabled: false,
      eventFn: () => true
    },
    {
      id: 'next',
      isDisabled: false,
      eventFn: () => true
    },
    {
      id: 'favorite',
      isDisabled: true,
      eventFn: () => true
    }
  ],
  isPlaying: false
};

const defaultParams = {
  isDark: false,
  accent: 'indigo'
};

export const Default = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams
  }
};

export const Playing = {
  args: {
    ...defaultProps,
    isPlaying: true
  },
  parameters: {
    ...defaultParams
  }
};

export const Dark = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams,
    isDark: true
  }
};
