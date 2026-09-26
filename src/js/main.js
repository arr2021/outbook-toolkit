import '../css/tw.css';
import '../css/style.scss';
import { html, render } from 'lit';
import { Header } from './views/header/index.js';
import { Footer } from './views/footer/index.js';
import { Router } from '@outbook/router';
import { ViewDashboard } from './views/dashboard/index.js';
import { ViewComponentPlayer } from './views/components/player/index.js';
import { ViewComponentPlayerAkorde } from './views/components/player-akorde/index.js';
import '@fontsource-variable/roboto/wght.css';

const router = new Router({ historyMode: true });

document.addEventListener('goToRoute', ev => {
  router.goTo(ev.detail.url);
});

let currentView = html`Loading...`;

function mainTemplate({ isDashboard }) {
  return html`
    <div class="page__row">${Header({ isDashboard })}</div>
    <div class="page__row grow pr-2">
      <div class="page__row-inner px-6" id="view">${currentView}</div>
    </div>
    <div class="page__row">${Footer()}</div>
  `;
}

const appContainer = document.getElementById('app');
if (appContainer) {
  appContainer.replaceChildren();
}

function updateView(templateResult, { isDashboard = false }) {
  currentView = templateResult;
  render(mainTemplate({ isDashboard }), appContainer);
}

router
  .get(`/`, () => {
    updateView(ViewDashboard(), { isDashboard: true });
  })
  .setName('dashboard');

router
  .get(`/components/player-basic`, () => {
    updateView(ViewComponentPlayer(), {});
  })
  .setName('component-player-basic');

router
  .get(`/components/player-akorde`, () => {
    updateView(ViewComponentPlayerAkorde(), {});
  })
  .setName('component-player-akorde');

router.notFoundHandler(() => {
  console.log('page not found');
});

router.init();
