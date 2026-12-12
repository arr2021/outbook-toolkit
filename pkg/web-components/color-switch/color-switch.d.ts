import { LitElement, TemplateResult } from 'lit';

export type ColorSwitchItemValue = string | number;

export interface ColorSwitchItem {
  name: string;
  value: ColorSwitchItemValue;
  code: string;
  disabled?: boolean;
}

export interface ColorSwitchProps {
  label?: string;
  labelSelected?: string;
  lang?: string;
  inputName?: string;
  items?: ColorSwitchItem[];
  selectedValue?: string;
  extraClasses?: string;
  eventFn?: (event: ColorSwitchChangeEvent) => void;
}

export interface ColorSwitchChangeDetail {
  value: string;
  item: ColorSwitchItem;
}

export type ColorSwitchChangeEvent = CustomEvent<ColorSwitchChangeDetail>;

export class ComponentColorSwitch extends LitElement {
  label: string;
  labelSelected: string;
  lang: string;
  inputName: string;
  items: ColorSwitchItem[];
  selectedValue: string;
  readonly normalizedItems: ColorSwitchItem[];
  render(): TemplateResult;
}

export function ColorSwitch(props: ColorSwitchProps): TemplateResult;

declare global {
  interface HTMLElementTagNameMap {
    'outbook-color-switch': ComponentColorSwitch;
  }
}
