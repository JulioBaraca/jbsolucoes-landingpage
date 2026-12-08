// Capturas para revisão visual. Uso: node scripts/shots.mjs [url] [saida]
// 1) página inteira com movimento reduzido (layout estático) em 5 larguras;
// 2) com movimento, telas sucessivas no desktop e no celular (seções fixadas e animadas).
import { mkdirSync } from 'node:fs';
import { launch } from './browser.mjs';

const url = process.argv[2] ?? 'http://localhost:4321/';
const out = process.argv[3] ?? '.impeccable/review';
mkdirSync(out, { recursive: true });

const sizes = [
  ['ultrawide', 2560, 1080],
  ['desktop', 1440, 900],
  ['notebook', 1280, 720],
  ['tablet', 820, 1180],
  ['mobile', 390, 844],
];

const b = await launch();
for (const [name, width, height] of sizes) {
  const p = await b.newPage({ viewport: { width, height }, reducedMotion: 'reduce' });
  await p.goto(url, { waitUntil: 'networkidle' });
  await p.evaluate(async () => {
    for (const img of document.querySelectorAll('img')) img.loading = 'eager';
    await document.fonts.ready;
  });
  await p.waitForTimeout(400);
  await p.screenshot({ path: `${out}/full-${name}.png`, fullPage: true });
  await p.close();
}

for (const [name, width, height, step] of [
  ['desktop', 1440, 900, 900],
  ['mobile', 390, 844, 844],
]) {
  const p = await b.newPage({ viewport: { width, height } });
  await p.goto(url, { waitUntil: 'networkidle' });
  await p.waitForTimeout(3600);
  await p.screenshot({ path: `${out}/${name}.png` });
  const total = await p.evaluate(() => document.documentElement.scrollHeight);
  let i = 1;
  for (let y = step; y < total; y += step) {
    await p.evaluate((yy) => window.scrollTo(0, yy), y);
    await p.waitForTimeout(1300);
    await p.screenshot({ path: `${out}/${name}-scroll-${String(i++).padStart(2, '0')}.png` });
  }
  await p.close();
}
await b.close();
console.log('Capturas em', out);
