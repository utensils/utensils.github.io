// Generates src/styles/tokens.css from design/tokens.json.
// One --<token-name> per token. The first theme (dark) lands on :root and
// [data-theme="dark"], every other theme on [data-theme="<id>"].
import { readFileSync, writeFileSync } from 'node:fs';
import { basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = new URL('..', import.meta.url);
const tokens = JSON.parse(readFileSync(new URL('design/tokens.json', root), 'utf8'));

const themes = tokens.color.themes.map((theme) => theme.id);
const [defaultTheme, ...otherThemes] = themes;

const shared = [];
const themed = Object.fromEntries(themes.map((id) => [id, []]));

for (const [family, group] of Object.entries(tokens)) {
  if (family === 'type' || !Array.isArray(group?.tokens)) continue;
  for (const { name, value } of group.tokens) {
    if (typeof value === 'object') {
      // A token missing a theme's value inherits the first theme's.
      for (const id of themes) themed[id].push(`--${name}:${value[id] ?? value[defaultTheme]}`);
    } else {
      shared.push(`--${name}:${value}`);
    }
  }
}

for (const [key, stack] of Object.entries(tokens.type.families)) {
  shared.push(`--font-${key}:${stack}`);
}

const fontFaces = tokens.type.fonts.map(
  ({ family, file, weight, style = 'normal' }) =>
    `@font-face{font-family:"${family}";src:url("/fonts/${basename(file)}") format("woff2");font-weight:${weight};font-style:${style};font-display:swap}`
);

const css = [
  `/* ${tokens.name} tokens, generated from design/tokens.json */`,
  '/* Do not edit. Change design/tokens.json and run `yarn tokens`. */',
  ...fontFaces,
  `:root,[data-theme="${defaultTheme}"]{${themed[defaultTheme].join(';')}}`,
  `:root{${shared.join(';')}}`,
  ...otherThemes.map((id) => `[data-theme="${id}"]{${themed[id].join(';')}}`),
  '',
].join('\n');

const out = new URL('src/styles/tokens.css', root);
writeFileSync(out, css);
console.log(`tokens: wrote ${fileURLToPath(out)}`);
