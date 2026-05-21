import { TypeHero } from '../type-hero.js';
import { defaultDecorator } from '../../../../src/stories/js/decorators.js';

export default {
  title: 'Components/TypeHero',
  tags: ['autodocs'],
  decorators: [defaultDecorator],
  render: args => TypeHero(args),
  argTypes: {
    primary: String,
    secondary: String
  }
};

const defaultProps = {
  primary: 'Data to enrich your',
  secondary: 'online business'
};

const defaultParams = {
  isDark: false,
  accent: 'indigo'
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

export const TypeHeroCustomProperties = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams,
    accent: 'emerald'
  }
};

export const TypeHeroDarkCustomProperties = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams,
    isDark: true,
    accent: 'emerald'
  }
};
