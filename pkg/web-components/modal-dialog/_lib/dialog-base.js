import { render } from 'lit';
import { v4 as uuid } from 'uuid';
import { isEventClick, isKeyEnterOrKeySpace, isKeyEscape } from '@outbook/a11y';

const inertElements = new Map();
let bodyScrollLocks = 0;
let previousBodyOverflow = '';

function makeBackgroundInert(portalElement) {
  const affectedElements = [];
  let currentElement = portalElement;

  while (currentElement.parentElement) {
    for (const sibling of currentElement.parentElement.children) {
      if (sibling === currentElement) continue;

      const state = inertElements.get(sibling);
      if (state) {
        state.count += 1;
      } else {
        inertElements.set(sibling, {
          count: 1,
          wasInert: Boolean(sibling.inert)
        });
        sibling.inert = true;
      }
      affectedElements.push(sibling);
    }
    currentElement = currentElement.parentElement;
  }

  return () => {
    for (const element of affectedElements) {
      const state = inertElements.get(element);
      if (!state) continue;

      state.count -= 1;
      if (state.count === 0) {
        element.inert = state.wasInert;
        inertElements.delete(element);
      }
    }
  };
}

function lockBodyScroll() {
  if (bodyScrollLocks === 0) {
    previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
  }
  bodyScrollLocks += 1;

  return () => {
    bodyScrollLocks -= 1;
    if (bodyScrollLocks === 0) {
      document.body.style.overflow = previousBodyOverflow;
    }
  };
}

export function DialogBase(props) {
  const { localComponent } = props;
  const baseId = uuid();
  const { origin, portalWrapperId = null } = props;
  const originElement =
    document.getElementById(origin) || document.activeElement;
  const portalElement = document.createElement('div');
  portalElement.setAttribute('id', `portal-${baseId}`);
  if (portalWrapperId) {
    document.getElementById(portalWrapperId).appendChild(portalElement);
  } else {
    document.body.appendChild(portalElement);
  }
  const restoreBackground = makeBackgroundInert(portalElement);
  const unlockBodyScroll = portalWrapperId ? () => {} : lockBodyScroll();
  let isOpen = true;

  function closeDialog() {
    if (!isOpen) return;
    isOpen = false;
    portalElement.remove();
    restoreBackground();
    unlockBodyScroll();
    if (
      originElement?.isConnected &&
      typeof originElement.focus === 'function'
    ) {
      originElement.focus();
    }
  }

  const handlers = {
    close: ev => {
      if (!ev || isEventClick(ev) || isKeyEnterOrKeySpace(ev)) {
        ev?.preventDefault();
        closeDialog();
      }
    },
    escape: ev => {
      if (isKeyEscape(ev)) {
        ev.preventDefault();
        ev.stopPropagation();
        closeDialog();
      }
    }
  };
  render(localComponent({ ...props, baseId, handlers }), portalElement);
}
