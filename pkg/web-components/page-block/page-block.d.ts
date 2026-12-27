import { LitElement, SVGTemplateResult, TemplateResult } from 'lit';

export type PageBlockHeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
export type PageBlockTitleSize = 'S' | 'M' | 'L';
export type PageBlockIcons = Record<string, SVGTemplateResult>;

export interface PageBlockInteractionDetail {
  originalEvent: Event;
}

export type PageBlockInteractionEvent = CustomEvent<PageBlockInteractionDetail>;

export interface PageBlockLink {
  text?: string;
  label?: string;
  url?: string;
  icon?: string | null;
  icons?: PageBlockIcons;
  target?: string;
  title?: string;
  generated?: boolean;
  isButton?: boolean;
  isDisabled?: boolean;
  extraClasses?: string;
  id?: string;
  eventFn?: (event: PageBlockInteractionEvent) => void;
  navigateFn?: (options: {
    url: string;
    cb: (options: { ev: Event }) => void;
  }) => (event: Event) => void;
}

export interface PageBlockProps {
  title?: string;
  subtitle?: string;
  headingLevel?: PageBlockHeadingLevel;
  titleSize?: PageBlockTitleSize;
  link?: PageBlockLink;
  content?: () => TemplateResult;
  headerSlot?: () => TemplateResult;
  hasAccent?: boolean;
  isHero?: boolean;
  isDecorative?: boolean;
  extraClasses?: string;
  testId?: string;
}

export class ComponentPageBlock extends LitElement {
  title: string;
  subtitle: string;
  headingLevel: PageBlockHeadingLevel;
  titleSize: PageBlockTitleSize;
  link: PageBlockLink;
  hasAccent: boolean;
  isHero: boolean;
  isDecorative: boolean;
  hasHeaderSlot(): boolean;
  render(): TemplateResult;
}

export function PageBlock(props: PageBlockProps): TemplateResult;

declare global {
  interface HTMLElementTagNameMap {
    'outbook-page-block': ComponentPageBlock;
  }
}
