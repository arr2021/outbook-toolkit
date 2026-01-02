import { fn } from 'storybook/test';
import { Icon } from './icon.js';
import { html } from 'lit';
import { defaultDecorator } from '../../src/stories/js/decorators.js';

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories
export default {
  title: 'Experimental/IconShadow',
  tags: ['autodocs'],
  decorators: [defaultDecorator],
  render: args => Icon(args),
  argTypes: {
    icon: {
      control: 'text',
      description:
        'The name of the icon to display (e.g., "audiotrack", "star_outline")'
    },
    size: {
      control: { type: 'select' },
      options: ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL'],
      description: 'The size of the icon'
    },
    extraClasses: {
      control: 'text',
      description: 'Additional CSS classes for the host element'
    }
  },
  args: { onClick: fn() }
};

const defaultArgs = {
  icon: 'audiotrack',
  name: 'icon-story'
};

const sizedDecorator = Story => html`
  <div
    style="width: 3.2rem; height: 3.2rem; font-size: 3.2rem;"
    class="is-light"
  >
    ${Story()}
  </div>
`;

export const Default = {
  args: {
    ...defaultArgs,
    size: 'custom'
  },
  decorators: [sizedDecorator]
};

export const IconSvg = {
  args: {
    ...defaultArgs,
    icon: 'info',
    size: 'custom'
  },
  decorators: [sizedDecorator]
};

export const IconSizeXXS = {
  args: {
    ...defaultArgs,
    size: 'XXS'
  }
};

export const IconSizeXS = {
  args: {
    ...defaultArgs,
    size: 'XS'
  }
};

export const IconSizeS = {
  args: {
    ...defaultArgs,
    size: 'S'
  }
};

export const IconSizeM = {
  args: {
    ...defaultArgs,
    size: 'M'
  }
};

export const IconSizeL = {
  args: {
    ...defaultArgs,
    size: 'L'
  }
};

export const IconSizeXL = {
  args: {
    ...defaultArgs,
    size: 'XL'
  }
};

export const IconSizeXXL = {
  args: {
    icon: 'audiotrack',
    size: 'XXL'
  }
};
