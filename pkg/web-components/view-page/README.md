# view-page

A base component for creating page views using [haunted](https://github.com/matthewp/haunted). It helps manage the view's loading lifecycle and handles accessibility concerns like focus management after the view loads.

## Features

- Integrates with Haunted's functional component model.
- Manages a loading state for asynchronous views.
- Automatically focuses a heading within the view for improved accessibility.
- Customizable via props.

## Installation

```bash
npm install @arr2019/webcomponents-view-page
```

## Usage

`ViewPage` is designed to wrap your view-specific logic. You provide a `View` component that contains your content. `ViewPage` handles rendering it and managing its loading state.

For the automatic focus management to work, your `View` component should include a heading element with `role="heading"` and `tabindex="-1"`.

### Example

```javascript
import { ViewPage } from '@arr2019/webcomponents-view-page';
import { html } from 'lit-html';
import { useEffect, useState } from '@arr2019/app-libs';

// 1. Create your View component
// It receives params, and an object with literals and a setIsLoaded callback.
const MyPageView = (params, { literals, setIsLoaded }) => {
  const [data, setData] = useState(null);

  // Simulate fetching data
  useEffect(() => {
    setTimeout(() => {
      setData({ title: `Welcome to ${params.pageName}` });
      // IMPORTANT: Signal that your view has finished loading
      setIsLoaded(true);
    }, 1000);
  }, []);

  if (!data) {
    return html`<p>Loading...</p>`;
  }

  return html`
    <h1 role="heading" tabindex="-1">${data.title}</h1>
    <p>${literals.welcomeMessage}</p>
  `;
};

// 2. Use ViewPage in your application
const App = () => {
  const viewParams = { pageName: 'My Awesome Page' };
  const viewLiterals = {
    welcomeMessage: 'This is the content of the page, loaded asynchronously.'
  };

  // This is the container element where the view will be rendered.
  // ViewPage needs it for focus management.
  const container = document.getElementById('app-root');

  return html`
    ${ViewPage({
      View: MyPageView,
      params: viewParams,
      literals: viewLiterals,
      renderViewElement: container,
      extraClasses: 'my-custom-view-class'
    })}
  `;
};
```

## API

### `ViewPage(props)`

The `ViewPage` component accepts a single `props` object with the following properties:

| Prop                | Type          | Required | Description                                                                                                                  |
| ------------------- | ------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `View`              | `Function`    | Yes      | The Haunted component function for your view's content. It receives `params` and `{ literals, setIsLoaded }`.                |
| `renderViewElement` | `HTMLElement` | Yes      | The container element where the view is rendered. This is used internally to find the heading to focus after the view loads. |
| `params`            | `Object`      | No       | An object containing dynamic data to be passed as the first argument to your `View` component.                               |
| `literals`          | `Object`      | No       | An object containing static text or literals, passed within the second argument to your `View` component.                    |
| `extraClasses`      | `String`      | No       | A string of additional CSS classes to apply to the root element of the view.                                                 |

### Your `View` Component's Signature

`View(params, { literals, setIsLoaded })`

| Argument      | Type       | Description                                                                     |
| ------------- | ---------- | ------------------------------------------------------------------------------- |
| `params`      | `Object`   | The `params` object passed to `ViewPage`.                                       |
| `literals`    | `Object`   | The `literals` object passed to `ViewPage`.                                     |
| `setIsLoaded` | `Function` | A callback function that you **must** call when your view is ready to be shown. |
