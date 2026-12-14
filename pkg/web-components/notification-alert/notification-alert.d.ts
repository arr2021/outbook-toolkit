import { LitElement, TemplateResult } from 'lit';

export type NotificationAlertType = 'info' | 'success' | 'error' | 'warning';
export type NotificationAlertSize = 'small' | 'medium';

export interface NotificationAlertProps {
  type?: NotificationAlertType;
  text: string;
  size?: NotificationAlertSize;
  testId?: string;
  extraClasses?: string;
  descriptionId?: string;
}

export class ComponentNotificationAlert extends LitElement {
  text: string;
  type: NotificationAlertType;
  size: NotificationAlertSize;
  testId: string | null;
  render(): TemplateResult;
}

export function NotificationAlert(
  props: NotificationAlertProps
): TemplateResult;

declare global {
  interface HTMLElementTagNameMap {
    'outbook-notification-alert': ComponentNotificationAlert;
  }
}
