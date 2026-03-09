import { html } from 'lit';
import { NotificationAlert } from '@outbook/webcomponents-notification-alert';

export function renderError({
  validateMessage,
  literals,
  descriptionId,
  testId
}) {
  return html`
    <div class="form-combobox-select__error">
      ${NotificationAlert({
        text: validateMessage || literals.validation.fieldMandatory,
        type: 'error',
        size: 'small',
        descriptionId,
        testId: testId ? `validation-error-${testId}` : null
      })}
    </div>
  `;
}
