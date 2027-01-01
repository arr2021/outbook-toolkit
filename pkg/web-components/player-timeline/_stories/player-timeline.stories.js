import { html } from 'lit';
import { virtual, useState, useEffect } from 'haunted';
import { PlayerTimeline } from '../player-timeline.js';
import { chapters } from './Timeline.model.js';

const VirtualTimelineWrapper = virtual(({ Story, parameters }) => {
  const { accent = 'indigo', isDark = false } = parameters;
  return html`
    <div
      class="storybook-decorator ${
        isDark ? 'is-dark' : 'is-light'
      } accent-${accent}"
    >
      <div class="storybook-decorator__inner">
        <div class="pt-32">${Story()}</div>
      </div>
    </div>
  `;
});

const InteractiveTimeline = virtual(args => {
  const [currentTime, setCurrentTime] = useState(args.currentTime);

  useEffect(() => {
    setCurrentTime(args.currentTime);
  }, [args.currentTime]);

  const handleReposition = ev => {
    const newTime = ev.detail.currentTime;
    setCurrentTime(newTime);
  };

  const interactiveProps = {
    ...args,
    currentTime: currentTime
  };
  return html`
    <div @reposition="${handleReposition}">
      ${PlayerTimeline(interactiveProps)}
    </div>
  `;
});

const timelineDecorator = (Story, context) => {
  return html`${VirtualTimelineWrapper({
    Story,
    parameters: context.parameters
  })}`;
};

export default {
  component: 'outbook-player-timeline',
  title: 'Components/PlayerTimeline',
  tags: ['autodocs'],
  decorators: [timelineDecorator],
  render: args => InteractiveTimeline(args),
  args: {
    currentTime: Number,
    route: String
  }
};

const defaultProps = {
  duration: 240,
  currentTime: 62,
  currentItem: {
    metadata: {
      chapters: null
    }
  }
};

const chapterProps = {
  ...defaultProps,
  duration: 7206.635102,
  currentTime: 3400,
  currentItem: {
    metadata: {
      chapters
    }
  }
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

export const Chapters = {
  args: {
    ...chapterProps
  },
  parameters: {
    ...defaultParams
  }
};

export const ChaptersDark = {
  args: {
    ...chapterProps
  },
  parameters: {
    ...defaultParams,
    isDark: true
  }
};
