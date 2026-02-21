import { ButtonColorScheme } from '../button-color-scheme.js';
import { themeToggleDecorator } from '../../../../src/stories/js/decorators.js';
import { availableLanguages } from '../../../../config/available_translations.js';
import { SIZE_DEFAULT, SIZE_LIST } from '../_lib/constants.js';

export default {
  title: 'Components/ButtonColorScheme',
  tags: ['autodocs'],
  decorators: [themeToggleDecorator],
  render: args => ButtonColorScheme(args),
  argTypes: {
    lang: {
      control: 'select',
      options: availableLanguages,
      description: 'Language for aria labels'
    },
    size: {
      control: 'radio',
      options: SIZE_LIST
    },
    textVisibility: {
      control: 'select',
      options: ['visible', 'label'],
      description: 'Text visibility'
    }
  }
};

const defaultProps = {
  lang: 'en',
  textVisibility: 'label',
  size: SIZE_DEFAULT
};

const defaultParams = {
  isDark: false,
  accent: 'indigo'
};

export const Default = {
  args: {
    ...defaultProps,
    extraClasses: 'h-12 text-lg'
  },
  parameters: {
    ...defaultParams
  }
};

export const SizeXs = {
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

export const TextVisible = {
  args: {
    ...defaultProps,
    textVisibility: 'visible',
    extraClasses: 'h-12 text-lg'
  },
  parameters: {
    ...defaultParams
  }
};

export const TextVisibleSizeXs = {
  args: {
    ...defaultProps,
    textVisibility: 'visible',
    size: 'XS'
  },
  parameters: {
    ...defaultParams
  }
};

export const TextVisibleSizeS = {
  args: {
    ...defaultProps,
    textVisibility: 'visible',
    size: 'S'
  },
  parameters: {
    ...defaultParams
  }
};

export const TextVisibleSizeM = {
  args: {
    ...defaultProps,
    textVisibility: 'visible',
    size: 'M'
  },
  parameters: {
    ...defaultParams
  }
};export const TextVisibleSizeL = {
  args: {
    ...defaultProps,
    textVisibility: 'visible',
    size: 'L'
  },
  parameters: {
    ...defaultParams
  }
};

export const Accent = {
  args: {
    ...defaultProps,
    textVisibility: 'visible',
    extraClasses: 'h-12 text-lg'
  },
  parameters: {
    ...defaultParams,
    accent: 'emerald'
  }
};
