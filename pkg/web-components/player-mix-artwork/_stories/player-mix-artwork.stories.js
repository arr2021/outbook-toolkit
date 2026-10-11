import { PlayerMixArtwork } from '../player-mix-artwork.js';
import { decoratorArtwork } from './_lib/decorator-artwork.js';
import { SIZES, DEFAULT_SIZE } from '../_lib/constants.js';

export default {
  title: 'Components/PlayerMixArtwork',
  tags: ['autodocs'],
  decorators: [decoratorArtwork],
  render: args => PlayerMixArtwork(args),
  argTypes: {
    items: Array,
    size: {
      options: SIZES,
      control: { type: 'select' }
    }
  }
};

const defaultProps = {
  items: [
    {
      src1x: '/artwork/256/a2279382300_10.jpg',
      src2x: '/artwork/512/a2279382300_10.jpg',
      naturalRatio: false
    },
    {
      src1x: '/artwork/256/07_crown_of_the_free.jpg',
      src2x: '/artwork/512/07_crown_of_the_free.jpg',
      naturalRatio: false
    }
  ],
  size: DEFAULT_SIZE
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

export const Size3 = {
  args: {
    ...defaultProps,
    size: 3
  },
  parameters: {
    ...defaultParams
  }
};

export const Size4 = {
  args: {
    ...defaultProps,
    size: 4
  },
  parameters: {
    ...defaultParams
  }
};

export const Complex = {
  args: {
    ...defaultProps,
    items: [
      {
        src1x: '/artwork/384/a2279382300_10.jpg',
        src2x: null,
        sources: [
          {
            media: '(min-width: 640px)',
            src1x: '/artwork/256/a2279382300_10.jpg',
            src2x: '/artwork/512/a2279382300_10.jpg'
          },
          {
            media: '(min-width: 0px)',
            src1x: '/artwork/48/a2279382300_10.jpg',
            src2x: '/artwork/96/a2279382300_10.jpg'
          }
        ]
      },
      {
        src1x: '/artwork/384/a2279382300_10.jpg',
        src2x: null,
        sources: [
          {
            media: '(min-width: 640px)',
            src1x: '/artwork/256/07_crown_of_the_free.jpg',
            src2x: '/artwork/512/07_crown_of_the_free.jpg'
          },
          {
            media: '(min-width: 0px)',
            src1x: '/artwork/48/07_crown_of_the_free.jpg',
            src2x: '/artwork/96/07_crown_of_the_free.jpg'
          }
        ]
      }
    ]
  },
  parameters: {
    ...defaultParams
  }
};

export const Dark = {
  args: {
    ...defaultProps,
    size: 3
  },
  parameters: {
    ...defaultParams,
    isDark: true
  }
};
