import { LitElement, TemplateResult } from 'lit';

export type BadgeDefaultStatus =
  | 'neutral'
  | 'primary'
  | 'success'
  | 'warning'
  | 'danger';

export interface BadgeDefaultProps {
  text: string;
  status?: BadgeDefaultStatus;
  isLive?: boolean;
  extraClasses?: string;
}

export class ComponentBadgeDefault extends LitElement {
  text: string;
  status: BadgeDefaultStatus;
  live: boolean;
  render(): TemplateResult;
}

export function BadgeDefault(props: BadgeDefaultProps): TemplateResult;

declare global {
  interface HTMLElementTagNameMap {
    'outbook-badge-default': ComponentBadgeDefault;
  }
}
