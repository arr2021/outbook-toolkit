import { afterEach, describe, expect, it } from 'vitest';
import './form-group-radio.js';

const settle = () => new Promise(resolve => setTimeout(resolve, 0));

const items = [
  { value: 'a', label: 'A' },
  { value: 'b', label: 'B', isDisabled: true }
];

const inputs = element => [...element.shadowRoot.querySelectorAll('input')];

async function create(attributes = {}) {
  const element = document.createElement('outbook-form-group-radio');
  for (const [name, value] of Object.entries(attributes)) {
    element.setAttribute(name, value);
  }
  document.body.append(element);
  await settle();
  return element;
}

afterEach(() => document.body.replaceChildren());

describe('outbook-form-group-radio', () => {
  it('renders without props and accepts them later', async () => {
    const element = await create();
    expect(inputs(element)).toHaveLength(0);

    element.props = { items };
    await settle();
    expect(inputs(element)).toHaveLength(2);
  });

  it('follows currentValue changes, also after user selection', async () => {
    const element = await create();
    element.props = { items, currentValue: 'b' };
    await settle();
    expect(inputs(element)[1].checked).toBe(true);

    inputs(element)[0].click();
    await settle();
    element.props = { items, currentValue: 'b' };
    await settle();
    expect(inputs(element)[0].checked).toBe(true);

    element.props = { items, currentValue: 'a' };
    await settle();
    element.props = { items, currentValue: 'b' };
    await settle();
    expect(inputs(element)[1].checked).toBe(true);
  });

  it('disables items with isDisabled', async () => {
    const element = await create();
    element.props = { items };
    await settle();
    expect(inputs(element).map(input => input.disabled)).toEqual([false, true]);
  });

  it('names the group from an external labelledby element', async () => {
    document.body.innerHTML = '<span id="group-label">Colour</span>';
    const element = await create({ labelledby: 'group-label' });
    const group = element.shadowRoot.querySelector('[role="radiogroup"]');
    expect(group.getAttribute('aria-label')).toBe('Colour');
  });
});
