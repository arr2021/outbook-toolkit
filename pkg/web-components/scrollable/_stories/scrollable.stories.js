import { Scrollable } from '../scrollable.js';
import { html } from 'lit';
import {
  contentLong,
  contentShort
} from '../../../../src/stories/js/story-content.js';

export default {
  component: 'outbook-scrollable',
  title: 'Components/Scrollable',
  tags: ['autodocs'],
  decorators: [
    (Story, { parameters }) => {
      const { accent, isDark } = parameters;
      return html`<div
        class="${isDark ? 'is-dark' : 'is-light'} accent-${accent}"
      >
        <div class="storybook-decorator__inner">
          <div
            style="min-height: 360px; max-height: 360px; display: flex; flex-direction: column;"
          >
            ${Story()}
          </div>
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

export const Default = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams
  }
};

export const Dark = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams,
    isDark: true
  }
};

export const NoScroll = {
  args: {
    ...defaultProps,
    content: () => contentShort
  },
  parameters: {
    ...defaultParams
  }
};

export const Accent = {
  args: {
    ...defaultProps
  },
  parameters: {
    ...defaultParams,
    accent: 'emerald'
  }
};
