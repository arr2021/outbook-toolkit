import { Lyrics } from '../lyrics.js';
import { defaultDecorator } from '../../../src/stories/js/decorators.js';
import { availableLanguages } from '../../../config/available_translations.js';

const demoLrc = `[ti: Demo Song Title]
[ar: Demo Artist]
[al: Web Component Demo]
[00:05.00] This is the first line of the verse
[00:06.68] Followed by the second line
[00:09.64] Here is a third line for timing
[00:16.82] Waiting for the next phrase
[00:20.52] This is a new stanza starting
[00:24.08] With a short pause
[00:27.27] (Instrumental or vocal sounds)
[00:30.64] Now we enter (text)
[00:33.26] The chorus section of the song
[00:36.65] Testing the synchronization here
[00:39.94] This line is a bit longer to test text wrapping
[00:43.50] And checking the alignment
[00:46.86] We are returning to the main theme
[00:50.71] Visualizing the component state
[00:54.27] Another long line to ensure styles work correctly
[00:57.73] The song is nearing the end
[01:01.68] Final verse lines go here
[01:05.02] Ending with a specific phrase
[01:10.43]`;

export default {
  title: 'Components/Lyrics',
  tags: ['autodocs'],
  decorators: [defaultDecorator],
  render: args => Lyrics(args),
  argTypes: {
    currentTime: Number,
    lang: {
      options: Object.keys(availableLanguages),
      control: { type: 'select', labels: availableLanguages }
    },
    route: String
  }
};

const defaultProps = {
  currentTime: 32,
  lang: 'en',
  route: '/assets/lyrics/example.lrc',
  text: demoLrc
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

export const Route = {
  args: {
    ...defaultProps,
    text: null
  },
  parameters: {
    ...defaultParams
  }
};

export const Empty = {
  args: {
    ...defaultProps,
    currentTime: 2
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

export const Error = {
  args: {
    ...defaultProps,
    currentTime: 2,
    text: null,
    route: '/no-route'
  },
  parameters: {
    ...defaultParams
  }
};

export const ErrorDark = {
  args: {
    ...defaultProps,
    currentTime: 2,
    text: null,
    route: '/no-route'
  },
  parameters: {
    ...defaultParams,
    isDark: true
  }
};
