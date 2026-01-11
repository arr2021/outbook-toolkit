import { svg } from 'lit';

export function svgElement({ svg: _svg }) {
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
