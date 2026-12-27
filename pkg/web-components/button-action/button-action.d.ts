import { LitElement, SVGTemplateResult, TemplateResult } from 'lit';

export type ButtonActionIcons = Record<string, SVGTemplateResult>;

export interface ButtonActionProps {
  text?: string;
  label?: string;
  icon?: string;
  icons?: ButtonActionIcons;
  isDisabled?: boolean;
  extraClasses?: string;
  testId?: string;
  id?: string;
  truncateText?: boolean;
  eventFn?: (event: ButtonActionInteractionEvent) => void;
}

export interface ButtonActionInteractionDetail {
  originalEvent: Event;
}

export type ButtonActionInteractionEvent =
  CustomEvent<ButtonActionInteractionDetail>;

export class ComponentButtonAction extends LitElement {
  text: string;
  icon: string | null;
  icons: ButtonActionIcons;
  disabled: boolean;
  label: string | null;
  truncateText: boolean;
  testId: string | null;
  focus(): void;
  render(): TemplateResult;
}

export function ButtonAction(props: ButtonActionProps): TemplateResult;

declare global {
  interface HTMLElementTagNameMap {
    'outbook-button-action': ComponentButtonAction;
  }
}
