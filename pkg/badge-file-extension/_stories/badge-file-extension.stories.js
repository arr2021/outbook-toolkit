import { BadgeFileExtension } from 'pkg/badge-file-extension/badge-file-extension.js';
import { defaultDecorator } from '../../../src/stories/js/decorators.js';

export default {
  title: 'WebComponents/BadgeFileExtension',
  tags: ['autodocs'],
  decorators: [defaultDecorator],
  render: args => BadgeFileExtension(args),
  argTypes: {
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
