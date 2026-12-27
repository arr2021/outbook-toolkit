export function isEventClick(ev: Event): boolean;

export function isKeySpace(ev: KeyboardEvent): boolean;

export function isKeyEnter(ev: KeyboardEvent): boolean;

export function isKeyEnterOrKeySpace(ev: KeyboardEvent): boolean;

export function isKeyEscape(ev: KeyboardEvent): boolean;

export function isKeyArrowLeft(ev: KeyboardEvent): boolean;

export function isKeyArrowRight(ev: KeyboardEvent): boolean;

export function isKeyArrowDown(ev: KeyboardEvent): boolean;

export function isKeyArrowUp(ev: KeyboardEvent): boolean;

export function isKeyEnd(ev: KeyboardEvent): boolean;

export function isKeyHome(ev: KeyboardEvent): boolean;

export const selectorFosusables: string;

export function getFocusableElements(element: ParentNode): Element[];

export function getReferencedText(
  element: Node,
  ids: string | null | undefined
): string | undefined;
