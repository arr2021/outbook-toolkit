import { ClipFlag } from '../clip-flag.js';
import { defaultDecorator } from '../../../../src/stories/js/decorators.js';
import { flags } from '../_lib/list-flags.js';
import { RATIOS, SIZES } from '../_lib/constants.js';

const flagCodes = Object.keys(flags).concat(['error']);

export default {
  component: 'outbook-clip-flag',
  title: 'Components/ClipFlag',
  tags: ['autodocs'],
  decorators: [defaultDecorator],
  render: args => ClipFlag(args),
  argTypes: {
    code: {
      control: 'select',
      options: flagCodes,
      description: 'Flag country codes'
    },
    ratio: {
      control: 'radio',
      options: RATIOS,
      description: 'Ratios'
    },
    size: {
      control: 'radio',
      options: SIZES,
      description: 'Sizes'
    }
  }
};

const defaultProps = {
  code: 'es',
  size: 'S',
  ratio: 'natural'
};

const defaultParams = {
  isDark: false,
  accent: 'indigo'
};

export const DefaultXs = {
  args: {
    ...defaultProps,
    size: 'XS'
  },
  parameters: {
    ...defaultParams
  }
};

export const SizeS = {
  args: {
    ...defaultProps,
    size: 'S'
  },
  parameters: {
    ...defaultParams
  }
};

export const SizeM = {
  args: {
    ...defaultProps,
    size: 'M'
  },
  parameters: {
    ...defaultParams
  }
};

export const SizeL = {
  args: {
    ...defaultProps,
    size: 'L'
  },
  parameters: {
    ...defaultParams
  }
};
export const SizeXl = {
  args: {
    ...defaultProps,
    size: 'XL'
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

export const ErrorSquare = {
  args: {
    ...defaultProps,
    ratio: 'square',
    code: null
  },
  parameters: {
    ...defaultParams
  }
};

export const Custom = {
  args: {
    ...defaultProps,
    size: 'CUSTOM',
    extraClasses: 'w-40'
  },
  parameters: {
    ...defaultParams
  }
};

export const CustomSquare = {
  args: {
    ...defaultProps,
    size: 'CUSTOM',
    ratio: 'square',
    extraClasses: 'w-40'
  },
  parameters: {
    ...defaultParams
  }
};
