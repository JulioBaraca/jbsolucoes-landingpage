// Testes ponta a ponta sobre o build (dist/), servido com os mesmos cabeçalhos do vercel.json.
// Uso: npm run build && npm run test:e2e   (CHECK_EXTERNAL=0 pula a verificação de links externos)
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { createRequire } from 'node:module';
import { launch } from './browser.mjs';

const root = new URL('../dist/', import.meta.url).pathname;
const vercel = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));
const globalHeaders = vercel.headers.find((h) => h.source === '/(.*)').headers;
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.woff2': 'font/woff2',
};

const server = createServer(async (req, res) => {
  let path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (path.endsWith('/')) path += 'index.html';
  const file = join(root, path);
  try {
    if (!file.startsWith(root) || !(await stat(file)).isFile()) throw new Error('404');
    for (const h of globalHeaders) res.setHeader(h.key, h.value);
    res.setHeader('Content-Type', types[extname(file)] ?? 'application/octet-stream');
    res.end(await readFile(file));
  } catch {
    res.statusCode = 404;
    res.end('404');
  }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}/`;

const failures = [];
const check = (ok, msg) => {
  console.log(`${ok ? '✔' : '✖'} ${msg}`);
  if (!ok) failures.push(msg);
};

const require = createRequire(import.meta.url);
const axeSource = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const browser = await launch();

async function open(opts = {}) {
  const page = await browser.newPage(opts);
  const problems = [];
  page.on('console', (m) => m.type() === 'error' && problems.push(m.text()));
  page.on('pageerror', (e) => problems.push(e.message));
  page.on('requestfailed', (r) => problems.push(`falhou: ${r.url()}`));
  await page.addInitScript(() => {
    window.__csp = [];
    document.addEventListener('securitypolicyviolation', (e) =>
      window.__csp.push(`${e.violatedDirective} ${e.blockedURI} ${e.sourceFile}:${e.lineNumber}`),
    );
  });
  await page.goto(base, { waitUntil: 'networkidle' });
  return { page, problems };
}

async function scrollThrough(page) {
  await page.evaluate(async () => {
    const h = document.documentElement.scrollHeight;
    for (let y = 0; y <= h; y += 500) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
  });
  await page.waitForTimeout(800);
}

// 1. Desktop com movimento: erros, CSP, conteúdo e links
{
  const { page, problems } = await open({ viewport: { width: 1440, height: 900 } });
  await scrollThrough(page);
  const csp = await page.evaluate(() => window.__csp);
  check(csp.length === 0, `sem violações de CSP${csp.length ? ': ' + csp.join(' | ') : ''}`);
  check(problems.length === 0, `sem erros de console/rede${problems.length ? ': ' + problems.join(' | ') : ''}`);

  const h1 = await page.locator('h1').innerText();
  check(/Transformamos ideias em/.test(h1) && /produtos digitais/i.test(h1), 'título principal acessível completo');
  const flap = await page.locator('#hero-flap').getAttribute('data-flap');
  check(flap === 'PRODUTOS', `painel do título assenta em PRODUTOS (atual: ${flap})`);

  for (const id of ['sobre', 'competencias', 'produtos', 'caderlink', 'liganza', 'filosofia', 'fundador', 'futuro', 'contato', 'versoes']) {
    check((await page.locator(`#${id}`).count()) === 1, `seção #${id} existe`);
  }
  const hrefs = await page.$$eval('a[href]', (as) => as.map((a) => a.getAttribute('href')));
  const internal = [...new Set(hrefs.filter((h) => h.startsWith('#')))];
  for (const h of internal) {
    check(h === '#conteudo' || h === '#topo' ? true : (await page.locator(h).count()) === 1, `âncora ${h} aponta para algo`);
  }
  check(hrefs.includes('mailto:julio.baraca@jbsolucoesti.com'), 'e-mail do CEO clicável (mailto)');
  check(hrefs.some((h) => h.startsWith('https://wa.me/5516997028420')), 'WhatsApp preservado');
  check(hrefs.includes('https://www.linkedin.com/in/julio-baraca/'), 'LinkedIn do CEO preservado');
  const blankNoOpener = await page.$$eval('a[target=_blank]', (as) => as.every((a) => /noopener/.test(a.rel)));
  check(blankNoOpener, 'links em nova aba usam rel="noopener"');

  if (process.env.CHECK_EXTERNAL !== '0') {
    const external = [...new Set(hrefs.filter((h) => /^https:/.test(h)))];
    for (const url of external) {
      try {
        const r = await fetch(url, { method: 'GET', redirect: 'follow', signal: AbortSignal.timeout(12000) });
        // LinkedIn responde 999/429 a robôs; consideramos alcançável.
        const bot = url.includes('linkedin.com') && [429, 999].includes(r.status);
        check(r.ok || bot, `link externo responde (${r.status}) ${url}`);
      } catch (e) {
        check(false, `link externo inacessível ${url}: ${e.message}`);
      }
    }
  }

  // Navegação por âncora leva à seção
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);
  await page.locator('.hdr-nav a[href="#fundador"]').click();
  await page.waitForTimeout(2200);
  const top = await page.locator('#fundador').evaluate((el) => el.getBoundingClientRect().top);
  check(Math.abs(top - 64) < 80, `menu leva à seção do fundador (topo em ${Math.round(top)}px)`);
  await page.close();
}

