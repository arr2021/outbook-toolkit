import { TypeHero } from '../type-hero.js';
import { defaultDecorator } from '../../../../src/stories/js/decorators.js';
import {
  TEXT_SIZES,
  TEXT_WEIGHT,
  TEXT_SIZE_DEFAULT,
  TEXT_WEIGHT_DEFAULT
} from '../_lib/constants.js';

export default {
  component: 'outbook-type-hero',
  title: 'Components/TypeHero',
  tags: ['autodocs'],
  decorators: [defaultDecorator],
  render: args => TypeHero(args),
  argTypes: {
    primary: String,
    secondary: String,
    size: {
      control: 'select',
      options: TEXT_SIZES
    },
    weight: {
      control: 'select',
      options: TEXT_WEIGHT
    }
  }
};

const defaultProps = {
  primary: 'Data to enrich your',
  secondary: 'online business',
  weight: TEXT_WEIGHT_DEFAULT,
  size: TEXT_SIZE_DEFAULT
};

const defaultParams = {
  isDark: false,
  align: 'left'
};

export const TypeHeroDefault = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams
  }
};

export const TypeHeroDark = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams,
    isDark: true
  }
};

export const TypeHeroSizeS = {
  args: {
    ...defaultProps,
    size: 'S'
  },
  parameters: {
    ...defaultParams
  }
};

export const TypeHeroSizeM = {
  args: {
    ...defaultProps,
    size: 'M'
  },
  parameters: {
    ...defaultParams
  }
};

export const TypeHeroSizeL = {
  args: {
    ...defaultProps,
    size: 'L'
  },
  parameters: {
    ...defaultParams
  }
};

export const TypeHeroCenterAligned = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams,
    align: 'center'
  }
};

export const TypeHeroRightAligned = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams,
    align: 'right'
  }
};

export const TypeHeroThin = {
  args: {
    ...defaultProps,
    weight: 'thin'
  },
  parameters: {
    ...defaultParams
  }
};

export const TypeHeroMedium = {
  args: {
    ...defaultProps,
    weight: 'medium'
  },
  parameters: {
    ...defaultParams
  }
};

export const TypeHeroBold = {
  args: {
    ...defaultProps,
    weight: 'bold'
  },
  parameters: {
    ...defaultParams
  }
};
