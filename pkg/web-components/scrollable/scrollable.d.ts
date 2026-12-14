import { LitElement, TemplateResult } from 'lit';

export interface ScrollableProps {
  content: () => unknown;
  extraClasses?: string;
  id?: string;
  eventScrollToPlayingItem?: boolean;
  eventScrollToTop?: boolean;
}

export class ComponentScrollable extends LitElement {
  props: ScrollableProps;
  eventScrollToPlayingItem: boolean;
  eventScrollToTop: boolean;
  render(): TemplateResult;
}

export function Scrollable(props: ScrollableProps): TemplateResult;

declare global {
  interface HTMLElementTagNameMap {
    'outbook-scrollable': ComponentScrollable;
  }
}
