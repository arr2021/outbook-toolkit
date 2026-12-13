import { html } from 'lit';
import { contentShort } from '../../../../src/stories/js/story-content.js';

export const buttonToggleDecorator = (Story, { args, parameters }) => {
  const { accent = 'indigo', isDark = false } = parameters;
  const contentId = args.ariaControls || 'details';

  const handleInteraction = ev => {
    const button = ev.currentTarget;
    const decorator = button.closest('.storybook-decorator');
    const content = decorator.querySelector(`#${contentId}`);
    if (!button || !content) return;

    const isExpanded = !button.isExpanded;
    button.isExpanded = isExpanded;
    button.text = isExpanded ? 'Hide details' : 'Show details';
    content.hidden = !isExpanded;
  };

  args.eventFn = handleInteraction;

  return html`
    <div
      class="storybook-decorator ${
        isDark ? 'is-dark' : 'is-light'
      } accent-${accent}"
    >
      <div class="storybook-decorator__inner">
        <div>${Story()}</div>
        <div id="${contentId}" class="mt-4" ?hidden=${!args.isExpanded}>
          ${contentShort}
        </div>
      </div>
    </div>
  `;
};
