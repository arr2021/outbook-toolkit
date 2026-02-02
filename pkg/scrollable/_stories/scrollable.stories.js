import { Scrollable } from '../scrollable.js';
import { html } from 'lit';
import {
  contentLong,
  contentShort
} from '../../../src/stories/js/story-content.js';

export default {
  title: 'WebComponents/Scrollable',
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
  render: args => Scrollable(args),
  args: {
    content: Function
  }
};

const defaultProps = {
  extraClasses: 'scrollable--default',
  content: () => contentLong
};

const defaultParams = {
  isDark: false,
  accent: 'indigo'
};

export const ScrollableDefault = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams
  }
};

export const ScrollableDark = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams,
    isDark: true
  }
};

export const ScrollableNoScroll = {
  args: {
    ...defaultProps,
    content: () => contentShort
  },
  parameters: {
    ...defaultParams
  }
};
