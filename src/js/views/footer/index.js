import { virtual } from 'haunted';
import { html } from 'lit';

export const Footer = virtual(() => {
  return html`
    <footer class="page__row-inner flex justify-center pt-3 px-6">
      <div class="flex items-center text-xs">
        <p>
          &copy; ${new Date().getFullYear()}
          <a class="link" href="https://outbook.es">outbook.es</a>
        </p>
      </div>
    </footer>
  `;
});
