import { PlayerMixArtwork } from '../player-mix-artwork.js';
import { decoratorArtwork } from './_lib/decorator-artwork.js';
import { SIZES, DEFAULT_SIZE } from '../_lib/constants.js';

export default {
  component: 'outbook-player-mix-artwork',
  title: 'Components/PlayerMixArtwork',
  tags: ['autodocs'],
  decorators: [decoratorArtwork],
  render: args => PlayerMixArtwork(args),
  argTypes: {
    items: Array,
    size: {
      options: SIZES,
      control: { type: 'select' }
    },
    shuffle: Boolean
  }
};

const getItems = (size = 96) => {
  return [
    {
      src: '/artwork/[size]/[density]/a2279382300_10.jpg',
      naturalRatio: false,
      sizes: [size]
    },
    {
      src: '/artwork/[size]/[density]/07_crown_of_the_free.jpg',
      naturalRatio: false,
      sizes: [size]
    },
    {
      src: '/artwork/[size]/[density]/banner_of_the_pine.jpg',
      naturalRatio: false,
      sizes: [size]
    }
  ];
};

const defaultProps = {
  items: getItems(),
  shuffle: true,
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
    size: 4,
    items: getItems(48)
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
        src: '/artwork/[size]/[density]/a2279382300_10.jpg',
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
      {
        src: '/artwork/[size]/[density]/07_crown_of_the_free.jpg',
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
      {
        src: '/artwork/[size]/[density]/banner_of_the_pine.jpg',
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
