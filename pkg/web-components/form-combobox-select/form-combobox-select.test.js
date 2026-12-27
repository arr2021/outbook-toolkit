import { afterEach, describe, expect, it, vi } from 'vitest';
import { render } from 'lit';
import { FormComboboxSelect } from './form-combobox-select.js';

const settle = () => new Promise(resolve => setTimeout(resolve, 0));

const options = [
  { value: '1', label: 'One' },
  { value: '2', label: 'Two', selected: true }
];

async function create(props = {}) {
  const container = document.createElement('div');
  document.body.append(container);
  render(FormComboboxSelect({ options, ...props }), container);
  await settle();
  await settle();
  const element = container.firstElementChild;
  const combobox = element.shadowRoot.querySelector('[role="combobox"]');
  return { element, combobox };
}

const press = (target, key) =>
  target.dispatchEvent(
    new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true })
  );

// jsdom does not implement scrollIntoView
Element.prototype.scrollIntoView = () => {};

afterEach(() => document.body.replaceChildren());

describe('outbook-form-combobox-select', () => {
  it('preselects the option flagged as selected', async () => {
    const { element } = await create();
    expect(element.getValue()).toBe('2');
  });

  it('reset() clears the selection', async () => {
    const validateFn = vi.fn();
    const { element } = await create({ isRequired: true, validateFn });
    validateFn.mockClear();

    element.reset();
    expect(validateFn.mock.calls[0][0].detail.isValid).toBe(false);
    await settle();
    expect(element.getValue()).toBe('');
  });

  it('forwards change events to onChange', async () => {
    const onChange = vi.fn();
    const { combobox } = await create({ onChange });

    press(combobox, 'Enter');
    await settle();
    press(combobox, 'ArrowUp');
    await settle();
    press(combobox, 'Enter');
    expect(onChange.mock.calls[0][0].detail.value).toBe('1');
  });

  it('uses distinct ids and exposes required/invalid state', async () => {
    const { element, combobox } = await create({
      options: ['a'],
      isRequired: true,
      description: 'Help'
    });
    expect(combobox.getAttribute('aria-required')).toBe('true');
    expect(combobox.getAttribute('aria-invalid')).toBe('false');

    combobox.dispatchEvent(new FocusEvent('blur'));
    await settle();
    expect(combobox.getAttribute('aria-invalid')).toBe('true');

    const ids = combobox.getAttribute('aria-describedby').split(' ');
    expect(new Set(ids).size).toBe(2);
    for (const id of ids) {
      expect(element.shadowRoot.querySelectorAll(`[id="${id}"]`)).toHaveLength(
        1
      );
    }
  });

  it('names the combobox from an external labelledby element', async () => {
    document.body.innerHTML = '<span id="external">Fruit</span>';
    const { combobox } = await create({ labelledby: 'external' });
    expect(combobox.getAttribute('aria-label')).toBe('Fruit');
  });
});
