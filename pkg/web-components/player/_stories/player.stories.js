import { Player } from '../player.js';
import { defaultDecorator } from '../../../../src/stories/js/decorators.js';
import { availableLanguages } from '../../../../config/available_translations.js';
import { defaultPlaylist, longPlaylist } from './_lib/playlists.js';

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
    playlistAlign: {
      options: ['right', 'left'],
      control: { type: 'select' }
    },
    showFileExtension: Boolean,
    showArtwork: Boolean,
    showTrackNumber: Boolean,
    playlist: Array
  }
};

const defaultProps = {
  extraClasses: 'rounded-lg relative overflow-hidden shadow-2xl',
  playlist: defaultPlaylist,
  showFileExtension: true,
  showArtwork: true,
  showTrackNumber: true,
  playlistAlign: 'right'
};

const defaultParams = {
  isDark: false,
  accent: 'stone'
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

export const LongPlaylist = {
  args: {
    ...defaultProps,
    playlist: longPlaylist
  },
  parameters: {
    ...defaultParams
  }
};

export const Accent = {
  args: {
    ...defaultProps,
    playlist: longPlaylist
  },
  parameters: {
    ...defaultParams,
    accent: 'emerald'
  }
};
