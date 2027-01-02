// Generates tokens/variables.json from Tailwind's theme.css and the brand
// palettes of pkg/design/colorful.
// Usage: node tokens/build-tokens.js <path to tailwindcss/theme.css>
const fs = require('fs'),
  path = require('path');
const css = fs.readFileSync(process.argv[2], 'utf8');
const gamma = x =>
  x <= 0.0031308 ? 12.92 * x : 1.055 * x ** (1 / 2.4) - 0.055;
function oklch(L, C, H) {
  const a = C * Math.cos((H * Math.PI) / 180),
    b = C * Math.sin((H * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s
  ].map(v => Math.min(1, Math.max(0, gamma(Math.max(0, v)))));
}
const prim = { white: [1, 1, 1], black: [0, 0, 0] };
for (const [, name, shade, L, C, H] of css.matchAll(
  /--color-([a-z]+)-(\d+):\s*oklch\(([\d.]+)%\s+([\d.]+)\s+([\d.]+|none)/g
))
  prim[`${name}/${shade}`] = oklch(L / 100, +C, H === 'none' ? 0 : +H);
// Brand palettes, from the hex values of @outbook/colorful
const hexDir = path.join(__dirname, '../../pkg/design/colorful/palettes/hex');
for (const name of ['caribe', 'conifer', 'indico', 'malva']) {
  const js = fs.readFileSync(path.join(hexDir, `${name}.js`), 'utf8');
  for (const [, shade, hex] of js.matchAll(/(\d+):\s*'#([0-9a-fA-F]{6})'/g))
    prim[`${name}/${shade}`] = [0, 2, 4].map(
      i => parseInt(hex.slice(i, i + 2), 16) / 255
    );
}
// [light, dark]
const semantic = {
  'bg/surface': ['white', 'slate/900'],
  'bg/field': ['gray/100', 'gray/600'],
  'bg/field-error': ['red/100', 'red/100'],
  'bg/field-disabled': ['slate/100', 'slate/800'],
  'bg/option-hover': ['blue/200', 'blue/800'],
  'bg/action-hover': ['slate/100', 'slate/800'],
  'bg/switch-off': ['neutral/300', 'neutral/300'],
  'bg/switch-on': ['neutral/100', 'neutral/300'],
  'bg/switch-thumb-off': ['neutral/700', 'neutral/700'],
  'bg/switch-thumb-on': ['neutral/900', 'neutral/900'],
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
  'text/badge-neutral': ['neutral/700', 'neutral/200'],
  'border/badge-neutral': ['neutral/600', 'neutral/300'],
  'text/badge-primary': ['blue/700', 'blue/200'],
  'border/badge-primary': ['blue/600', 'blue/300'],
  'text/badge-success': ['green/700', 'green/200'],
  'border/badge-success': ['green/600', 'green/300'],
  'text/badge-warning': ['amber/700', 'amber/200'],
  'border/badge-warning': ['amber/600', 'amber/300'],
  'text/badge-error': ['red/700', 'red/200'],
  'border/badge-error': ['red/600', 'red/300'],
  'border/switch-off': ['neutral/600', 'neutral/200'],
  'border/switch-on': ['neutral/600', 'neutral/200'],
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
  'icon/switch': ['white', 'white'],
  'bg/radio': ['neutral/200', 'neutral/600'],
  'bg/radio-checked': ['neutral/700', 'neutral/300'],
  'bg/swatch': ['blue/500', 'blue/500'],
  'bg/swatch-alt': ['purple/500', 'purple/500'],
  'text/radio': ['neutral/900', 'white'],
  'text/radio-checked': ['white', 'black'],
  'border/focus-inverse': ['blue/200', 'blue/700'],
  'icon/swatch': ['white', 'white'],
  'bg/button': ['neutral/100', 'neutral/800'],
  'bg/button-hover': ['neutral/300', 'neutral/600'],
  'text/button': ['neutral/950', 'neutral/50'],
  // `name@alpha` is a translucent primitive, stored as a value
  'bg/card': ['white@0.6', 'black@0.6'],
  'bg/card-tint-start': ['neutral/200@0.7', 'neutral/900@0.7'],
  'bg/card-tint-middle': ['neutral/200@0.45', 'neutral/900@0.45'],
  'bg/card-tint-end': ['neutral/200@0.2', 'neutral/900@0.2'],
  'border/card': ['neutral/200', 'neutral/700'],
  'border/card-accent': ['neutral/300', 'neutral/700'],
  'text/card': ['neutral/900', 'neutral/50']
};
const numbers = {
  'space/1': 4,
  'space/2': 8,
  'space/3': 12,
  'space/4': 16,
  'space/switch-inset': 2,
  'radius/sm': 4,
  'radius/md': 8,
  'radius/full': 999,
  'size/dot': 8,
  'size/field': 59,
  'size/field-compact': 40,
  'size/action': 32,
  'size/icon': 20,
  'size/icon-md': 24,
  'size/icon-lg': 32,
  'size/switch-thumb-s': 18,
  'size/switch-thumb-m': 20,
  'size/switch-thumb-l': 24,
  'size/switch-track-s-width': 44,
  'size/switch-track-s-height': 24,
  'size/switch-track-m-width': 50,
  'size/switch-track-m-height': 26,
  'size/switch-track-l-width': 60,
  'size/switch-track-l-height': 30,
  'size/switch-icon-s': 14,
  'size/switch-icon-m': 16,
  'radius/radio': 6,
  'size/radio-padding-x-xs': 16,
  'size/radio-padding-x-s': 16,
  'size/radio-padding-x-m': 18,
  'size/radio-padding-x-l': 24,
  'size/radio-padding-y-xs': 8,
  'size/radio-padding-y-s': 12,
  'size/radio-padding-y-m': 14,
  'size/radio-padding-y-l': 16,
  'size/radio-text-xs': 12,
  'size/radio-text-s': 16,
  'size/radio-text-m': 18,
  'size/radio-text-l': 20,
  'size/radio-line-xs': 16,
  'size/radio-line-s': 20,
  'size/radio-line-m': 22,
  'size/radio-line-l': 24,
  'size/radio-icon-xs': 16,
  'size/radio-icon-s': 20,
  'size/radio-icon-m': 22,
  'size/radio-icon-l': 24,
  'size/radio-swatch-xs': 24,
  'size/radio-swatch-s': 32,
  'size/radio-swatch-m': 36,
  'size/radio-swatch-l': 40,
  'size/radio-swatch-box-xs': 32,
  'size/radio-swatch-box-s': 44,
  'size/radio-swatch-box-m': 50,
  'size/radio-swatch-box-l': 56,
  'space/6': 24,
  'radius/button': 6,
  'radius/card': 12
};
const cols = {},
  vars = {};
function add(col, modes, name, type, values) {
  const c = (cols[col] ??= {
    id: col,
    name: col,
    modes: modes.map(m => ({ modeId: `${col}:${m}`, name: m })),
    defaultModeId: `${col}:${modes[0]}`,
    variableIds: []
  });
  const id = `${col}/${name}`;
  c.variableIds.push(id);
  vars[id] = {
    id,
    name,
    variableCollectionId: col,
    resolvedType: type,
    valuesByMode: Object.fromEntries(
      modes.map((m, i) => [`${col}:${m}`, values[i]])
    )
  };
}
for (const [n, [r, g, b]] of Object.entries(prim))
  add('Primitives', ['Value'], n, 'COLOR', [{ r, g, b, a: 1 }]);
for (const [n, p] of Object.entries(semantic))
  add(
    'Color',
    ['Light', 'Dark'],
    n,
    'COLOR',
    p.map(x => {
      const [name, alpha] = x.split('@');
      if (!alpha) return { type: 'VARIABLE_ALIAS', id: `Primitives/${x}` };
      const [r, g, b] = prim[name];
      return { r, g, b, a: +alpha };
    })
  );
for (const [n, v] of Object.entries(numbers))
  add('Scale', ['Value'], n, 'FLOAT', [v]);
fs.writeFileSync(
  path.join(__dirname, 'variables.json'),
  JSON.stringify({ variableCollections: cols, variables: vars }, null, 1)
);
// WCAG contrast
const lum = c =>
  c
    .map(v => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
    .reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
const ratio = (a, b) => {
  const [x, y] = [lum(prim[a]), lum(prim[b])].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};
for (const [i, mode] of ['Light', 'Dark'].entries()) {
  const chk = (fg, bg, min) => {
    const r = ratio(semantic[fg][i], semantic[bg][i]);
    console.log(
      mode,
      r >= min ? 'ok  ' : 'FAIL',
      r.toFixed(2),
      min,
      fg,
      'on',
      bg
    );
  };
  for (const t of [
    'text/primary',
    'text/secondary',
    'text/error',
    'status/info',
    'status/success',
    'status/error',
    'status/warning'
  ])
    chk(t, 'bg/surface', 4.5);
  for (const t of [
    'icon/default',
    'border/focus',
    'border/bottom',
    'border/bottom-error'
  ])
    chk(t, 'bg/surface', 3);
  for (const t of ['text/field', 'text/placeholder']) chk(t, 'bg/field', 4.5);
  chk('text/field-error', 'bg/field-error', 4.5);
  chk('text/primary', 'bg/field', 4.5);
  chk('text/primary', 'bg/option-hover', 4.5);
  chk('border/focus', 'bg/field', 3);
  chk('icon/default', 'bg/action-hover', 3);
  for (const s of ['neutral', 'primary', 'success', 'warning', 'error']) {
    chk(`text/badge-${s}`, 'bg/surface', 4.5);
    chk(`border/badge-${s}`, 'bg/surface', 3);
  }
  chk('text/radio', 'bg/radio', 4.5);
  chk('text/radio-checked', 'bg/radio-checked', 4.5);
  chk('bg/radio-checked', 'bg/surface', 3);
  chk('border/focus', 'bg/radio', 3);
  chk('border/focus-inverse', 'bg/radio-checked', 3);
  chk('text/button', 'bg/button', 4.5);
  chk('text/button', 'bg/button-hover', 4.5);
  chk('icon/swatch', 'bg/swatch', 3);
  chk('icon/swatch', 'bg/swatch-alt', 3);
  chk('icon/switch', 'bg/switch-thumb-off', 3);
  chk('icon/switch', 'bg/switch-thumb-on', 3);
  chk('border/switch-off', 'bg/surface', 3);
  chk('border/switch-on', 'bg/surface', 3);
  chk('bg/switch-thumb-off', 'bg/switch-off', 3);
  chk('bg/switch-thumb-on', 'bg/switch-on', 3);
  // The card is translucent: check over the worst backdrop of each mode
  const [name, alpha] = semantic['bg/card'][i].split('@');
  const card = prim[name].map(v => alpha * v + (1 - alpha) * i);
  const [x, y] = [lum(prim[semantic['text/card'][i]]), lum(card)].sort(
    (p, q) => q - p
  );
  const r = (x + 0.05) / (y + 0.05);
  console.log(
    mode,
    r >= 4.5 ? 'ok  ' : 'FAIL',
    r.toFixed(2),
    4.5,
    'text/card on bg/card over any image'
  );
}
console.log(Object.keys(prim).length, 'primitives');
