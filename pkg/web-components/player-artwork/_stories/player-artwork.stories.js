import { PlayerArtwork } from '../player-artwork.js';
import { artworkDecorator as mainDecorator } from '../../../../src/stories/js/decorators.js';

export default {
  title: 'Components/PlayerArtwork',
  tags: ['autodocs'],
  decorators: [mainDecorator],
  render: args => PlayerArtwork(args),
  argTypes: {
    src1x: String,
    src2x: String,
    icon: Object,
    naturalRatio: Boolean
  }
};

const defaultProps = {
  src1x: '/artwork/192/a3ee5a54-3f48-4e03-ab88-fe29856f0701.jpg',
  src2x: '/artwork/384/a3ee5a54-3f48-4e03-ab88-fe29856f0701.jpg',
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

export const Complex = {
  args: {
    ...defaultProps,
    src1x: '/artwork/384/a3ee5a54-3f48-4e03-ab88-fe29856f0701.jpg',
    src2x: null,
    sources: [
      {
        media: '(min-width: 640px)',
        src1x: '/artwork/256/a3ee5a54-3f48-4e03-ab88-fe29856f0701.jpg',
        src2x: '/artwork/512/a3ee5a54-3f48-4e03-ab88-fe29856f0701.jpg'
      },
      {
        media: '(min-width: 0px)',
        src1x: '/artwork/96/a3ee5a54-3f48-4e03-ab88-fe29856f0701.jpg',
        src2x: '/artwork/192/a3ee5a54-3f48-4e03-ab88-fe29856f0701.jpg'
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
    src1x: '/artwork/natural/7b08c405b88c9ba133b51c28671c1c41.jpg',
    src2x: null
  },
  parameters: {
    ...defaultParams
  }
};

export const RatioNatural = {
  args: {
    ...defaultProps,
    src1x: '/artwork/natural/7b08c405b88c9ba133b51c28671c1c41.jpg',
    src2x: null,
    naturalRatio: true
  },
  parameters: {
    ...defaultParams
  }
};

export const Fallback = {
  args: {
    ...defaultProps,
    src1x: null,
    src2x: null
  },
  parameters: {
    ...defaultParams
  }
};

export const FallbackDark = {
  args: {
    ...defaultProps,
    src1x: null,
    src2x: null
  },
  parameters: {
    ...defaultParams,
    isDark: true
  }
};
