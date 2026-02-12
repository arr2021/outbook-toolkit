import { Player } from '../player.js';
import { defaultDecorator } from '../../../src/stories/js/decorators.js';
import { availableLanguages } from '../../../config/available_translations.js';
import { defaultPlaylist } from './_lib/playlists.js';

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

const defaultProps = {
  playlist: defaultPlaylist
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

export const Dark = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams,
    isDark: true
  }
};export const Accent = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams,
    accent: 'emerald'
  }
};
