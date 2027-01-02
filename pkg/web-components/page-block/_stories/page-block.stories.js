import { html } from 'lit';
import { expect } from 'storybook/test';
import { PageBlock } from '../page-block.js';
import { defaultDecorator } from '../../../../src/stories/js/decorators.js';
import {
  expectDecoratorTheme,
  getHostElement,
  getShadowElement,
  getShadowRoot
} from '../../../../src/stories/js/story-test-helpers.js';
import { news } from '@outbook/icons';
import {
  ALLOWED_HEADING_LEVELS,
  DEFAULT_HEADING_LEVEL,
  TITLE_SIZE_LIST,
  DEFAULT_TITLE_SIZE
} from '../_lib/constants.js';

export default {
  component: 'outbook-page-block',
  title: 'Components/PageBlock',
  tags: ['autodocs'],
  decorators: [defaultDecorator],
  render: args => PageBlock(args),
  argTypes: {
    title: String,
    subtitle: String,
    headingLevel: {
      options: ALLOWED_HEADING_LEVELS,
      control: {
        type: 'select'
      }
    },
    hasAccent: Boolean,
    isHero: Boolean,
    isDecorative: Boolean,
    link: Object,
    content: Function,
    headerSlot: Function,
    titleSize: {
      options: TITLE_SIZE_LIST,
      control: {
        type: 'select'
      }
    }
  }
};

const defaultProps = {
  title: 'Block title',
  subtitle: 'Block subtitle text goes here',
  headingLevel: DEFAULT_HEADING_LEVEL,
  content: () => html`Empty message content`,
  titleSize: DEFAULT_TITLE_SIZE,
  link: {
    text: 'Link text',
    icon: 'news',
    icons: { news },
    isButton: false,
    eventFn: () => {
      alert('Link clicked');
    }
  },
  hasAccent: false,
  isHero: false,
  isDecorative: false
};

const defaultParams = {
  isDark: false,
  accent: 'indigo'
};

const imageDecorator = (Story, { parameters }) =>
  html`<div
    style="padding: 4rem 2rem; background: url('assets/images/${parameters.image}') center / cover;"
  >
    ${Story()}
  </div>`;

const play = async ({ canvasElement, args, parameters }) => {
  const host = await getHostElement(canvasElement, 'outbook-page-block');
  const shadow = await getShadowRoot(host);
  const main = await getShadowElement(shadow, '.page-block');
  await expect(main.classList.contains('has-accent')).toBe(
    Boolean(args.hasAccent)
  );
  await expect(Boolean(shadow.querySelector('.page-block__header'))).toBe(
    !args.isDecorative
  );
  await expectDecoratorTheme(canvasElement, parameters);
};

function story(args = {}, parameters = {}, extra = {}) {
  return {
    args: { ...defaultProps, ...args },
    parameters: { ...defaultParams, ...parameters },
    play,
    ...extra
  };
}

const onImage = (args, parameters) =>
  story(args, parameters, { decorators: [imageDecorator] });

export const Default = story();

export const Dark = story({}, { isDark: true });

export const WithHeaderSlot = story({
  link: { ...defaultProps.link, text: '' },
  headerSlot: () =>
    html`<button
      type="button"
      data-test-id="page-block-header-action"
      @click=${() => alert('Header action clicked')}
    >
      Header action
    </button>`
});

export const Accent = story({ hasAccent: true, isHero: true });

export const AccentDark = story(
  { hasAccent: true, isHero: true },
  { isDark: true }
);

export const TitleSizeSmall = story({ titleSize: 'S' });

export const TitleSizeLarge = story({ titleSize: 'L' });

export const Decorative = story({ isDecorative: true });

export const OnImage = onImage({}, { image: 'bg-0.jpg' });

export const OnImageDark = onImage({}, { image: 'bg-1.jpg', isDark: true });

export const AccentOnImage = onImage(
  { hasAccent: true, isHero: true },
  { image: 'bg-2.jpg' }
);

export const AccentOnImageDark = onImage(
  { hasAccent: true, isHero: true },
  { image: 'bg-3.jpg', isDark: true }
);
