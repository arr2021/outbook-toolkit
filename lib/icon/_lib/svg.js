export function svg({ svg: _svg }) {
  return `
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      ${_svg}
    </svg>
  `;
}
