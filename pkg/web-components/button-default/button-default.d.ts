import { LitElement, SVGTemplateResult, TemplateResult } from 'lit';

export type ButtonDefaultRole = 'button' | 'link';
export type ButtonDefaultSize = 'default' | 'compact';
export type ButtonDefaultStatus = 'disabled';

export type ButtonDefaultIcons = Record<string, SVGTemplateResult>;

export interface ButtonDefaultProps {
  text?: string;
  label?: string;
  icon?: string;
  icons?: ButtonDefaultIcons;
  isDisabled?: boolean;
  role?: ButtonDefaultRole;
  size?: ButtonDefaultSize;
  extraClasses?: string;
  testId?: string;
  id?: string;
  truncateText?: boolean;
  eventFn?: (event: ButtonDefaultInteractionEvent) => void;
}

export interface ButtonDefaultInteractionDetail {
  originalEvent: Event;
}

export type ButtonDefaultInteractionEvent =
  CustomEvent<ButtonDefaultInteractionDetail>;

export class ComponentButtonDefault extends LitElement {
  text: string;
  label: string;
  icon: string;
  icons: ButtonDefaultIcons;
  status: ButtonDefaultStatus | '';
  size: ButtonDefaultSize;
  buttonRole: ButtonDefaultRole;
  testId: string;
  truncateText: boolean;
  focus(): void;
  render(): TemplateResult;
}

export function ButtonDefault(props: ButtonDefaultProps): TemplateResult;

declare global {
  interface HTMLElementTagNameMap {
    'outbook-button-default': ComponentButtonDefault;
  }
}
