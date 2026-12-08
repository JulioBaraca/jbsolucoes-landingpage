// Gera os rasters do site a partir das fontes originais. Uso: node scripts/prepare-images.mjs [--caderlink]
// Proveniência:
//  - src/assets/source/ceo-original.jpg: foto real do fundador (CEO.jpg do pacote de marca, 2026-12-06).
//  - src/assets/img/caderlink-*.png: capturas da landing pública do CaderLink (https://cader-link.vercel.app),
//    produto da própria JB Soluções; dados fictícios da "Barbearia Demo".
import sharp from 'sharp';
import { launch } from './browser.mjs';

const out = (f) => new URL(`../src/assets/img/${f}`, import.meta.url).pathname;
const src = (f) => new URL(`../src/assets/source/${f}`, import.meta.url).pathname;

// Retrato: recorte justo do rosto (corta o topo da cabeça) + duotom (sombras #00122E, luzes #EAF5FF) para neutralizar o fundo de evento.
async function portrait() {
  const { data, info } = await sharp(src('ceo-original.jpg'))
    .rotate()
    .extract({ left: 300, top: 700, width: 680, height: 850 })
    .resize(680, 850) // resolução nativa do recorte: sem ampliação
    .greyscale()
    .gamma(1.6)
    .linear(0.92, 8)
    .blur(0.4)
    .raw()
    .toBuffer({ resolveWithObject: true });
  const dark = [0x00, 0x0f, 0x26];
  const mid = [0x0a, 0x3d, 0x8f];
  const light = [0xdc, 0xeb, 0xff];
  const rgb = Buffer.alloc(info.width * info.height * 3);
  for (let i = 0; i < info.width * info.height; i++) {
    const t = data[i] / 255;
    const [a, b, k] = t < 0.55 ? [dark, mid, t / 0.55] : [mid, light, (t - 0.55) / 0.45];
    for (let c = 0; c < 3; c++) rgb[i * 3 + c] = Math.round(a[c] + (b[c] - a[c]) * k);
  }
  await sharp(rgb, { raw: { width: info.width, height: info.height, channels: 3 } })
    .jpeg({ quality: 90, mozjpeg: true })
    .withMetadata({ exif: {} })
    .toFile(out('julio-baraca-duotom.jpg'));
}

// Telas reais do CaderLink (recortes por elemento, 2x).
async function caderlink() {
  const b = await launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, reducedMotion: 'reduce' });
  await p.goto('https://cader-link.vercel.app/', { waitUntil: 'networkidle' });
  const shots = [
    ['[aria-label^="Celular mostrando a reserva"]', 'caderlink-reserva-confirmada.png'],
    ['[aria-label^="Página de reserva da Barbearia Demo"]', 'caderlink-pagina-reserva.png'],
  ];
  for (const [sel, file] of shots) {
    const el = p.locator(sel).first();
    await el.scrollIntoViewIfNeeded();
    await p.waitForTimeout(1200);
    await el.screenshot({ path: out(file), omitBackground: true });
  }
  const painel = p.locator('figure').nth(1).locator(':scope > div').first();
  await painel.scrollIntoViewIfNeeded();
  await p.waitForTimeout(1200);
  // Recorta só o cartão do painel (sem a legenda e a sombra da landing do CaderLink).
  const raw = await painel.screenshot();
  await sharp(raw).extract({ left: 0, top: 0, width: 1292, height: 1372 }).png().toFile(out('caderlink-painel-agenda.png'));
  await b.close();
}

await portrait();
if (process.argv.includes('--caderlink')) await caderlink();
console.log('Imagens geradas.');
