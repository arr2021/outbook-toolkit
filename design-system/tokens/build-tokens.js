// Generates tokens/variables.json from Tailwind's theme.css.
// Usage: node tokens/build-tokens.js <path to tailwindcss/theme.css>
const fs = require('fs'), path = require('path');
const css = fs.readFileSync(process.argv[2], 'utf8');
const gamma = x => x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055;
function oklch(L, C, H) {
  const a = C * Math.cos(H * Math.PI / 180), b = C * Math.sin(H * Math.PI / 180);
  const l = (L + .3963377774 * a + .2158037573 * b) ** 3;
  const m = (L - .1055613458 * a - .0638541728 * b) ** 3;
  const s = (L - .0894841775 * a - 1.291485548 * b) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + .2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s,
    -.0041960863 * l - .7034186147 * m + 1.707614701 * s]
    .map(v => Math.min(1, Math.max(0, gamma(Math.max(0, v)))));
}
const prim = { white: [1, 1, 1], black: [0, 0, 0] };
for (const [, name, shade, L, C, H] of css.matchAll(/--color-([a-z]+)-(\d+):\s*oklch\(([\d.]+)%\s+([\d.]+)\s+([\d.]+|none)/g))
  prim[`${name}/${shade}`] = oklch(L / 100, +C, H === "none" ? 0 : +H);
// [light, dark]
const semantic = {
  'bg/surface': ['white', 'slate/900'],
  'bg/field': ['gray/100', 'gray/600'],
  'bg/field-error': ['red/100', 'red/100'],
  'bg/field-disabled': ['slate/100', 'slate/800'],
  'bg/option-hover': ['blue/200', 'blue/800'],
  'bg/action-hover': ['slate/100', 'slate/800'],
  'text/primary': ['slate/900', 'slate/50'],
  'text/secondary': ['slate/600', 'slate/300'],
  'text/placeholder': ['gray/600', 'gray/300'],
  'text/field': ['gray/700', 'white'],
  'text/field-error': ['red/800', 'red/800'],
  'text/disabled': ['slate/400', 'slate/500'],
  'text/error': ['red/700', 'red/400'],
  'icon/default': ['slate/600', 'slate/300'],
  'icon/disabled': ['slate/400', 'slate/500'],
  'status/info': ['sky/900', 'sky/200'],
  'status/success': ['green/900', 'green/200'],
  'status/error': ['red/900', 'red/200'],
  'status/warning': ['amber/900', 'amber/200'],
  'text/badge-neutral': ['slate/700', 'slate/200'],
  'border/badge-neutral': ['slate/600', 'slate/300'],
  'text/badge-primary': ['blue/700', 'blue/200'],
  'border/badge-primary': ['blue/600', 'blue/300'],
  'text/badge-success': ['green/700', 'green/200'],
  'border/badge-success': ['green/600', 'green/300'],
  'text/badge-warning': ['amber/700', 'amber/200'],
  'border/badge-warning': ['amber/600', 'amber/300'],
  'text/badge-error': ['red/700', 'red/200'],
  'border/badge-error': ['red/600', 'red/300'],
  'border/field': ['slate/500', 'slate/500'],
  'border/field-hover': ['slate/700', 'slate/300'],
  'border/disabled': ['slate/300', 'slate/700'],
  'border/focus': ['blue/700', 'blue/200'],
  'border/error': ['red/700', 'red/400'],
  'border/bottom': ['gray/500', 'gray/400'],
  'border/bottom-hover': ['slate/950', 'slate/100'],
  'border/bottom-focus': ['blue/900', 'blue/200'],
  'border/bottom-error': ['red/500', 'red/400'],
  'border/bottom-disabled': ['slate/400', 'slate/600'],
};
const numbers = { 'space/1': 4, 'space/2': 8, 'space/3': 12, 'space/4': 16, 'radius/sm': 4, 'radius/md': 8, 'size/dot': 8, 'size/field': 59, 'size/field-compact': 40, 'size/action': 32, 'size/icon': 20, 'size/icon-md': 24, 'size/icon-lg': 32 };
const cols = {}, vars = {};
function add(col, modes, name, type, values) {
  const c = cols[col] ??= { id: col, name: col, modes: modes.map(m => ({ modeId: `${col}:${m}`, name: m })), defaultModeId: `${col}:${modes[0]}`, variableIds: [] };
  const id = `${col}/${name}`;
  c.variableIds.push(id);
  vars[id] = { id, name, variableCollectionId: col, resolvedType: type, valuesByMode: Object.fromEntries(modes.map((m, i) => [`${col}:${m}`, values[i]])) };
}
for (const [n, [r, g, b]] of Object.entries(prim)) add('Primitives', ['Value'], n, 'COLOR', [{ r, g, b, a: 1 }]);
for (const [n, p] of Object.entries(semantic)) add('Color', ['Light', 'Dark'], n, 'COLOR', p.map(x => ({ type: 'VARIABLE_ALIAS', id: `Primitives/${x}` })));
for (const [n, v] of Object.entries(numbers)) add('Scale', ['Value'], n, 'FLOAT', [v]);
fs.writeFileSync(path.join(__dirname, 'variables.json'), JSON.stringify({ variableCollections: cols, variables: vars }, null, 1));
// WCAG contrast
const lum = c => c.map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((s, v, i) => s + v * [.2126, .7152, .0722][i], 0);
const ratio = (a, b) => { const [x, y] = [lum(prim[a]), lum(prim[b])].sort((p, q) => q - p); return (x + .05) / (y + .05); };
for (const [i, mode] of ['Light', 'Dark'].entries()) {
  const chk = (fg, bg, min) => { const r = ratio(semantic[fg][i], semantic[bg][i]); console.log(mode, r >= min ? 'ok  ' : 'FAIL', r.toFixed(2), min, fg, 'on', bg); };
  for (const t of ['text/primary', 'text/secondary', 'text/error', 'status/info', 'status/success', 'status/error', 'status/warning']) chk(t, 'bg/surface', 4.5);
  for (const t of ['icon/default', 'border/focus', 'border/bottom', 'border/bottom-error']) chk(t, 'bg/surface', 3);
  for (const t of ['text/field', 'text/placeholder']) chk(t, 'bg/field', 4.5);
  chk('text/field-error', 'bg/field-error', 4.5);
  chk('text/primary', 'bg/field', 4.5);
  chk('text/primary', 'bg/option-hover', 4.5);
  chk('border/focus', 'bg/field', 3);
  chk('icon/default', 'bg/action-hover', 3);
  for (const s of ['neutral', 'primary', 'success', 'warning', 'error']) { chk(`text/badge-${s}`, 'bg/surface', 4.5); chk(`border/badge-${s}`, 'bg/surface', 3); }
}
console.log(Object.keys(prim).length, 'primitives');
