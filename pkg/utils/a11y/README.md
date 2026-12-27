# @outbook/a11y

Check pressed keys and events. All of them returns `true` or `false`, and prevent default action if necessary.

## Referenced text

Copy the text from ID references in the same DOM root. This is useful when an
`aria-labelledby` reference cannot cross a shadow boundary:

```javascript
import { getReferencedText } from '@outbook/a11y';

const label = getReferencedText(element, element.getAttribute('aria-labelledby'));
```

## Click event

```javascript
import { isEventClick } from '@outbook/a11y';

function eventExampleFn(ev) {
  isEventClick(ev);
}
```

## Enter key

```javascript
import { isKeyEnter } from '@outbook/a11y';

function eventExampleFn(ev) {
  isKeyEnter(ev);
}
```

## Space key

```javascript
import { isKeySpace } from '@outbook/a11y';

function eventExampleFn(ev) {
  isKeySpace(ev);
}
```

## Enter key

```javascript
import { isKeyEnter } from '@outbook/a11y';

function eventExampleFn(ev) {
  isKeyEnter(ev);
}
```

## Enter or Space key

```javascript
import { isKeyEnterOrKeySpace } from '@outbook/a11y';

function eventExampleFn(ev) {
  isKeyEnterOrKeySpace(ev);
}
```

## Escape key

```javascript
import { isKeyEscape } from '@outbook/a11y';

function eventExampleFn(ev) {
  isKeyEscape(ev);
}
```

## Home and End keys

```javascript
import { isKeyHome, isKeyEnd } from '@outbook/a11y';

function eventExampleFn(ev) {
  isKeyHome(ev);
  isKeyEnd(ev);
}
```

## Arrow keys

```javascript
import {
  isKeyArrowUp,
  isKeyArrowRight,
  isKeyArrowDown,
  isKeyArrowLeft
} from '@outbook/a11y';

function eventExampleFn(ev) {
  isKeyArrowUp(ev);
  isKeyArrowRight(ev);
  isKeyArrowDown(ev);
  isKeyArrowLeft(ev);
}
```
