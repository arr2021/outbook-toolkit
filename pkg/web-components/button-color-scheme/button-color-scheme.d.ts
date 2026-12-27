import { LitElement, TemplateResult } from 'lit';

export type ButtonColorSchemeSize = 'auto' | 'XS' | 'S' | 'M' | 'L';
export type ButtonColorSchemeTextVisibility = 'label' | 'visible';
export type ButtonColorSchemeStorageContext = 'session' | 'local';

export interface ButtonColorSchemeProps {
  extraClasses?: string;
  classDark?: string;
  classLight?: string;
  storageContext?: ButtonColorSchemeStorageContext;
  textVisibility?: ButtonColorSchemeTextVisibility;
  lang?: string;
  size?: ButtonColorSchemeSize;
}

export interface ButtonColorSchemeThemeManager {
  AMBIENT_DARK: string;
  AMBIENT_AUTO: string;
  setEventFn(eventFn: (mode: string) => void): void;
  init(): void;
  destroy?(): void;
  toggleAmbient(): void;
}

export class ComponentButtonColorScheme extends LitElement {
  isDark: boolean;
  textVisibility: ButtonColorSchemeTextVisibility;
  size: ButtonColorSchemeSize;
  themeManager: ButtonColorSchemeThemeManager | null;
  lang: string;
  render(): TemplateResult;
}

export function ButtonColorScheme(
  props: ButtonColorSchemeProps
): TemplateResult;

declare global {
  interface HTMLElementTagNameMap {
    'outbook-button-color-scheme': ComponentButtonColorScheme;
  }
}
