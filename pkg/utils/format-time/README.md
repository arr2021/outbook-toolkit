# @outbook/format-time

This package provides functions to format time in ISO and human-readable formats.

## Installation

```bash
npm install @outbook/format-time
```

## Usage

The package exports 2 functions:

- `readable(time)`: returns the formatted human-readable string.
- `iso(time)`: returns the formatted ISO string.

```javascript
import { iso, readable } from '@outbook/format-time';

iso(245); // pass time in seconds, 245 -> PT4M5S
readable(245); // pass time in seconds, 245 -> 04:05
```
