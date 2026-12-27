// Régénère toutes les icônes PNG à partir de public/favicon.svg (marque officielle).
// Usage : npm i -D sharp && node scripts/build-icons.mjs
import { readFileSync, mkdirSync } from "node:fs";
import sharp from "sharp";

const svg = readFileSync("public/favicon.svg");
const square = readFileSync("public/favicon.svg", "utf8").replace(/rx="[\d.]+"/, 'rx="0"');
mkdirSync("public", { recursive: true });

for (const size of [16, 32, 48, 192, 512]) {
  await sharp(svg).resize(size, size).png().toFile(`public/icon-${size}.png`);
}
await sharp(svg).resize(32, 32).png().toFile("public/favicon-32.png");
await sharp(svg).resize(16, 16).png().toFile("public/favicon-16.png");
await sharp(Buffer.from(square)).resize(180, 180).png().toFile("public/apple-touch-icon.png");
// maskable : fond plein + glyphe réduit dans la zone sûre (80 %)
const glyph = await sharp(svg).resize(400, 400).png().toBuffer();
await sharp({ create: { width: 512, height: 512, channels: 4, background: "#FAAB22" } })
  .composite([{ input: glyph, left: 56, top: 56 }])
  .png()
  .toFile("public/icon-maskable-512.png");
console.log("icônes régénérées");
