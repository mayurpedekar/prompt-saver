// Generates PWA PNG icons from the original SVG at build time, so binary
// assets never need to be committed/pushed. Output: public/app/icon-{192,512}.png
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
await mkdir(new URL('../public/app/', import.meta.url), { recursive: true });
for (const size of [192, 512]) {
  await sharp(new URL('../public/favicon.svg', import.meta.url).pathname)
    .resize(size, size).png()
    .toFile(new URL(`../public/app/icon-${size}.png`, import.meta.url).pathname);
  console.log(`icon-${size}.png generated`);
}
