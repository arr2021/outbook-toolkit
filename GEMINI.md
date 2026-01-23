# Gemini Agent Instructions

This document provides instructions for the Gemini agent to effectively contribute to this project.

## Project Overview

This project is a monorepo containing a collection of reusable web components. The goal is to create a library of components that can be used in any web project.

## Project Structure

-   Components are located in the `pkg` directory, as workspace packages.
-   Storybook stories are located a component folder *.stories.js
-   Each component has its own directory (e.g., `type-icon/`).
-   Each component directory contains an `my-component.js` (for `my-component` component) file for the component's logic and an `_my-component.scss` file for its styles.
-   If component does not have shadow root, its scss must be included in the scss file of project or whatever the component is being used.

## Available Components

See workspaces in root package.json

## Conventions

-   Web components are written in vanilla JavaScript, lit element and haunted.
-   Styles are written in SCSS.
-   Follow the existing coding style and patterns when adding new features or fixing bugs. Including eslint and prettier.
-   New components should be self-contained in their own directory.
-   The `README.md` file should be updated when new components are added.

## Common Tasks

### Adding a new component

1.  Create a new directory for the component (e.g., `my-component/`).
2.  Create an `my-component.js` file for the component's logic.
3.  Create an `_my-component.scss` file for the component's styles.
4.  Export the component's registration function from main `index.js`.
5.  Add the new component to the main `index.js` file.
6.  Update `README.md` to include documentation for the new component.
7. Add license Apache 2.0

---

*This file was generated partially by the Gemini CLI.*
