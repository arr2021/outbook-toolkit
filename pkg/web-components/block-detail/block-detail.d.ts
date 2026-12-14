import { LitElement, TemplateResult } from 'lit';

export interface BlockDetailProps {
  title?: string;
  extraClasses?: string;
  lang?: string;
  isExpanded?: boolean;
  ariaControls?: string;
  ariaLabel?: string;
  size?: 'S' | 'M' | 'CUSTOM';
  content?: unknown;
  eventFn?: (event: CustomEvent) => void;
}

export class ComponentBlockDetail extends LitElement {
  title: string;
  isExpanded: boolean;
  ariaControls: string | null;
  icons: unknown[];
  size: 'S' | 'M' | 'CUSTOM';
  ariaLabel: string;
  lang: string;
  readonly resolvedLocale: string;
  render(): TemplateResult;
}

export function BlockDetail(props: BlockDetailProps): TemplateResult;

declare global {
  interface HTMLElementTagNameMap {
    'outbook-block-detail': ComponentBlockDetail;
  }
}
