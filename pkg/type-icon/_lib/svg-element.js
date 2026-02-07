import { svg } from 'lit';

export function svgElement({ svg: _svg }) {
  const templateString = _svg?.strings ? _svg.strings.join('') : String(_svg);

  if (templateString.includes('<svg')) {
    return _svg;
  }

  return svg`
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 -960 960 960"
      fill="currentColor"
    >
      ${_svg}
    </svg>
  `;
}
