/**
 * AAM POWER — image preparation pipeline.
 *
 * Converts the official AAM POWER product photography and logo into
 * web-ready assets under /assets and /app. Product photographs are only
 * resized, re-encoded and (for cut-outs) trimmed — colours, logos and
 * product appearance are never altered.
 *
 * Sources (override with env vars if the folders move):
 *   AAM_PHOTOS  D:/Docs/AAM PowerPictures (New)
 *   AAM_LOGO    D:/Projects/AAM POWER WEBSIE/Social Website/public/aam-power-logo.png
 *
 * Run:  npm run images
 */
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PHOTOS = process.env.AAM_PHOTOS ?? "D:/Docs/AAM PowerPictures (New)";
const LOGO = process.env.AAM_LOGO ?? "D:/Projects/AAM POWER WEBSIE/Social Website/public/aam-power-logo.png";

const SRC = {
  final: path.join(PHOTOS, "FINAL PRODUCTS"),
  removed: path.join(PHOTOS, "Final AAM Power", "Background Removed"),
  studio: path.join(PHOTOS, "With Back Ground"),
  photoshop: path.join(PHOTOS, "Final AAM Power", "Photoshop"),
};

const OUT = {
  products: path.join(ROOT, "assets", "images", "products"),
  photos: path.join(ROOT, "assets", "images", "photos"),
  brand: path.join(ROOT, "assets", "brand"),
  app: path.join(ROOT, "app"),
};

/* ---------------------------------------------------------------- */
/* Asset manifest                                                    */
/* ---------------------------------------------------------------- */

/** Transparent product cut-outs (already background-removed by AAM POWER). */
const CUTOUTS = [
  // Featured product lines (documented in PRODUCTS DESCRIPTION.docx)
  ["brake-shoe", SRC.final, "1.png"],
  ["brake-shoe-standing", SRC.final, "3.png"],
  ["brake-shoe-plus", SRC.final, "50.png"],
  ["air-filter", SRC.final, "4.png"],
  ["air-filter-boxed", SRC.final, "37.png"],
  ["levers", SRC.final, "17.png"],
  ["levers-black", SRC.final, "68.png"],
  ["levers-chrome", SRC.final, "26.png"],
  ["flasher-relay", SRC.final, "59.png"],
  ["flasher-relay-boxed", SRC.final, "32.png"],
  ["control-cables", SRC.removed, "86.png"],
  ["control-cables-bundle", SRC.removed, "69.png"],
  // Complete range (names printed on AAM POWER packaging or plainly visible)
  ["ignition-switch", SRC.final, "43.png"],
  ["handle-lock", SRC.final, "30.png"],
  ["fuel-tank-cap", SRC.final, "61.png"],
  ["bearings", SRC.final, "45.png"],
  ["oil-seals", SRC.final, "40.png"],
  ["lever-holder-set", SRC.final, "42.png"],
  ["piston-kit", SRC.final, "63.png"],
  ["spark-plug", SRC.removed, "122.png"],
  ["valve-oil-seal", SRC.removed, "117.png"],
  ["outer-clutch", SRC.removed, "99.png"],
  ["magnet-plate", SRC.removed, "103.png"],
  ["sprocket-panel", SRC.removed, "106.png"],
  ["chain-sprocket", SRC.removed, "78.png"],
];

/**
 * Studio photographs (full resolution originals, 3000–6000px).
 * [name, folder, file, maxWidth]
 */
