// Resizes and compresses the original WordPress assets into public/img as WebP.
// Usage: node scripts/optimize-images.mjs <folder-with-original-downloads>
// Originals are NOT committed; only the generated WebP files are.
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const SRC = process.argv[2];
if (!SRC) throw new Error("Pass the folder with the original downloads");
const OUT = path.resolve("public/img");
const MAP = path.resolve("lib/images.json");
fs.mkdirSync(OUT, { recursive: true });

// name -> [source file, largest width to generate]
const manifest = {
  // hero + full-bleed
  "hero-bar": ["DSC06667-scaled.jpg", 1920],
  "hero-door": ["DSC06497-scaled.jpg", 1920],
  "hero-villa-pool": ["IMG_3994.jpg", 1600], // dense foliage: 1920w cannot get under 500 KB
  "pool": ["DSC06554-HDR-scaled.jpg", 1920],
  "restaurant": ["DSC06876-scaled.jpg", 1920],
  "amenity-tray": ["DSC06752-scaled.jpg", 1280],
  // deluxe suite
  "deluxe-1": ["DSC06738-HDR.jpg", 1920],
  "deluxe-2": ["699467881.jpg", 1280],
  "deluxe-3": ["666641510.jpg", 1280],
  "deluxe-4": ["666641422.jpg", 1280],
  "deluxe-5": ["666651191.jpg", 1280],
  "deluxe-6": ["689273242.jpg", 1280],
  "deluxe-7": ["666641520.jpg", 1280],
  "deluxe-8": ["663525610.jpg", 1280],
  "deluxe-9": ["666652900.jpg", 1280],
  "deluxe-10": ["647722756.jpg", 1280],
  "deluxe-11": ["666641525.jpg", 1280],
  "deluxe-12": ["666641523.jpg", 1280],
  // 1 bedroom pool villa
  "villa1-1": ["DSC08497-HDR.jpg", 1920],
  "villa1-2": ["DSC08567-HDR.jpg", 1920],
  "villa1-3": ["DSC08452-HDR.jpg", 1280],
  "villa1-4": ["DSC08457-HDR-scaled.jpg", 1280],
  "villa1-5": ["DSC08462-HDR.jpg", 1280],
  "villa1-6": ["DSC08472-HDR.jpg", 1280],
  "villa1-7": ["DSC08482-HDR.jpg", 1280],
  "villa1-8": ["DSC08487-HDR.jpg", 1280],
  "villa1-9": ["DSC08512-HDR.jpg", 1280],
  "villa1-10": ["DSC08533-HDR.jpg", 1280],
  "villa1-11": ["DSC08548-HDR.jpg", 1280],
  "villa1-12": ["DSC08557-HDR.jpg", 1280],
  "villa1-13": ["DSC08587-HDR.jpg", 1280],
  // 2 bedroom pool villa
  "villa2-1": ["DSC06584-HDR.jpg", 1920],
  "villa2-2": ["IMG_4047.jpg", 1920],
  "villa2-3": ["IMG_4049.jpg", 1280],
  "villa2-4": ["IMG_3959.jpg", 960], // portrait: 1280w = 1707px tall
  "villa2-5": ["IMG_3964.jpg", 1280],
  "villa2-6": ["IMG_3681.jpg", 1280],
  "villa2-7": ["IMG_3629.jpg", 1280],
  "villa2-8": ["IMG_3638.jpg", 1280],
  "villa2-9": ["IMG_3603-1.jpg", 1280],
  "villa2-10": ["IMG_3604-scaled.jpg", 1280],
  "villa2-11": ["IMG-20251020-WA0054.jpg", 1280],
  "villa2-12": ["IMG-20251020-WA0051.jpg", 1280],
  // activities
  "act-temple": ["1.jpg", 1280],
  "act-munduk": ["le-village-de-munduk.jpg", 1280],
  "act-kintamani": ["Kintamani.jpg", 1280],
  "act-waterfall": ["aling-aling23.jpg", 1280],
  "act-palace": ["royal-palace-north-bali.png", 1280],
  "act-yoga": ["DSC06839.jpg", 1280],
  "act-spa": ["spa6.jpg", 1280],
  "act-dolphin": ["lovina-dolphin.jpg", 1280],
  // gardens and grounds (gallery / contact)
  "garden-bar": ["IMG-20251020-WA0057.jpg", 1280],
  "garden-pool": ["IMG-20251020-WA0059.jpg", 1280],
  "garden-lawn": ["IMG-20251020-WA0062.jpg", 1280],
  "garden-statues": ["IMG-20251020-WA0065.jpg", 1280],
  "garden-stairs": ["IMG-20251020-WA0061.jpg", 1280],
  "garden-gazebo": ["IMG-20251020-WA0050.jpg", 1280],
  "garden-path": ["IMG-20251020-WA0064.jpg", 1280],
  "garden-fruit": ["IMG-20251024-WA0055.jpg", 1280],
};

const STEPS = [640, 1280, 1920];
const map = {};
let total = 0;

for (const [name, [file, max]] of Object.entries(manifest)) {
  // Phone photos received via WhatsApp carry a "vivo V50 Lite" mark in the bottom-left corner: crop that strip off.
  const watermarked = /^IMG-2025\d+-WA/.test(file);
  let input = await sharp(path.join(SRC, file)).rotate().toBuffer();
  let meta = await sharp(input).metadata();
  if (watermarked) {
    input = await sharp(input).extract({ left: 0, top: 0, width: meta.width, height: Math.round(meta.height * 0.9) }).toBuffer();
    meta = await sharp(input).metadata();
  }
  const srcW = meta.width;
  const srcH = meta.height;
  const widths = STEPS.filter((w) => w <= Math.min(max, srcW));
  if (!widths.length || widths.at(-1) < Math.min(max, srcW)) widths.push(Math.min(max, srcW));
  const uniq = [...new Set(widths)];
  for (const w of uniq) {
    const out = path.join(OUT, `${name}-${w}.webp`);
    // Size cap per width: noisy phone photos step quality down until they fit.
    const cap = w >= 1600 ? 260_000 : w >= 1000 ? 200_000 : 90_000;
    let q = w >= 1600 ? 66 : 70;
    let buf;
    for (;;) {
      buf = await sharp(input).resize({ width: w, withoutEnlargement: true }).webp({ quality: q, effort: 5 }).toBuffer();
      if (buf.length <= cap || q <= 46) break;
      q -= 6;
    }
    fs.writeFileSync(out, buf);
    total += buf.length;
  }
  map[name] = { w: srcW, h: srcH, widths: uniq };
}

// logos: trim transparent padding, keep alpha
for (const [name, file] of [["logo-green", "image-removebg-preview-7.png"], ["logo-white", "image-removebg-preview-8.png"]]) {
  const out = path.join(OUT, `${name}.webp`);
  const info = await sharp(path.join(SRC, file)).trim().resize({ width: 400, withoutEnlargement: true })
    .webp({ quality: 90, alphaQuality: 100 }).toFile(out);
  total += fs.statSync(out).size;
  map[name] = { w: info.width, h: info.height, widths: [] };
}
await sharp(path.join(SRC, "image-removebg-preview-7.png")).trim().resize(256, 256, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png().toFile(path.resolve("app/icon.png"));

fs.mkdirSync(path.dirname(MAP), { recursive: true });
fs.writeFileSync(MAP, JSON.stringify(map, null, 1));
console.log(`${Object.keys(map).length} images, ${(total / 1024 / 1024).toFixed(2)} MB in public/img`);