// 2. Acessibilidade (axe) com movimento reduzido, em desktop e celular
for (const [name, viewport] of [
  ['desktop', { width: 1440, height: 900 }],
  ['celular', { width: 390, height: 844 }],
]) {
  const { page } = await open({ viewport, reducedMotion: 'reduce', bypassCSP: true });
  await page.addScriptTag({ content: axeSource });
  const result = await page.evaluate(() =>
    window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] }),
  );
  const v = result.violations.map((x) => `${x.id} (${x.nodes.length}): ${x.nodes[0]?.target}`);
  check(v.length === 0, `axe ${name}: ${result.passes.length} regras aprovadas, ${v.length} violações${v.length ? ' → ' + v.join(' | ') : ''}`);
  await page.close();
}

// 3. Sem rolagem horizontal em larguras comuns
for (const width of [320, 360, 390, 768, 1024, 1280, 1440, 1920, 2560]) {
  const { page } = await open({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
  const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  check(over <= 0, `${width}px sem rolagem horizontal (excesso ${over}px)`);
  await page.close();
}

// 4. Menu móvel: teclado, Esc e foco
{
  const { page } = await open({ viewport: { width: 390, height: 844 } });
  const toggle = page.locator('[data-menu-toggle]');
  await toggle.focus();
  await page.keyboard.press('Enter');
  check((await toggle.getAttribute('aria-expanded')) === 'true', 'menu abre pelo teclado');
  check(await page.locator('#menu-movel').isVisible(), 'painel do menu visível');
  await page.keyboard.press('Escape');
  check((await toggle.getAttribute('aria-expanded')) === 'false', 'Esc fecha o menu');
  check(await toggle.evaluate((el) => el === document.activeElement), 'foco volta ao botão do menu');
  await toggle.click();
  await page.locator('#menu-movel a[href="#contato"]').click();
  await page.waitForTimeout(2000);
  check(await page.locator('#menu-movel').isHidden(), 'menu fecha ao escolher um destino');
  await page.close();
}

// 5. Movimento reduzido: nada escondido, sem Lenis, título já assentado
{
  const { page } = await open({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const state = await page.evaluate(() => ({
    lenis: document.documentElement.classList.contains('lenis'),
    motion: document.documentElement.classList.contains('js-motion'),
    flap: document.querySelector('#hero-flap')?.textContent?.replace(/\s/g, ''),
    pinned: document.querySelectorAll('.pin-spacer').length,
  }));
  check(!state.lenis && !state.motion, 'movimento reduzido desliga Lenis e animações');
  check(state.pinned === 0, 'movimento reduzido não fixa seções');
  check(state.flap === 'PRODUTOS', 'título mostra PRODUTOS sem animação');
  await page.close();
}

await browser.close();
server.close();
if (failures.length) {
  console.error(`\n${failures.length} verificação(ões) falharam.`);
  process.exit(1);
}
console.log('\nTodas as verificações passaram.');
