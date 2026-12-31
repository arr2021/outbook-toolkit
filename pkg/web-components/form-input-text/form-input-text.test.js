import { afterEach, describe, expect, it, vi } from 'vitest';
import './form-input-text.js';

async function settle() {
  await new Promise(resolve => setTimeout(resolve, 0));
}

async function createField(attributes = {}) {
  const element = document.createElement('outbook-form-input-text');
  for (const [name, value] of Object.entries(attributes)) {
    element.setAttribute(name, value);
  }
  document.body.append(element);
  await settle();
  return {
    element,
    input: element.shadowRoot.querySelector('input')
  };
}

afterEach(async () => {
  document.body.replaceChildren();
  await settle();
  vi.restoreAllMocks();
});

describe('outbook-form-input-text internal input access', () => {
  it('applies input-value on mount and exposes getValue/reset', async () => {
    const { element, input } = await createField({
      'input-value': 'hello'
    });

    expect(input.value).toBe('hello');
    expect(element.getValue()).toBe('hello');

    element.reset();
    expect(element.getValue()).toBe('');
    expect(element.getAttribute('input-value')).toBe('');
  });

  it('focus() focuses the internal input', async () => {
    const { element, input } = await createField();

    element.focus();
    expect(element.shadowRoot.activeElement).toBe(input);
  });

  it('validates against the internal input on mount', async () => {
    const { element } = await createField({
      required: 'required',
      'input-name': 'query'
    });

    // Initial validation runs ~100ms after mount and only finds the input
    // through the shadow root.
    const validated = new Promise(resolve =>
      element.addEventListener('validated', resolve, { once: true })
    );
    const ev = await validated;
    expect(ev.detail.isValid).toBe(false);
  });
});

describe('outbook-form-input-text events', () => {
  it('dispatches input-change with the current value', async () => {
    const { element, input } = await createField();
    const onInput = vi.fn();
    element.addEventListener('input-change', onInput);

    input.value = 'abc';
    input.dispatchEvent(new Event('input', { bubbles: true }));

    expect(onInput).toHaveBeenCalledTimes(1);
    expect(onInput.mock.calls[0][0].detail.value).toBe('abc');
    expect(onInput.mock.calls[0][0].detail.originalEvent.type).toBe('input');
    expect(onInput.mock.calls[0][0].composed).toBe(true);
  });

  it('dispatches input-submit on Enter with the current value', async () => {
    const { element, input } = await createField();
    const onSubmit = vi.fn();
    element.addEventListener('input-submit', onSubmit);

    input.value = 'abcd';
    input.dispatchEvent(
      new KeyboardEvent('keydown', {
        key: 'a',
        bubbles: true,
        cancelable: true
      })
    );
    expect(onSubmit).not.toHaveBeenCalled();

    input.dispatchEvent(
      new KeyboardEvent('keydown', {
        key: 'Enter',
        bubbles: true,
        cancelable: true
      })
    );
    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit.mock.calls[0][0].detail.value).toBe('abcd');
    expect(onSubmit.mock.calls[0][0].detail.originalEvent.key).toBe('Enter');
  });

  it('does not dispatch input-submit while an IME composition is active', async () => {
    const { element, input } = await createField();
    const onSubmit = vi.fn();
    element.addEventListener('input-submit', onSubmit);

    input.dispatchEvent(
      new KeyboardEvent('keydown', {
        key: 'Enter',
        bubbles: true,
        cancelable: true,
        isComposing: true
      })
    );
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('keeps dispatching input-keyup for backward compatibility', async () => {
    const { element, input } = await createField();
    const onKeyup = vi.fn();
    element.addEventListener('input-keyup', onKeyup);

    input.dispatchEvent(
      new KeyboardEvent('keyup', { key: 'a', bubbles: true })
    );

    expect(onKeyup).toHaveBeenCalledTimes(1);
    expect(onKeyup.mock.calls[0][0].detail.originalEvent.key).toBe('a');
  });
});

describe('outbook-form-input-text controlled value', () => {
  it('does not rewrite the value the user already typed', async () => {
    const { element, input } = await createField();

    input.value = 'abcd';
    const descriptor = Object.getOwnPropertyDescriptor(
      HTMLInputElement.prototype,
      'value'
    );
    const setter = vi.fn(descriptor.set);
    Object.defineProperty(input, 'value', {
      configurable: true,
      get: descriptor.get,
      set: setter
    });

    element.setAttribute('input-value', 'abcd');
    await settle();

    expect(setter).not.toHaveBeenCalled();
    expect(input.value).toBe('abcd');
  });

  it('writes the attribute value when it differs from the input value', async () => {
    const { element, input } = await createField({
      'input-value': 'first'
    });

    expect(input.value).toBe('first');

    element.setAttribute('input-value', 'second');
    await settle();

    expect(input.value).toBe('second');
  });

  it('leaves user input alone while the attribute is unchanged', async () => {
    const { element, input } = await createField({
      'input-value': 'start'
    });

    input.value = 'start typing more';
    // Trigger a re-render through an unrelated attribute change.
    element.setAttribute('label', 'Query');
    await settle();

    expect(input.value).toBe('start typing more');
  });
});

describe('outbook-form-input-text accessibility', () => {
  it('forwards autocomplete to the internal input', async () => {
    const { element, input } = await createField({
      type: 'password',
      autocomplete: 'current-password'
    });

    expect(input.getAttribute('autocomplete')).toBe('current-password');

    element.setAttribute('autocomplete', 'new-password');
    await settle();
    expect(input.getAttribute('autocomplete')).toBe('new-password');
  });

  it.each([{}, { autocomplete: '' }])(
    'omits autocomplete when not set: %o',
    async attributes => {
      const { input } = await createField(attributes);

      expect(input.hasAttribute('autocomplete')).toBe(false);
    }
  );

  it('names the input from an external labelledby element', async () => {
    const external = document.createElement('span');
    external.id = 'external-label';
    external.textContent = 'Nickname';
    document.body.append(external);

    const { input } = await createField({ labelledby: 'external-label' });

    expect(input.getAttribute('aria-label')).toBe('Nickname');
  });

  it('uses distinct error and description ids', async () => {
    const { element, input } = await createField({
      required: 'required',
      description: 'Help'
    });

    input.dispatchEvent(new FocusEvent('blur'));
    await settle();

    const ids = input.getAttribute('aria-describedby').split(' ');
    expect(new Set(ids).size).toBe(2);
    for (const id of ids) {
      expect(element.shadowRoot.querySelectorAll(`[id="${id}"]`)).toHaveLength(
        1
      );
    }
  });
});
