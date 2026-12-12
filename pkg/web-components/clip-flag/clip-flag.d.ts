import { LitElement, TemplateResult } from 'lit';

export type ClipFlagRatio = 'natural' | 'square';
export type ClipFlagSize = 'CUSTOM' | 'XS' | 'S' | 'M' | 'L' | 'XL';

export interface ClipFlagProps {
  code: string;
  ratio?: ClipFlagRatio;
  size?: ClipFlagSize;
  extraClasses?: string;
}

export class ComponentClipFlag extends LitElement {
  code: string;
  size: ClipFlagSize;
  ratio: ClipFlagRatio;
  render(): TemplateResult;
}

export function ClipFlag(props: ClipFlagProps): TemplateResult;

declare global {
  interface HTMLElementTagNameMap {
    'outbook-clip-flag': ComponentClipFlag;
  }
}
