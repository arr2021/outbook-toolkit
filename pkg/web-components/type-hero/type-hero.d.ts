import { LitElement, TemplateResult } from 'lit';

export type TypeHeroSize = 'S' | 'M' | 'L';
export type TypeHeroWeight =
  | 'thin'
  | 'extra-light'
  | 'light'
  | 'regular'
  | 'medium'
  | 'semi-bold'
  | 'bold'
  | 'extra-bold'
  | 'black';

export interface TypeHeroProps {
  primary?: string;
  secondary?: string;
  size?: TypeHeroSize;
  weight?: TypeHeroWeight;
  extraClasses?: string;
}

export class TypeHeroComponent extends LitElement {
  primary?: string;
  secondary?: string;
  size?: TypeHeroSize;
  weight?: TypeHeroWeight;
  connectedCallback(): void;
  render(): TemplateResult;
}

export function TypeHero(props: TypeHeroProps): TemplateResult;

declare global {
  interface HTMLElementTagNameMap {
    'outbook-type-hero': TypeHeroComponent;
  }
}
