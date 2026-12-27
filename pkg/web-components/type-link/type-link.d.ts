import { LitElement, SVGTemplateResult, TemplateResult } from 'lit';

export type TypeLinkTarget = '_blank' | '_self' | '_parent' | '_top';
export type TypeLinkIcons = Record<string, SVGTemplateResult>;

export interface TypeLinkInteractionDetail {
  originalEvent: Event;
}

export type TypeLinkInteractionEvent = CustomEvent<TypeLinkInteractionDetail>;
export type TypeLinkNavigateFn = (options: {
  url: string;
  cb: (options: { ev: Event }) => void;
}) => (event: Event) => void;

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
  navigateFn?: TypeLinkNavigateFn;
}

export class ComponentTypeLink extends LitElement {
  text: string;
  label: string;
  url: string;
  icon: string | null;
  icons: TypeLinkIcons | null;
  target: string | null;
  title: string;
  generated: boolean;
  isButton: boolean;
  isDisabled: boolean;
  navigate: TypeLinkNavigateFn | null;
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
