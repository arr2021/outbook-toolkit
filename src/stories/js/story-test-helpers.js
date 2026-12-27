import { expect, waitFor } from 'storybook/test';

export async function getHostElement(canvasElement, tagName) {
  return waitFor(() => {
    const host = canvasElement.querySelector(tagName);
    expect(host).not.toBeNull();
    return host;
  });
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
  return waitFor(() => {
    expect(hostElement.shadowRoot).not.toBeNull();
    return hostElement.shadowRoot;
  });
}

export async function getShadowElement(shadowRoot, selector) {
  return waitFor(() => {
    const element = findInShadowRoots(shadowRoot, selector);
    expect(element).not.toBeNull();
    return element;
  });
}

function findInShadowRoots(root, selector) {
  const direct = root.querySelector(selector);
  if (direct) return direct;

  const pending = [...root.querySelectorAll('*')];
  while (pending.length) {
    const element = pending.shift();
    if (element.shadowRoot) {
      const nested = findInShadowRoots(element.shadowRoot, selector);
      if (nested) return nested;
    }
  }
  return null;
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
