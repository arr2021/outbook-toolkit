import { PlayerArtwork } from '../player-artwork.js';
import { defaultDecorator } from '../../../src/stories/js/decorators.js';

export default {
  title: 'Components/Player',
  tags: ['autodocs'],
  decorators: [defaultDecorator],
  render: args => Player(args),
  argTypes: {
    lang: {
      options: Object.keys(availableLanguages),
      control: { type: 'select', labels: availableLanguages }
    },
    playlist: Array
  }
};

const defaultProps = {};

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

export const Dark = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams,
    isDark: true
  }
};