const PHOTOS_LIST = [
  // Hero
  ["hero-brake-shoe", SRC.studio, "PSX_20190314_121446.jpg", 2400],
  ["hero-air-filter", SRC.studio, "IMG_4346_edited.jpg", 2000],
  ["hero-levers", SRC.studio, "IMG_4338_edited.jpg", 2600],
  // Showcase
  ["showcase-brake-shoe", SRC.studio, "PSX_20190314_120537.jpg", 2200],
  ["showcase-air-filter", SRC.studio, "IMG_4362_edited.jpg", 2200],
  ["showcase-levers", SRC.studio, "IMG_4310_edited.jpg", 2200],
  // Brand banner
  ["banner-levers", SRC.studio, "IMG_4343_edited.jpg", 3000],
  // Technology
  ["tech-spokes", SRC.photoshop, "IMG_6573_edited.jpg", 1800],
  ["tech-brake-lining", SRC.studio, "PSX_20190314_122945.jpg", 1800],
  ["tech-air-filter", SRC.studio, "IMG_4354_edited.jpg", 1800],
  ["tech-relay", SRC.studio, "IMG_4405_edited.jpg", 1800],
  ["tech-cables", SRC.photoshop, "IMG_6516_edited.jpg", 1800],
  // About
  ["about-brake-plus", SRC.studio, "PSX_20190314_121809.jpg", 1800],
  ["about-bearings", SRC.studio, "IMG_4389_edited.jpg", 1400],
  // Product galleries
  ["gallery-brake-shoe-box", SRC.studio, "PSX_20190314_124205.jpg", 1600],
  ["gallery-relay", SRC.studio, "IMG_4397_edited.jpg", 1600],
  ["gallery-cables", SRC.photoshop, "IMG_6521_edited.jpg", 1600],
  ["gallery-spokes-pack", SRC.photoshop, "IMG_6576_edited.jpg", 1600],
];

/* ---------------------------------------------------------------- */
/* Helpers                                                          */
/* ---------------------------------------------------------------- */

