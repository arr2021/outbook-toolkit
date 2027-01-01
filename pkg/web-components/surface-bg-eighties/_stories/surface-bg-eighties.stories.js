import { SurfaceBgEighties } from '../surface-bg-eighties.js';
import { decoratorSurface } from './_lib/decorator-surface.js';

export default {
  component: 'outbook-surface-bg-eighties',
  title: 'Components/SurfaceBgEighties',
  tags: ['autodocs'],
  decorators: [decoratorSurface],
  render: args => SurfaceBgEighties(args),
  args: {
    dayLight: Boolean
  }
};

const defaultProps = {
  dayLight: false
};

const defaultParams = {
  isDark: false,
  accent: 'indigo'
};

export const LightOff = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams
  }
};

export const LightOn = {
  args: {
    dayLight: true
  },
  parameters: {
    ...defaultParams
  }
};
