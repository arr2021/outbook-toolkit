# @arr2019/scss-to-js

Convert SCSS files to JavaScript Lit CSS templates with dependency tracking and optional watch mode.

## Features

- 🎨 **SCSS to Lit CSS**: Compiles SCSS files to JavaScript modules using Lit's `css` template tag
- 🔗 **Dependency Tracking**: Maintains a dependency graph to detect and recompile affected files when dependencies change
- 👀 **Watch Mode**: Optional file watching for development workflows
- 🔧 **PostCSS Integration**: Automatically applies autoprefixer for vendor prefixes
- 🎨 **Configurable Output**: Generates CSS using Sass `expanded` by default, or `compressed` when requested
- 🧹 **Linter Comment Control**: Emits the matching disable comment for `oxlint` or `eslint`

## Usage

### Basic Compilation

```javascript
import { scssToJs } from '@arr2019/scss-to-js';

// Compile all SCSS style files
await scssToJs();
```

### With Options

```javascript
import { scssToJs } from '@arr2019/scss-to-js';

// Compile with custom patterns, watch mode, and expanded/compressed output
const watcher = await scssToJs({
  watch: true,
  entryPattern: 'src/**/*.style.scss',
  watchPattern: 'src/**/*.scss',
  style: 'compressed',
  linter: 'eslint'
});

// Stop watching when done
watcher.close();
```

### Options

- **`watch`** (boolean, default: `false`): Enable file watching for automatic recompilation
- **`entryPattern`** (string, default: `'pkg/**/*.style.scss'`): Glob pattern for SCSS files to compile
- **`watchPattern`** (string, default: `'pkg/**/*.scss'`): Glob pattern for files to watch (includes dependencies)
- **`style`** (`'expanded' | 'compressed'`, default: `'expanded'`): Sass output style for generated CSS
- **`linter`** (`'oxlint' | 'eslint'`, default: `'oxlint'`): Choose the disable comment emitted at the top of each generated JS file

## How It Works

1. **Initial Compilation**: Scans for `.style.scss` files matching `entryPattern` and compiles them
2. **Dependency Tracking**: Maintains a graph of SCSS dependencies using Sass's loaded URLs
3. **Smart Recompilation**: When a SCSS file changes, automatically recompiles all files that depend on it
4. **Output Format**: Generates `.js` files with the same base name, containing Lit CSS templates
5. **Errors**: Without `watch`, the promise rejects if any file fails to compile; in watch mode errors are only logged

### Output Example

For `button.style.scss`:

```scss
$primary: #0066cc;

button {
  color: $primary;
}
```

Generates `button.style.js`:

```javascript
/* eslint-disable */
import { css } from 'lit';

export default css`
  button {
    color: #0066cc;
  }
`;
```

## Requirements

- Node.js >= 20.19.0
- SCSS files should follow the naming pattern `*.style.scss` for compilation

## Dependencies

- `sass` - SCSS compiler
- `postcss` - CSS transformer
- `autoprefixer` - Vendor prefix plugin
- `chokidar` - File watcher
- `glob` - File pattern matching

## License

Apache License 2.0
