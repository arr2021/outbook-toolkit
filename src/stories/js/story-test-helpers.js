import { expect } from 'storybook/test';

export async function getHostElement(canvasElement, tagName) {
  const host = canvasElement.querySelector(tagName);
  await expect(host).not.toBeNull();
  return host;
}

export async function expectDecoratorTheme(canvasElement, parameters = {}) {
  const { isDark = false, accent = 'indigo' } = parameters;
  const expectedColorSchemeClass = `is-${isDark ? 'dark' : 'light'}`;
  const expectedAccentClass = `accent-${accent}`;
  const decoratorElement = canvasElement.querySelector('.storybook-decorator');
  if (!decoratorElement) {
    throw new Error(
      'Expected `.storybook-decorator` to exist. Ensure defaultDecorator is applied to the story.'
    );
  }

  await expectClass(
    decoratorElement,
    expectedColorSchemeClass,
    'theme color-scheme class'
  );
  await expectClass(
    decoratorElement,
    expectedAccentClass,
    'theme accent class'
  );
}

export async function getShadowRoot(hostElement) {
  const shadow = hostElement.shadowRoot;
  await expect(shadow).not.toBeNull();
  return shadow;
}

export async function getShadowElement(shadowRoot, selector) {
  const element = shadowRoot.querySelector(selector);
  await expect(element).not.toBeNull();
  return element;
}

export async function expectClass(element, className, context = 'class') {
  const classes = [...element.classList];
  await expect(
    classes,
    `Expected ${context} "${className}" in classes: [${classes.join(', ')}]`
  ).toContain(className);
}

export async function expectAttribute(element, name, value) {
  await expect(element.getAttribute(name)).toBe(value);
}

export async function expectText(element, value) {
  await expect(element.textContent.trim()).toBe(value);
}
