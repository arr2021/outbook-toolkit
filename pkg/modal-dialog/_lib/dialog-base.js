import { render } from 'lit';
import { v4 as uuid } from 'uuid';
import {
  isEventClick,
  isKeyEnterOrKeySpace,
  isKeyEscape
} from 'a11y-key-conjurer';

export function DialogBase(props) {
  const { localComponent } = props;
  const baseId = uuid();
  const { origin, portalWrapperId = null } = props;
  const portalElement = document.createElement('div');
  portalElement.setAttribute('id', `portal-${baseId}`);
  if (portalWrapperId) {
    document.getElementById(portalWrapperId).appendChild(portalElement);
  } else {
    document.body.appendChild(portalElement);
  }

  function closeDialog() {
    portalElement.remove();
    document.getElementById(origin).focus();
  }

  const handlers = {
    close: ev => {
      if (isEventClick(ev) || isKeyEnterOrKeySpace(ev)) {
        ev.preventDefault();
        closeDialog();
      }
    },
    escape: ev => {
      if (isKeyEscape(ev)) {
        closeDialog();
      }
    }
  };
  render(localComponent({ ...props, baseId, handlers }), portalElement);
}
