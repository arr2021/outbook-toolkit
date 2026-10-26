import { virtual } from 'haunted';
import { html } from 'lit';
import imgLogo from '/logo.svg';
import { Link } from '../../ui/link.js';
import { ButtonColorScheme } from '@outbook/webcomponents-button-color-scheme';

export const Header = virtual(({ isDashboard }) => {
  return html`
    <div
      class="page__row-inner flex flex-col s:flex-row items-center pb-2 px-6"
    >
      <header class="flex items-center outline-within">
        <img src="${imgLogo}" alt="" class="w-12 s:w-16" />
        <div class="flex flex-col ml-4">
          <h1 class="flex">
            ${
              isDashboard
                ? html`
                    <span class="text-lg s:text-2xl font-bold">Outbook</span>
                  `
                : Link({
                    text: 'Outbook',
                    extraClasses: 'text-lg s:text-2xl font-bold',
                    url: '/'
                  })
            }
          </h1>
          <p class="text-sm s:text-lg">Components</p>
        </div>
      </header>
      <nav class="navigation flex mt-4 s:mt-0 s:ml-auto">
        <ul class="flex">
          <li>
            ${Link({ text: 'outbook-player', url: '/components/player' })}
          </li>
        </ul>
        <div id="manage-ambient" class="w-6 s:w-8 flex items-center ml-6">
          ${ButtonColorScheme({})}
        </div>
      </nav>
    </div>
  `;
});
