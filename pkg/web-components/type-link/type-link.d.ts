import { LitElement, TemplateResult } from 'lit';

export type TypeLinkTarget = '_blank' | '_self' | '_parent' | '_top';
export type TypeLinkIcons = Record<string, string>;

export interface TypeLinkInteractionDetail {
  originalEvent: Event;
}

export type TypeLinkInteractionEvent = CustomEvent<TypeLinkInteractionDetail>;

export interface TypeLinkProps {
  text?: string;
  label?: string;
  url?: string;
  icon?: string | null;
  icons?: TypeLinkIcons;
  target?: TypeLinkTarget | string;
  title?: string;
  generated?: boolean;
  isButton?: boolean;
  isDisabled?: boolean;
  extraClasses?: string;
  id?: string;
  eventFn?: (event: TypeLinkInteractionEvent) => void;
}

export class ComponentTypeLink extends LitElement {
  text: string;
  label: string;
  url: string;
  icon: string | null;
  icons: TypeLinkIcons | null;
  target: string | null;
  title: string | null;
  generated: boolean;
  isButton: boolean;
  isDisabled: boolean;
  readonly resolvedLocale: string;
  focus(): void;
  render(): TemplateResult;
}

export function TypeLink(props: TypeLinkProps): TemplateResult;

declare global {
  interface HTMLElementTagNameMap {
    'outbook-type-link': ComponentTypeLink;
  }
}
