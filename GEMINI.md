# Gemini Agent Instructions

This document provides instructions for the Gemini agent to effectively contribute to this project.

## Project Overview

* This project is a monorepo containing a collection of reusable web components and helpers. The goal is to create a library of components that can be used in any web project.
* Use Gemini 2.5 Pro for architectural logic.
* Do NOT read files in `dist` or `node_modules` (already in .geminiignore).
* When analyzing packages, focus only on `package.json` and its folder.

## Project Structure
* Components and helpers are located in the `pkg` directory, as workspace packages.
* Storybook stories are located a component folder *.stories.js
* Each component has its own directory (e.g., `my-component/`).
* Each component directory contains an `my-component.js` (for `my-component` component) file for the component's logic and scss file for its styles.
* If component does not have shadow root, its scss must be included in the scss file of project or whatever the component is being used.
* If component has shadowroot, there should be a `my-component.style.scss` (suffix .style.scss) and an gemini ignored `my-component.style.js`

## Available Components

See workspaces in root package.json

## Conventions

-   Web components are written in vanilla JavaScript, lit element and haunted.
-   Styles are written in SCSS and later a vite plugin turns in js with css for lit (shadowroot components).
-   Follow the existing coding style and patterns when adding new features or fixing bugs. Including eslint and prettier.
-   New components should be self-contained in their own directory.
-   The `README.md` file should be updated when new packages are added.
-   The `README.md` of workspaces should be oriented to be seen in a npm repo page, must contain one example using the component tag, and another example using the wrapper function.

## Common Tasks

### Adding a new component

1.  Create a new directory for the component (e.g., `pkg/my-component/`).
2.  Create an `my-component.js` file for the component's logic and export its registration function (e.g., `export function MyComponent(...)` or `customElements.define(...)`).
3.  Create an `_style/my-component.style.scss` file for the component's styles. If the component has a shadow root, ensure `my-component.style.scss` is correctly imported and processed (e.g., via a vite plugin).
4.  Add the new component to the main `index.js` file using `export * from './path/to/my-component.js';`.
5.  Update the root `README.md` to include the new package in the appropriate "Components" or "Helpers" section.
6.  Create or update the package's `README.md` to be npm-ready, including:
    *   One example using the component tag (for direct HTML usage).
    *   One example using the wrapper function (for Lit Element or similar framework usage).
7.  Add license Apache 2.0 by default. Some packages require MIT license: colorful (color palettes from Tailwind CSS), icons (svg from Google Font Icons).

### Package Categorization

Not all packages are web components; some are helpers (e.g., design tokens, hooks, icon sets). Ensure they are categorized appropriately in the root `README.md`.

---

*This file was generated partially by the Gemini CLI.*
