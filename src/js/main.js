import '../css/tw.css';
import '../css/style.scss';
import outbookLogo from '/logo.svg';
import { setupCounter } from './modules/counter.js';
import '@outbook/webcomponents-button-default';

document.querySelector('#app').innerHTML = `
  <div>
    <h1 class="flex items-center">
      <img src="${outbookLogo}" class="w-24" alt="" />
      <span class="text-2xl flex">Outbook<br>Web Components</span>
    </h1>aaañ5uuuuu6
    <div class="card">
      <outbook-button-default id="counter"></outbook-button-default>
    </div>
  </div>
`;

setupCounter(document.querySelector('#counter'));
