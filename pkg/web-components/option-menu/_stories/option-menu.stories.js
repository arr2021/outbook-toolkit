import { OptionMenu } from '../option-menu.js';
import { tallDecorator } from '../../../../src/stories/js/decorators.js';
import { language } from '@outbook/icons';
import { expect } from 'storybook/test';

export default {
  component: 'outbook-option-menu',
  title: 'Components/OptionMenu',
  tags: ['autodocs'],
  decorators: [tallDecorator],
  render: args => OptionMenu(args),
  args: {
    label: String,
    options: Array
  }
};

const buildLanguages = current =>
  [
    { locale: 'en', name: 'English', href: '#', icon: language },
    { locale: 'es', name: 'Español', href: '#', icon: language },
    { locale: 'vi', name: 'Tiếng Việt', href: '#', icon: language }
  ].map(lang => ({ ...lang, isCurrent: lang.locale === current }));

const defaultProps = {
  label: 'Language',
  options: buildLanguages('en')
};

const defaultParams = {
  isDark: false,
  accent: 'indigo'
};

const themeColors = {
  light: {
    focus: 'rgb(0, 0, 255)',
    normal: 'rgb(17, 24, 39)'
  },
  dark: {
    focus: 'rgb(255, 215, 0)',
    normal: 'rgb(248, 250, 252)'
  }
};

function setThemeColors(host, parameters) {
  const colors = themeColors[parameters.isDark ? 'dark' : 'light'];
  host.style.setProperty('--outbook-option-menu--focus-color', colors.focus);
  host.style.setProperty('--outbook-option-menu--link-color', colors.normal);
  host.style.setProperty(
    '--outbook-option-menu--link-color--hover',
    colors.normal
  );
  host.style.setProperty('--outbook-option-menu--link-bg', 'transparent');
  host.style.setProperty(
    '--outbook-option-menu--link-bg--hover',
    'transparent'
  );
  host.style.setProperty('--outbook-option-menu--body-bg-color', 'transparent');
  return colors;
}

function getIconColors(host) {
  const svg = host.shadowRoot.querySelector('svg');
  const style = getComputedStyle(svg);
  return {
    color: getComputedStyle(host).color,
    fill: style.fill
  };
}

async function expectFocusColors(canvasElement, parameters) {
  const host = canvasElement.querySelector('outbook-option-menu');
  const colors = setThemeColors(host, parameters);
  await host.updateComplete;

  const shadow = host.shadowRoot;
  const summary = shadow.querySelector('summary');
  const summaryText = summary.querySelector('span[lang]');
  const summaryIcons = summary.querySelectorAll('outbook-type-icon');
  const details = shadow.querySelector('details');

  summary.focus();
  await expect(summary.matches(':focus-visible')).toBe(true);
  await expect(getComputedStyle(summary).color).toBe(colors.focus);
  await expect(getComputedStyle(summaryText).color).toBe(colors.focus);
  for (const icon of summaryIcons) {
    const iconColors = getIconColors(icon);
    await expect(iconColors.color).toBe(colors.focus);
    await expect(iconColors.fill).toBe(colors.focus);
  }
  const summaryOutline = getComputedStyle(summary);
  await expect(summaryOutline.outlineStyle).not.toBe('none');
  await expect(summaryOutline.outlineColor).toBe(colors.focus);

  details.open = true;
  await host.updateComplete;
  const links = shadow.querySelectorAll('.option-menu__link');
  const focusedLink = links[1];
  focusedLink.focus();
  await expect(focusedLink.matches(':focus-visible')).toBe(true);
  await expect(getComputedStyle(focusedLink).color).toBe(colors.focus);
  await expect(
    getComputedStyle(focusedLink.querySelector('.option-menu__text')).color
  ).toBe(colors.focus);
  const linkIconColors = getIconColors(
    focusedLink.querySelector('outbook-type-icon')
  );
  await expect(linkIconColors.color).toBe(colors.focus);
  await expect(linkIconColors.fill).toBe(colors.focus);
  await expect(getComputedStyle(links[2]).color).toBe(colors.normal);
  const linkOutline = getComputedStyle(focusedLink);
  await expect(linkOutline.outlineStyle).not.toBe('none');
  await expect(linkOutline.outlineColor).toBe(colors.focus);
}

export const Default = {
  args: { ...defaultProps },
  parameters: { ...defaultParams },
  play: async ({ canvasElement, parameters }) => {
    await expectFocusColors(canvasElement, parameters);
  }
};

export const Theme = {
  args: {
    label: 'Theme',
    options: [
      {
        value: 'auto',
        name: 'Automatic',
        image: '/assets/images/icon-theme-auto.svg',
        isCurrent: true
      },
      {
        value: 'light',
        name: 'Light',
        image: '/assets/images/icon-theme-light.svg'
      },
      {
        value: 'dark',
        name: 'Dark',
        image: '/assets/images/icon-theme-dark.svg'
      }
    ]
  },
  parameters: { ...defaultParams }
};

export const Dark = {
  args: { ...defaultProps },
  parameters: { ...defaultParams, isDark: true },
  play: async ({ canvasElement, parameters }) => {
    await expectFocusColors(canvasElement, parameters);
  }
};
