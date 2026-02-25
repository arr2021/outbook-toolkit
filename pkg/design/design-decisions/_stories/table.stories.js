import { html } from 'lit';
import { virtual } from 'haunted';
import { defaultDecorator } from '../../../../src/stories/js/decorators.js';

const model = {
  mp3: { ok: true },
  flac: { ok: true },
  m4a: { ok: false },
  ogg: { ok: true },
  opus: { ok: true },
  wav: { ok: true },
  mp4: { ok: false },
  webm: { ok: true }
};

const TableExample = virtual(
  () => html`
    <div class="outbook-table">
      <table>
        <thead>
          <tr>
            <th scope="col">Format</th>
            <th scope="col">Test result</th>
          </tr>
        </thead>
        <tbody>
          ${Object.entries(model).map(
            ([format, { ok }]) => html`
              <tr>
                <th scope="row">${format}</th>
                <td>${ok ? 'Compatible' : 'Incompatible'}</td>
              </tr>
            `
          )}
        </tbody>
      </table>
    </div>
  `
);

export default {
  title: 'Styles/Table',
  tags: ['autodocs'],
  decorators: [defaultDecorator],
  parameters: {
    accent: 'indigo',
    isDark: false
  },
  render: TableExample
};

export const TableLight = {};

export const TableDark = {
  parameters: { isDark: true }
};

export const TableAccent = {
  parameters: {
    accent: 'emerald'
  }
};
