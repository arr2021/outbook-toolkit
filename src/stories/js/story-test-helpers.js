import { expect } from 'storybook/test';

export async function getHostElement(canvasElement, tagName) {
  const host = canvasElement.querySelector(tagName);
  await expect(host).not.toBeNull();
  return host;
}

export async function expectDecoratorTheme(canvasElement, parameters) {
  const decoratorElement = canvasElement.querySelector('.storybook-decorator');
  await expect(decoratorElement).not.toBeNull();
  await expectClass(
    decoratorElement,
    `is-${parameters.isDark ? 'dark' : 'light'}`
  );
  await expectClass(decoratorElement, `accent-${parameters.accent}`);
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

export async function expectClass(element, className) {
  await expect(element.classList.contains(className)).toBe(true);
}

export async function expectAttribute(element, name, value) {
  await expect(element.getAttribute(name)).toBe(value);
}

export async function expectText(element, value) {
  await expect(element.textContent.trim()).toBe(value);
}
