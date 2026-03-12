import { html, nothing } from 'lit';
import { NotificationAlert } from '@outbook/webcomponents-notification-alert';

export function renderError({
  inputInvalid,
  validateMessage,
  literals,
  descriptionId,
  testId
}) {
  return inputInvalid
    ? html`
        <div class="form-element__description form-element__description--error">
          ${NotificationAlert({
            text: validateMessage || literals.validation.fieldMandatory,
            type: 'error',
            size: 'small',
            descriptionId,
            testId: testId ? `validation-error-${testId}` : null
          })}
        </div>
      `
    : nothing;
}
