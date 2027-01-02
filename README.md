# outbook-toolkit

This monorepo contains a collection of reusable web components and helpers.

## Available Packages

This project is a monorepo that contains the following packages:

### Components

- [`@outbook/webcomponents-badge-file-extension`](pkg/web-components/badge-file-extension/README.md)
- [`@outbook/webcomponents-button-color-scheme`](pkg/web-components/button-color-scheme/README.md)
- [`@outbook/webcomponents-button-action`](pkg/web-components/button-action/README.md)
- [`@outbook/webcomponents-button-default`](pkg/web-components/button-default/README.md)
- [`@outbook/webcomponents-clip-flag`](pkg/web-components/clip-flag/README.md)
- [`@outbook/webcomponents-button-toggle`](pkg/web-components/button-toggle/README.md)
- [`@outbook/webcomponents-block-detail`](pkg/web-components/block-detail/README.md)
- [`@outbook/webcomponents-form-group-radio`](pkg/web-components/form-group-radio/README.md)
- [`@outbook/webcomponents-form-input-switch`](pkg/web-components/form-input-switch/README.md)
- [`@outbook/webcomponents-form-input-text`](pkg/web-components/form-input-text/README.md)
- [`@outbook/webcomponents-lyrics`](pkg/web-components/lyrics/README.md)
- [`@outbook/webcomponents-modal-dialog`](pkg/web-components/modal-dialog/README.md)
- [`@outbook/webcomponents-notification-alert`](pkg/web-components/notification-alert/README.md)
- [`@outbook/webcomponents-player`](pkg/web-components/player/README.md)
- [`@outbook/webcomponents-player-artwork`](pkg/web-components/player-artwork/README.md)
- [`@outbook/webcomponents-player-timeline`](pkg/web-components/player-timeline/README.md)
- [`@outbook/webcomponents-progress-loading`](pkg/web-components/progress-loading/README.md)
- [`@outbook/webcomponents-scrollable`](pkg/web-components/scrollable/README.md)
- [`@outbook/webcomponents-tabs`](pkg/web-components/tabs/README.md)
- [`@outbook/webcomponents-type-icon`](pkg/web-components/type-icon/README.md)
- [`@outbook/webcomponents-type-title`](pkg/web-components/type-title/README.md)
- [`@outbook/webcomponents-badge-default`](pkg/web-components/badge-default/README.md)
- [`@outbook/webcomponents-color-switch`](pkg/web-components/color-switch/README.md)
- [`@outbook/webcomponents-form-combobox-select`](pkg/web-components/form-combobox-select/README.md)
- [`@arr2019/webcomponents-option-menu`](pkg/web-components/option-menu/README.md)
- [`@outbook/webcomponents-page-block`](pkg/web-components/page-block/README.md)
- [`@outbook/webcomponents-player-audio-decoy`](pkg/web-components/player-audio-decoy/README.md)
- [`@outbook/webcomponents-player-mix-artwork`](pkg/web-components/player-mix-artwork/README.md)
- [`@outbook/webcomponents-player-playlist-item`](pkg/web-components/player-playlist-item/README.md)
- [`@arr2019/webcomponents-surface-bg-eighties`](pkg/web-components/surface-bg-eighties/README.md)
- [`@outbook/webcomponents-type-hero`](pkg/web-components/type-hero/README.md)
- [`@outbook/webcomponents-type-link`](pkg/web-components/type-link/README.md)
- [`@arr2019/webcomponents-view-page`](pkg/web-components/view-page/README.md)

### Helpers

- [`@outbook/colorful`](pkg/design/colorful/README.md)
- [`@outbook/design-decisions`](pkg/design/design-decisions/README.md)
- [`@outbook/icons`](pkg/design/icons/README.md)
- [`@outbook/hooks`](pkg/hooks/README.md)
- [`@outbook/commons-form`](pkg/commons/form/README.md)
- [`@arr2019/images-wallpaper`](pkg/design/images-wallpaper/README.md)

### Utilities

