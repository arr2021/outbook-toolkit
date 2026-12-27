# format-bitrate

Import and use it:

```javascript
import {
  formatBitrateDecimal,
  formatBitrateBinary
} from '@outbook/format-bitrate';

// Output in an English locale
formatBitrateDecimal({ bitrate: 128000 }); // "128.00 Kbps"
formatBitrateDecimal({ bitrate: 2500000 }); // "2.50 Mbps"
formatBitrateBinary({ bitrate: 2048 }); // "2.00 Kibps"
formatBitrateBinary({ bitrate: 1048576 }); // "1.00 Mibps"
```

Invalid or negative values return `null`.
