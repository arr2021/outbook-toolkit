# format-string

Import and use it:

```javascript
import { formatString } from '@outbook/format-string';

formatString(
  'Hello [0], you have {count} new messages from {sender}',
  ['Alice'],
  {
    count: 5,
    sender: 'Bob'
  }
);

// "Hello Alice, you have 5 new messages from Bob"
```
