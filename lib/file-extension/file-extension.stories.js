import { FileExtension } from './file-extension.js';
import { defaultDecorator } from '../../src/stories/js/decorators.js';

export default {
  title: 'WebComponents/FileExtension',
  tags: ['autodocs'],
  decorators: [defaultDecorator],
  render: args => FileExtension(args),
  args: {
    text: String
  }
};

const defaultProps = {
  text: 'flac'
};

const defaultParams = {
  isDark: false,
  accent: 'indigo'
};

export const FileExtensionDefault = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams
  }
};

export const FileExtensionDark = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams,
    isDark: true
  }
};
