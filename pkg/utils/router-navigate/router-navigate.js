import { isEventClick, isKeyEnter } from '@outbook/a11y';
import { customEventConjurer } from 'custom-event-conjurer';
import { empty } from '@arr2019/empty';

export function navigate({ url, cb = empty }) {
  return ev => {
    if (isEventClick(ev) || isKeyEnter(ev)) {
      ev.preventDefault();
      cb({ ev });
      customEventConjurer({
        name: 'goToRoute',
        detail: { url }
      });
    }
  };
}