- [`@outbook/a11y`](pkg/utils/a11y/README.md)
- [`@outbook/capabilities`](pkg/utils/capabilities/)
- [`@arr2019/empty`](pkg/utils/empty/README.md)
- [`@outbook/format-bitrate`](pkg/utils/format-bitrate/README.md)
- [`@outbook/format-file-size`](pkg/utils/format-file-size/README.md)
- [`@outbook/format-string`](pkg/utils/format-string/README.md)
- [`@outbook/format-time`](pkg/utils/format-time/README.md)
- [`@outbook/i18n`](pkg/utils/i18n/)
- [`@outbook/media-features`](pkg/utils/media-features/README.md)
- [`@arr2019/media-types`](pkg/utils/media-types/README.md)
- [`@outbook/numbers`](pkg/utils/numbers/README.md)
- [`@outbook/player-get-artwork`](pkg/utils/player-get-artwork/README.md)
- [`@outbook/random-integer`](pkg/utils/random-integer/README.md)
- [`@outbook/resolve-locale`](pkg/utils/resolve-locale/README.md)
- [`@outbook/router`](pkg/utils/router/README.md)
- [`@arr2019/router-navigate`](pkg/utils/router-navigate/README.md)
- [`@arr2019/scss-to-js`](pkg/utils/scss-to-js/README.md)
- [`@outbook/shuffle`](pkg/utils/shuffle/README.md)
- [`@outbook/skill-installer`](pkg/utils/skill-installer/README.md)
- [`@outbook/stubs`](pkg/utils/stubs/README.md)

### Agent skills

- [`@outbook/skill-create-component`](pkg/skills/create-component/README.md)
- [`@outbook/skill-create-readme-component`](pkg/skills/create-readme-component/README.md)

## Usage

For more information on how to use a specific component or helper, please refer to its `README.md` file.

To run the project:

- Vite server: `npm run dev`
- Storybook: `npm run storybook`

## Documentation PDF

Builds a single PDF from the root README, the design-system README and every package README under `pkg/` (agent skill templates and `node_modules` excluded).

The title page shows the generation date and the last commit with its date. Components that have a page of the same name in `design-system/outbook-ds.figcraft` include their design in their chapter.

Pages are A4. All designs are drawn at the same scale: large ones go on landscape pages, split into several parts when they do not fit on one.

```bash
npm run docs:pdf
```

Output: `build/pdf/outbook-toolkit-docs.pdf` (git-ignored).

Requirements:

- Python 3.8+
- pandoc
- LuaLaTeX (TeX Live)
- git, and network access to clone [florilegium](https://github.com/kevinraymond/florilegium) on each run
- `figcraft-cli` from [FigCraft](https://getartcraft.com), optional: without it the PDF has no component designs

On Ubuntu 24.04:

```bash
sudo apt install pandoc texlive-luatex texlive-latex-recommended texlive-pictures texlive-lang-spanish lmodern
```

Options:

```bash
npm run docs:pdf -- --florilegium /path/to/florilegium  # local sources, no clone
npm run docs:pdf -- --out /path/to/docs.pdf
```

### With Docker

Builds the PDF without installing any of the dependencies above on your system. Only Docker is needed (with BuildKit, the default since Docker 23).

```bash
npm run docs:pdf:docker
```

Without Node.js, from the repository root:

```bash
docker build -t outbook-toolkit-pdf scripts/docs
docker run --rm --user "$(id -u):$(id -g)" -v "$PWD":/repo outbook-toolkit-pdf
```

The output is the same file, `build/pdf/outbook-toolkit-docs.pdf`. The image takes about 1.2 GB of disk (300 MB compressed) and includes `figcraft-cli`. ArtCraft publishes it for amd64 only: on other architectures the PDF has no component designs.

The image is reused on later runs. To update its tools (for example after saving the design file with a newer FigCraft), rebuild it with `docker build --pull --no-cache -t outbook-toolkit-pdf scripts/docs`. To free the space:

```bash
docker image rm outbook-toolkit-pdf
docker builder prune
```

`docker builder prune` also removes the build cache of other projects.
