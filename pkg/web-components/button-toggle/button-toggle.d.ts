import { LitElement, TemplateResult } from 'lit';

export interface ButtonToggleProps {
  text?: string;
  isExpanded?: boolean;
  ariaControls?: string;
  ariaLabel?: string;
  size?: 'S' | 'M' | 'CUSTOM';
  extraClasses?: string;
  eventFn?: (event: CustomEvent<{ originalEvent: Event }>) => void;
}

export class ComponentButtonToggle extends LitElement {
  text: string;
  isExpanded: boolean;
  ariaControls: string | null;
  ariaLabel: string;
  size: 'S' | 'M' | 'CUSTOM';
  render(): TemplateResult;
}

export function ButtonToggle(props: ButtonToggleProps): TemplateResult;

declare global {
  interface HTMLElementTagNameMap {
    'outbook-button-toggle': ComponentButtonToggle;
  }
}