async function cutout(name, dir, file) {
  const out = path.join(OUT.products, `${name}.webp`);
  const trimmed = await sharp(path.join(dir, file)).ensureAlpha().trim({ threshold: 2 }).toBuffer({ resolveWithObject: true });
  const { width, height } = trimmed.info;
  const pad = Math.round(Math.max(width, height) * 0.04);
  await sharp(trimmed.data)
    .extend({ top: pad, bottom: pad, left: pad, right: pad, background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .webp({ quality: 90, alphaQuality: 100, effort: 6 })
    .toFile(out);
  return `${name}.webp ${width + pad * 2}x${height + pad * 2}`;
}

async function photo(name, dir, file, maxWidth) {
  const out = path.join(OUT.photos, `${name}.jpg`);
  const info = await sharp(path.join(dir, file))
    .rotate()
    .resize({ width: maxWidth, height: maxWidth, fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: 84, mozjpeg: true, progressive: true })
    .toFile(out);
  return `${name}.jpg ${info.width}x${info.height} ${(info.size / 1024).toFixed(0)}KB`;
}

/** Solve a small dense linear system (Gaussian elimination with pivoting). */
function solve(A, b) {
  const n = b.length;
  for (let i = 0; i < n; i++) {
    let m = i;
    for (let k = i + 1; k < n; k++) if (Math.abs(A[k][i]) > Math.abs(A[m][i])) m = k;
    [A[i], A[m]] = [A[m], A[i]];
    [b[i], b[m]] = [b[m], b[i]];
    for (let k = i + 1; k < n; k++) {
      const f = A[k][i] / A[i][i];
      for (let j = i; j < n; j++) A[k][j] -= f * A[i][j];
      b[k] -= f * b[i];
    }
  }
  const x = new Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    let s = b[i];
    for (let j = i + 1; j < n; j++) s -= A[i][j] * x[j];
    x[i] = s / A[i][i];
  }
  return x;
}

/**
 * The wheel-spoke photographs were never background-removed by the studio.
 * The backdrop is an evenly lit seamless sweep, so it is modelled as a smooth
 * cubic surface fitted to backdrop pixels only; alpha comes from each pixel's
 * colour distance to that surface, and the backdrop tint is un-mixed from
 * semi-transparent edges. Shadows are kept, neutralised to grey.
 */
async function studioCutout(name, dir, file, width = 1000, t0 = 10, t1 = 30) {
  const { data, info } = await sharp(path.join(dir, file)).rotate().removeAlpha().resize({ width }).raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height, N = W * H;
  const feats = (x, y) => [1, x, y, x * x, x * y, y * y, x * x * x, y * y * y, x * x * y, x * y * y];
  const lum = (i) => 0.299 * data[i * 3] + 0.587 * data[i * 3 + 1] + 0.114 * data[i * 3 + 2];
  const samples = [];
  for (let i = 0; i < N; i += 7) samples.push(lum(i));
  samples.sort((a, b) => a - b);
  const median = samples[Math.floor(samples.length * 0.6)];
  const isBg = new Uint8Array(N);
  for (let i = 0; i < N; i++) isBg[i] = Math.abs(lum(i) - median) < 18 ? 1 : 0;

  let coef = [];
  const surface = (c, f) => coef[c].reduce((s, k, p) => s + k * f[p], 0);
  for (let it = 0; it < 4; it++) {
    coef = [0, 1, 2].map((c) => {
      const A = Array.from({ length: 10 }, () => new Array(10).fill(0));
      const b = new Array(10).fill(0);
      for (let y = 0; y < H; y += 3)
        for (let x = 0; x < W; x += 3) {
          const i = y * W + x;
          if (!isBg[i]) continue;
          const f = feats(x / W - 0.5, y / H - 0.5);
          for (let p = 0; p < 10; p++) {
            b[p] += f[p] * data[i * 3 + c];
            for (let q = 0; q < 10; q++) A[p][q] += f[p] * f[q];
          }
        }
      for (let p = 0; p < 10; p++) A[p][p] += 1e-3;
      return solve(A, b);
    });
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) {
        const i = y * W + x;
        const f = feats(x / W - 0.5, y / H - 0.5);
        let d = 0;
        for (let c = 0; c < 3; c++) d += (data[i * 3 + c] - surface(c, f)) ** 2;
        isBg[i] = Math.sqrt(d) < t0 + 4 ? 1 : 0;
      }
  }

  const out = Buffer.alloc(N * 4);
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const i = y * W + x;
      const f = feats(x / W - 0.5, y / H - 0.5);
      const bg = [surface(0, f), surface(1, f), surface(2, f)];
      const d = Math.sqrt(bg.reduce((s, v, c) => s + (data[i * 3 + c] - v) ** 2, 0));
      const a = Math.max(0, Math.min(1, (d - t0) / (t1 - t0)));
      const rgb = [0, 1, 2].map((c) => (a > 0.02 ? (data[i * 3 + c] - (1 - a) * bg[c]) / a : data[i * 3 + c]));
      // Soft shadow pixels: neutralise the warm backdrop tint.
      if (a < 0.6) {
        const l = 0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2];
        const k = 1 - a / 0.6;
        for (let c = 0; c < 3; c++) rgb[c] = rgb[c] * (1 - k) + l * k;
      }
      for (let c = 0; c < 3; c++) out[i * 4 + c] = Math.max(0, Math.min(255, Math.round(rgb[c])));
      out[i * 4 + 3] = Math.round(a * 255);
    }

  const trimmed = await sharp(out, { raw: { width: W, height: H, channels: 4 } }).trim({ threshold: 2 }).png().toBuffer({ resolveWithObject: true });
  const pad = Math.round(Math.max(trimmed.info.width, trimmed.info.height) * 0.04);
  await sharp(trimmed.data)
    .extend({ top: pad, bottom: pad, left: pad, right: pad, background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .webp({ quality: 90, alphaQuality: 100, effort: 6 })
    .toFile(path.join(OUT.products, `${name}.webp`));
  return `${name}.webp (studio cut-out)`;
}

/* ---------------------------------------------------------------- */
/* Brand assets                                                     */
/* ---------------------------------------------------------------- */

async function brand() {
  const logo = await sharp(LOGO).ensureAlpha().trim({ threshold: 2 }).png().toBuffer();
  await sharp(logo).png({ compressionLevel: 9 }).toFile(path.join(OUT.brand, "logo.png"));

  // Reversed logo for dark backgrounds: blue artwork → white, red swoosh/tagline kept.
  const { data, info } = await sharp(logo).raw().toBuffer({ resolveWithObject: true });
  const rev = Buffer.from(data);
  for (let i = 0; i < info.width * info.height; i++) {
    const r = data[i * 4], g = data[i * 4 + 1], b = data[i * 4 + 2];
    if (b > r + 18) {
      rev[i * 4] = 255;
      rev[i * 4 + 1] = 255;
      rev[i * 4 + 2] = 255;
    }
  }
  await sharp(rev, { raw: info }).png({ compressionLevel: 9 }).toFile(path.join(OUT.brand, "logo-white.png"));

  // AA® mark (left part of the logo) for favicons.
  const markRaw = await sharp(LOGO).ensureAlpha().extract({ left: 25, top: 0, width: 384, height: 152 }).raw().toBuffer({ resolveWithObject: true });
  const m = markRaw.data, mw = markRaw.info.width;
  // Erase the sliver of the wordmark's first "A" that intrudes at the top-right.
  for (let y = 0; y < 118; y++) for (let x = 366; x < mw; x++) m[(y * mw + x) * 4 + 3] = 0;
  const mark = await sharp(m, { raw: markRaw.info }).trim({ threshold: 2 }).png().toBuffer();
  const markMeta = await sharp(mark).metadata();
  const sq = Math.round(markMeta.width * 1.08);
  const top = Math.round((sq - markMeta.height) / 2);
  const markSquare = await sharp(mark)
    .extend({ top, bottom: sq - markMeta.height - top, left: Math.round((sq - markMeta.width) / 2), right: sq - markMeta.width - Math.round((sq - markMeta.width) / 2), background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();
  await sharp(markSquare).resize(512, 512).png().toFile(path.join(OUT.app, "icon.png"));
  await sharp(markSquare)
    .resize(148, 148)
    .extend({ top: 16, bottom: 16, left: 16, right: 16, background: "#ffffff" })
    .flatten({ background: "#ffffff" })
    .png()
    .toFile(path.join(OUT.app, "apple-icon.png"));

  // Open Graph image: studio photograph + logo plate.
  const ogPhoto = await sharp(path.join(SRC.studio, "PSX_20190314_121446.jpg")).rotate().resize(760, 630, { fit: "cover", position: "centre" }).toBuffer();
  const ogLogo = await sharp(logo).resize({ width: 330 }).toBuffer();
  const ogLogoMeta = await sharp(ogLogo).metadata();
  const text = Buffer.from(`<svg width="440" height="630" xmlns="http://www.w3.org/2000/svg">
    <rect width="440" height="630" fill="#ffffff"/>
    <rect x="55" y="${118 + ogLogoMeta.height + 34}" width="56" height="4" fill="#BB001D"/>
    <text x="55" y="${118 + ogLogoMeta.height + 92}" font-family="Arial, Helvetica, sans-serif" font-size="40" font-weight="700" fill="#001949">Power in</text>
    <text x="55" y="${118 + ogLogoMeta.height + 140}" font-family="Arial, Helvetica, sans-serif" font-size="40" font-weight="700" fill="#001949">every part.</text>
    <text x="55" y="560" font-family="Arial, Helvetica, sans-serif" font-size="18" fill="#444650">Motorcycle spare parts · Multan, Pakistan</text>
  </svg>`);
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#ffffff" } })
    .composite([
      { input: text, left: 0, top: 0 },
      { input: ogLogo, left: 55, top: 118 },
      { input: ogPhoto, left: 440, top: 0 },
    ])
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(path.join(OUT.app, "opengraph-image.jpg"));
  return "logo.png, logo-white.png, icon.png, apple-icon.png, opengraph-image.jpg";
}

/* ---------------------------------------------------------------- */

async function main() {
  await Promise.all(Object.values(OUT).map((d) => mkdir(d, { recursive: true })));
  console.log("Brand:", await brand());
  for (const [name, dir, file] of CUTOUTS) console.log("Cut-out:", await cutout(name, dir, file));
  console.log("Cut-out:", await studioCutout("wheel-spokes", SRC.photoshop, "IMG_6573_edited.jpg"));
  console.log("Cut-out:", await studioCutout("wheel-spokes-pack", SRC.photoshop, "IMG_6576_edited.jpg"));
  for (const [name, dir, file, w] of PHOTOS_LIST) console.log("Photo:", await photo(name, dir, file, w));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
