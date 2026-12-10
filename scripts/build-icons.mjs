// Generates the favicon set and public/logo.png from the brand marks.
// Run with `yarn icons` after either mark changes; the output is committed.
//   mark-drawer.svg: the logo, used from 32px up.
//   mark-spork.svg: the secondary badge, used for the 16px favicon.
import { readFileSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

const root = new URL('..', import.meta.url);
const file = (path) => new URL(path, root);

const tokens = JSON.parse(readFileSync(file('design/tokens.json'), 'utf8'));
const surface = tokens.color.tokens.find((token) => token.name === 'surface').value.dark;

const drawer = readFileSync(file('public/logos/mark-drawer.svg'));
const spork = readFileSync(file('public/logos/mark-spork.svg'));

// Render the SVG at the target size rather than scaling a bitmap.
const render = (svg, size) =>
  sharp(svg, { density: (72 * size) / 132 * 2 }).resize(size, size).png();

const write = async (path, image) => {
  const buffer = await image.toBuffer();
  writeFileSync(file(path), buffer);
  return buffer;
};

// An .ico file is a small directory followed by the PNGs it points at.
const ico = (images) => {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = 6 + 16 * images.length;
  const entries = images.map(({ size, png }) => {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size, 0);
    entry.writeUInt8(size, 1);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(png.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += png.length;
    return entry;
  });
  return Buffer.concat([header, ...entries, ...images.map((image) => image.png)]);
};

const png16 = await write('public/favicon/favicon-16x16.png', render(spork, 16));
const png32 = await write('public/favicon/favicon-32x32.png', render(drawer, 32));
writeFileSync(
  file('public/favicon/favicon.ico'),
  ico([
    { size: 16, png: png16 },
    { size: 32, png: png32 },
  ])
);

await write('public/favicon/android-chrome-192x192.png', render(drawer, 192));
await write('public/favicon/android-chrome-512x512.png', render(drawer, 512));
await write('public/logo.png', render(drawer, 512));

// iOS fills transparency with black, so the touch icon sits on the page ground.
const inner = await render(drawer, 148).toBuffer();
await write(
  'public/favicon/apple-touch-icon.png',
  sharp({ create: { width: 180, height: 180, channels: 4, background: surface } })
    .composite([{ input: inner }])
    .png()
);

writeFileSync(
  file('public/favicon/site.webmanifest'),
  JSON.stringify(
    {
      name: 'Utensils',
      short_name: 'Utensils',
      icons: [192, 512].map((size) => ({
        src: `/favicon/android-chrome-${size}x${size}.png`,
        sizes: `${size}x${size}`,
        type: 'image/png',
      })),
      theme_color: surface,
      background_color: surface,
      display: 'standalone',
    },
    null,
    2
  ) + '\n'
);

console.log('icons: wrote public/favicon/* and public/logo.png');
