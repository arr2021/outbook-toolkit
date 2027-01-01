import { fn } from 'storybook/test';
import { TypeIconOpen } from '../type-icon-open.js';
import { html } from 'lit';
import { defaultDecorator } from '../../../../src/stories/js/decorators.js';
import { ICON_LIST } from '../../../../src/stories/js/icon-list.js';

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories
export default {
  component: 'outbook-type-icon-open',
  title: 'ComponentsOpen/TypeIconOpen',
  tags: ['autodocs'],
  decorators: [defaultDecorator],
  render: args => TypeIconOpen(args),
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
  name: 'icon-story',
  icons: null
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

export const Svg = {
  args: {
    ...defaultArgs,
    icon: 'water_drop',
    size: 'custom',
    icons: ICON_LIST
  },
  decorators: [sizedDecorator]
};

export const SizeXXS = {
  args: {
    ...defaultArgs,
    size: 'XXS'
  }
};

export const SizeXS = {
  args: {
    ...defaultArgs,
    size: 'XS'
  }
};

export const SizeS = {
  args: {
    ...defaultArgs,
    size: 'S'
  }
};

export const SizeM = {
  args: {
    ...defaultArgs,
    size: 'M'
  }
};

export const SizeL = {
  args: {
    ...defaultArgs,
    size: 'L'
  }
};

export const SizeXL = {
  args: {
    ...defaultArgs,
    size: 'XL'
  }
};

export const SizeXXL = {
  args: {
    icon: 'audiotrack',
    size: 'XXL'
  }
};
