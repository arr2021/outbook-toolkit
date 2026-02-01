import { Tabs } from '../tabs.js';
import { html } from 'lit';

const contentTab1 = html`<p>This is Tab 1</p>`;
const contentTab2 = html`<p>This is Tab 2</p>`;
const contentTab3 = html`<p>This is Tab 3</p>`;

export default {
  title: 'WebComponents/Tabs',
  tags: ['autodocs'],
  decorators: [
    (Story, { parameters }) => {
      const { accent, isDark } = parameters;
      return html`<div
        style="padding: 32px; background-color: var(--background-color); color: var(--text-color);"
        class="${isDark ? 'is-dark' : 'is-light'} accent-${accent}"
      >
        <div
          style="min-height: 400px; max-height: 400px; display: flex; flex-direction: column;"
        >
          ${Story()}
        </div>
      </div>`;
    }
  ],
  render: args => Tabs(args),
  args: {
    items: Array
  }
};

const defaultProps = {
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
  accent: 'indigo'
};

export const TabsDefault = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams
  }
};

export const TabsDark = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams,
    isDark: true
  }
};
