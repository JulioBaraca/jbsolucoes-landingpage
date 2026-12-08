// Gera public/og.png (1200×630) e public/apple-touch-icon.png (180×180) a partir do sistema do site.
// Proveniência: composição própria em HTML/CSS com a fonte Manrope e o monograma oficial; sem imagens de terceiros.
import { readFileSync } from 'node:fs';
import sharp from 'sharp';
import { launch } from './browser.mjs';

const root = new URL('..', import.meta.url).pathname;
const font = readFileSync(`${root}public/fonts/manrope-latin.woff2`).toString('base64');
const mono = readFileSync(`${root}public/brand/jb-monograma.svg`, 'utf8').replace(/fill: #[0-9a-f]{6}/gi, 'fill: #fff');
const cells = (t, n) =>
  Array.from({ length: n }, (_, i) => `<span class="c"><b>${t[i] && t[i] !== ' ' ? t[i] : '&nbsp;'}</b></span>`).join('');

const html = `<!doctype html><html><head><style>
@font-face{font-family:M;src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:200 800}
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;background:#040507;color:#fff;font-family:M;padding:64px 72px;display:flex;flex-direction:column;justify-content:space-between}
.top{display:flex;align-items:center;gap:16px;font-size:30px;font-weight:600}.top svg{width:58px;height:58px}
.top b{font-weight:800}
h1{font-size:70px;font-weight:600;letter-spacing:-.04em;line-height:1}
.row{display:flex;gap:5px;margin-top:22px}.c{position:relative;width:94px;height:127px;background:#0e1117;border-radius:2px;display:grid;place-items:center;font-size:86px;font-weight:700;overflow:hidden}
.c:before{content:'';position:absolute;inset:0 0 50% 0;background:#12161e}.c:after{content:'';position:absolute;left:0;right:0;top:63px;height:1px;background:#000}.c b{position:relative;z-index:1}
.foot{display:flex;justify-content:space-between;font-size:22px;color:#b9c3d1}.foot i{font-style:normal;color:#17a1fe}
</style></head><body>
<div class="top">${mono}<span><b>JB</b> Soluções</span></div>
<div><h1>Transformamos ideias em</h1><div class="row">${cells('PRODUTOS', 10)}</div></div>
<div class="foot"><span>Produtos SaaS, automação e soluções digitais</span><i>jbsolucoesti.com</i></div>
</body></html>`;

const b = await launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.setContent(html);
await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: `${root}public/og.png` });
await b.close();

const icon = readFileSync(`${root}public/brand/jb-monograma.svg`, 'utf8').replace(/fill: #[0-9a-f]{6}/gi, 'fill: #fff');
const glyph = await sharp(Buffer.from(icon)).resize(128, 128).png().toBuffer();
await sharp({ create: { width: 180, height: 180, channels: 4, background: '#004AAD' } })
  .composite([{ input: glyph, left: 26, top: 26 }])
  .png()
  .toFile(`${root}public/apple-touch-icon.png`);
console.log('og.png e apple-touch-icon.png gerados');
