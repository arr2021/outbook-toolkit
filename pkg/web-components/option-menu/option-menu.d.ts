import { LitElement, SVGTemplateResult, TemplateResult } from 'lit';

export interface OptionMenuOption {
  value?: string;
  locale?: string;
  name: string;
  href?: string;
  isCurrent?: boolean;
  image?: string;
  icon?: SVGTemplateResult;
}

export interface OptionMenuProps {
  label?: string;
  options?: OptionMenuOption[];
  eventFn?: (event: OptionMenuInteractionEvent) => void;
}

export interface OptionMenuInteractionDetail {
  option: OptionMenuOption;
  originalEvent: Event;
}

export type OptionMenuInteractionEvent =
  CustomEvent<OptionMenuInteractionDetail>;

export class ComponentOptionMenu extends LitElement {
  label: string;
  options: OptionMenuOption[];
  isOpen: boolean;
  render(): TemplateResult;
}

export function OptionMenu(props: OptionMenuProps): TemplateResult;

declare global {
  interface HTMLElementTagNameMap {
    'outbook-option-menu': ComponentOptionMenu;
  }
}
