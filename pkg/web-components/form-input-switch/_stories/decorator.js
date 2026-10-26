import { html } from 'lit';

export const formInputSwitchDecorator = (Story, { args, parameters }) => {
  const { accent = 'indigo', isDark = false } = parameters;
  const eventFn = ev => {
    const statusElement = ev.currentTarget.querySelector(
      '[data-test-id="switch-status"]'
    );
    statusElement.textContent = `Switch is ${
      ev.detail.checked ? 'checked' : 'unchecked'
    }.`;
  };

  return html` <div
    class="storybook-decorator ${
      isDark ? 'is-dark' : 'is-light'
    } accent-${accent}"
    @input-change="${eventFn}"
  >
    <div class="storybook-decorator__inner">${Story()}</div>
    <div class="storybook-decorator__inner">
      <output aria-live="polite" data-test-id="switch-status">
        Switch is ${args.isChecked ? 'checked' : 'unchecked'}.
      </output>
    </div>
  </div>`;
};
