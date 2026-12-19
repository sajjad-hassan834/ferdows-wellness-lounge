import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const IMAGES_DIR = path.resolve('public/images');
const SIZES = [640, 1024, 1440];
const SOURCES = ['spa-1', 'spa-2', 'spa-3', 'spa-4'];

async function run() {
  for (const name of SOURCES) {
    const input = path.join(IMAGES_DIR, `${name}.jpg`);
    try {
      await fs.access(input);
    } catch {
      console.warn(`Missing ${input}, skipping`);
      continue;
    }

    const meta = await sharp(input).metadata();
    console.log(`${name}.jpg -> ${meta.width}x${meta.height}`);

    for (const width of SIZES) {
      const targetWidth = meta.width && meta.width < width ? meta.width : width;
      await sharp(input)
        .resize({ width: targetWidth, withoutEnlargement: true })
        .avif({ quality: 52 })
        .toFile(path.join(IMAGES_DIR, `${name}-${width}.avif`));

      await sharp(input)
        .resize({ width: targetWidth, withoutEnlargement: true })
        .webp({ quality: 78 })
        .toFile(path.join(IMAGES_DIR, `${name}-${width}.webp`));
    }
    console.log(`Generated AVIF + WebP sizes for ${name}`);
  }

  // Logo & favicons
  const logoInput = path.join(IMAGES_DIR, 'logo.png');
  await sharp(logoInput)
    .resize(160, 160, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .webp({ quality: 88 })
    .toFile(path.join(IMAGES_DIR, 'logo-sm.webp'));

  await sharp(logoInput)
    .resize(64, 64, { fit: 'contain', background: { r: 15, g: 47, b: 43, alpha: 0 } })
    .png()
    .toFile(path.join(IMAGES_DIR, 'favicon-64.png'));

  await sharp(logoInput)
    .resize(192, 192, { fit: 'contain', background: { r: 15, g: 47, b: 43, alpha: 0 } })
    .png()
    .toFile(path.join(IMAGES_DIR, 'favicon-192.png'));

  console.log('Generated logo-sm.webp and favicons');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
