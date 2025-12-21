# Gemini Agent Instructions

This document provides instructions for the Gemini agent to effectively contribute to this project.

## Project Overview

This project is a monorepo containing a collection of reusable web components. The goal is to create a library of framework-agnostic components that can be used in any web project.

## Project Structure

-   Components are located in the `lib` directory.
-   Storybook stories are located a component folder *.stories.js
-   Each component has its own directory (e.g., `icon/`).
-   Each component directory contains an `my-component.js` (for `my-component` component) file for the component's logic and an `_index.scss` file for its styles.

## Available Components

-   `outbook-alert`
-   `outbook-button-default`
-   `outbook-icon`
-   `outbook-file-extension`
-   `outbook-input-text`

## Conventions

-   Web components are written in vanilla JavaScript, following the Custom Elements V1 specification.
-   Styles are written in SCSS.
-   Follow the existing coding style and patterns when adding new features or fixing bugs. Including eslit and prettier.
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

---

*This file was generated partially by the Gemini CLI.*
