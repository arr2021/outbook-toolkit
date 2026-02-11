import '../css/tw.css';
import '../css/style.scss';
import { html, render } from 'lit';
import { Header } from './views/header/index.js';
import { Footer } from './views/footer/index.js';
import '@outbook/webcomponents-button-default';

function mainTemplate() {
  let counter = 0;
  const setCounter = (count, element) => {
    counter = count;
    element.setAttribute('text', `Counter ${counter}`);
  };
  const addToCounter = ev => {
    setCounter(counter + 1, ev.currentTarget);
  };
  return html`
    <div class="page__row">${Header()}</div>
    <div class="page__row grow pr-2">
      <div class="page__row-inner px-6">
        <outbook-button-default
          id="counter"
          text="Counter ${counter}"
          @button-interaction="${addToCounter}"
        ></outbook-button-default>
      </div>
    </div>
    <div class="page__row">
      ${Footer()}
    </div>
  `;
}

render(mainTemplate(), document.getElementById('app'));
