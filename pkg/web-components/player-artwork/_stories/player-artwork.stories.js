import { PlayerArtwork } from '../player-artwork.js';
import { decoratorArtwork } from './_lib/decorator-artwork.js';

export default {
  component: 'outbook-player-artwork',
  title: 'Components/PlayerArtwork',
  tags: ['autodocs'],
  decorators: [decoratorArtwork],
  render: args => PlayerArtwork(args),
  argTypes: {
    src: String,
    sizes: Object,
    icon: Object,
    naturalRatio: Boolean
  }
};

const coverTemplate = '/artwork/[size]/[density]/a2279382300_10.jpg';

const defaultProps = {
  src: coverTemplate,
  sizes: [256],
  naturalRatio: false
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

export const CustomSizes = {
  args: {
    ...defaultProps,
    sizes: [96, 192, 256]
  },
  parameters: {
    ...defaultParams
  }
};

export const Complex = {
  args: {
    ...defaultProps,
    sources: [
      {
        media: '(min-width: 640px)',
        sizes: [256, 384]
      },
      {
        media: '(min-width: 0px)',
        sizes: [48, 96]
      }
    ]
  },
  parameters: {
    ...defaultParams
  }
};

export const RatioSquare = {
  args: {
    ...defaultProps,
    src: '/artwork/[size]/[density]/7b08c405b88c9ba133b51c28671c1c41.jpg',
    sizes: [384]
  },
  parameters: {
    ...defaultParams
  }
};

export const RatioNatural = {
  args: {
    ...defaultProps,
    src: '/artwork/[size]/[density]/7b08c405b88c9ba133b51c28671c1c41.jpg',
    sizes: [384],
    naturalRatio: true
  },
  parameters: {
    ...defaultParams
  }
};

export const Fallback = {
  args: {
    ...defaultProps,
    src: null
  },
  parameters: {
    ...defaultParams
  }
};

export const BrokenImageFallback = {
  args: {
    ...defaultProps,
    src: '/artwork/[size]/[density]/does-not-exist.jpg'
  },
  parameters: {
    ...defaultParams
  }
};

export const FallbackDark = {
  args: {
    ...defaultProps,
    src: null
  },
  parameters: {
    ...defaultParams,
    isDark: true
  }
};
