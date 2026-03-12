import { html, nothing } from 'lit';
import { NotificationAlert } from '@outbook/webcomponents-notification-alert';

export function renderDescription({ description, descriptionId, testId }) {
  return description
    ? html`
        <div class="form-element__description form-element__description--info">
          ${NotificationAlert({
            text: description,
            type: 'info',
            size: 'small',
            descriptionId,
            testId: testId ? `description-${testId}` : null
          })}
        </div>
      `
    : nothing;
}
