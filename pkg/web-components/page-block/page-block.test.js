import { describe, it, expect, afterEach } from 'vitest';
import { render, html } from 'lit';
import { PageBlock } from './page-block.js';

async function mount(props) {
  const container = document.createElement('div');
  document.body.appendChild(container);
  render(PageBlock(props), container);
  const host = container.querySelector('outbook-page-block');
  await host.updateComplete;
  return host;
}

const find = (host, selector) => host.shadowRoot.querySelector(selector);

describe('outbook-page-block', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('labels the region with the heading', async () => {
    const host = await mount({ title: 'Title', headingLevel: 3 });
    const heading = find(host, '[role="heading"]');
    expect(heading.getAttribute('aria-level')).toBe('3');
    expect(find(host, '[role="region"]').getAttribute('aria-labelledby')).toBe(
      heading.id
    );
  });

  it.each([false, true])(
    'renders no empty heading (isHero: %s)',
    async isHero => {
      const host = await mount({ title: '', subtitle: 'Sub', isHero });
      expect(find(host, '[role="heading"]')).toBeNull();
      expect(find(host, '[role="region"]')).toBeNull();
    }
  );

  it.each(['S', 'M', 'L'])('applies title size %s', async titleSize => {
    const host = await mount({ title: 'Title', titleSize });
    expect(find(host, `.page-block__title--${titleSize}`)).not.toBeNull();
  });

  it('removes the header when decorative', async () => {
    const host = await mount({ title: 'Title', isDecorative: true });
    expect(find(host, '.page-block__header')).toBeNull();
  });

  it('shows the header slot added after the first render', async () => {
    const host = await mount({ title: 'Title' });
    const slot = () => find(host, '.page-block__header-slot');
    expect(slot().hidden).toBe(true);

    const button = document.createElement('button');
    button.slot = 'header';
    host.appendChild(button);
    await new Promise(resolve => setTimeout(resolve));
    await host.updateComplete;
    expect(slot().hidden).toBe(false);
  });

  it('renders the link only when it has text', async () => {
    const host = await mount({ title: 'Title', link: { text: 'More' } });
    expect(find(host, 'outbook-type-link')).not.toBeNull();
    const other = await mount({ title: 'Title', content: () => html`x` });
    expect(find(other, 'outbook-type-link')).toBeNull();
  });
});
