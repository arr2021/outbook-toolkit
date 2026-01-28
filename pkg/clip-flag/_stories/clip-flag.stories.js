import { ClipFlag } from 'pkg/clip-flag/clip-flag.js';
import { defaultDecorator } from '../../../src/stories/js/decorators.js';
import { flags } from '../_lib/list-flags.js';

const flagCodes = Object.keys(flags).concat(['error']);

export default {
  title: 'WebComponents/ClipFlag',
  tags: ['autodocs'],
  decorators: [defaultDecorator],
  render: args => ClipFlag(args),
  argTypes: {
    code: {
      control: 'select',
      options: flagCodes,
      description: 'Select a country code to display its flag'
    }
  }
};

const defaultProps = {
  code: 'es'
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
};

export const Error = {
  args: {
    ...defaultProps,
    code: null
  },
  parameters: {
    ...defaultParams
  }
};

export const ErrorDark = {
  args: {
    ...defaultProps,
    code: null
  },
  parameters: {
    ...defaultParams,
    isDark: true
  }
};

export const CustomClasses = {
  args: {
    ...defaultProps,
    extraClasses: 'w-20'
  },
  parameters: {
    ...defaultParams
  }
};
