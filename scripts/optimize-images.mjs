import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const IMPORTS_DIR = path.resolve("src/imports");

/** Max width per asset (2× retina for typical display size). */
const MAX_WIDTH = {
  "teaser_micelio_.jpg": 1600,
  "micelio_sinopse.jpg": 1600,
  "cartazfestival.jpg": 600,
  "conjugando1.jpg": 800,
  "conjugando2.jpg": 800,
  "conjugando3.jpg": 800,
  "conjugando4.jpg": 800,
  "conjugando5.jpg": 800,
  "conjugando6.jpg": 800,
  "conjugando7.jpg": 800,
  "conjugando8.jpg": 800,
  "conjugando9.jpg": 800,
  "livroCCM7.jpg": 480,
  "livroCCM6.jpg": 480,
  "livroCCM5.jpg": 400,
  "livroccm4.jpg": 400,
  "livro_CCM3.jpg": 400,
  "livroCCM2.jpg": 400,
  "livroCCM.jpg": 400,
  "labirintus_logo_branco.png": 256,
  "labirintus_logo_preto.png": 256,
  "cnpq_.png": 320,
  "logo_ccm.png": 200,
};

const QUALITY = {
  photo: 80,
  logo: 90,
};

function isLogo(name) {
  return name.endsWith(".png");
}

async function optimizeFile(file) {
  const inputPath = path.join(IMPORTS_DIR, file);
  const base = path.parse(file).name;
  const outputPath = path.join(IMPORTS_DIR, `${base}.webp`);
  const maxWidth = MAX_WIDTH[file] ?? 1200;
  const quality = isLogo(file) ? QUALITY.logo : QUALITY.photo;

  const before = (await fs.stat(inputPath)).size;
  const image = sharp(inputPath);
  const meta = await image.metadata();

  let pipeline = sharp(inputPath).rotate();
  if (meta.width && meta.width > maxWidth) {
    pipeline = pipeline.resize({
      width: maxWidth,
      withoutEnlargement: true,
    });
  }

  await pipeline
    .webp({
      quality,
      alphaQuality: 90,
      effort: 6,
    })
    .toFile(outputPath);

  const after = (await fs.stat(outputPath)).size;
  const pct = (((before - after) / before) * 100).toFixed(1);
  console.log(
    `${file.padEnd(28)} ${(before / 1024).toFixed(0).padStart(5)}KB → ${(after / 1024).toFixed(0).padStart(5)}KB  (${pct}% smaller)  maxW=${maxWidth}`,
  );

  await fs.unlink(inputPath);
  return { before, after };
}

const files = (await fs.readdir(IMPORTS_DIR)).filter((f) =>
  /\.(jpe?g|png)$/i.test(f),
);

let totalBefore = 0;
let totalAfter = 0;

for (const file of files.sort()) {
  const { before, after } = await optimizeFile(file);
  totalBefore += before;
  totalAfter += after;
}

console.log("---");
console.log(
  `Total: ${(totalBefore / 1024).toFixed(0)}KB → ${(totalAfter / 1024).toFixed(0)}KB (${(((totalBefore - totalAfter) / totalBefore) * 100).toFixed(1)}% smaller)`,
);
