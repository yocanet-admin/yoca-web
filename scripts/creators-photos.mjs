/**
 * Writes the built-in photographs of Yoca Creators in every size and format
 * (lib/creators/photos.ts, WIDTHS): node scripts/creators-photos.mjs <folder with <name>.png>
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const WIDTHS = [480, 800, 1200, 1672];
const [from, to = 'public/creators/photo'] = process.argv.slice(2);
fs.mkdirSync(to, { recursive: true });
for (const file of fs.readdirSync(from).filter((f) => /\.(png|jpe?g|webp)$/.test(f))) {
  const name = path.parse(file).name;
  const { width, height } = await sharp(path.join(from, file)).metadata();
  for (const w of WIDTHS.filter((one) => one < width).concat(width)) {
    const image = sharp(path.join(from, file)).resize(w);
    await image.clone().avif({ quality: 56, effort: 6 }).toFile(`${to}/${name}-${w}.avif`);
    await image.clone().webp({ quality: 80, effort: 6 }).toFile(`${to}/${name}-${w}.webp`);
  }
  console.log(name, width, height);
}
