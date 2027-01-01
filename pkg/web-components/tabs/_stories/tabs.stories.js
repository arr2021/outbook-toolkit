import { Tabs } from '../tabs.js';
import { html } from 'lit';
import { contentLong } from '../../../../src/stories/js/story-content.js';

const contentTab1 = contentLong;
const contentTab2 = html`<p>This is Tab 2</p>`;
const contentTab3 = html`<p>This is Tab 3</p>`;

const tabsDecorator = (Story, { parameters }) => {
  const { accent = 'indigo', isDark = false } = parameters;
  return html` <div
    class="storybook-decorator ${
      isDark ? 'is-dark' : 'is-light'
    } accent-${accent}"
  >
    <div
      class="storybook-decorator__inner"
      style="min-height: 400px; max-height: 400px; display: flex; flex-direction: column;"
    >
      ${Story()}
    </div>
  </div>`;
};

const defaultProps = {
  ariaLabel: 'Example sections',
  items: [
    {
      content: () => contentTab1,
      title: 'Tab 1',
      ariaLabel: 'Tab 1 extended text'
    },
    {
      content: () => contentTab2,
      title: 'Tab 2'
    },
    {
      content: () => contentTab3,
      title: 'Tab 3'
    }
  ]
};

const defaultParams = {
  isDark: false,
  accent: 'no-accent'
};

export default {
  component: 'outbook-tabs',
  title: 'Components/Tabs',
  tags: ['autodocs'],
  decorators: [tabsDecorator],
  render: args => Tabs(args),
  argTypes: {
    currentTabIndex: {
      control: {
        type: 'number',
        min: 0,
        step: 1
      }
    },
    activationMode: {
      control: 'select',
      options: ['manual', 'automatic']
    },
    isInDialog: {
      control: 'boolean'
    },
    ariaLabel: {
      control: 'text'
    }
  },
  args: {
    ...defaultProps,
    activationMode: 'manual'
  }
};

export const Default = {
  args: {
    ...defaultProps,
    activationMode: 'manual'
  },
  parameters: {
    ...defaultParams
  }
};

export const AutomaticActivation = {
  args: {
    ...defaultProps,
    activationMode: 'automatic'
  },
  parameters: {
    ...defaultParams
  }
};

export const Dark = {
  args: {
    ...defaultProps,
    activationMode: 'manual'
  },
  parameters: {
    ...defaultParams,
    isDark: true
  }
};

export const Accent = {
  args: {
    ...defaultProps,
    activationMode: 'manual'
  },
  parameters: {
    ...defaultParams,
    accent: 'emerald'
  }
};
