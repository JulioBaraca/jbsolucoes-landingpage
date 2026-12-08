import { chromium } from 'playwright-core';
import { homedir } from 'node:os';
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

/** Chromium baixado pelo Playwright (~/.cache/ms-playwright) ou CHROME_PATH. */
export function chromePath() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const base = join(homedir(), '.cache/ms-playwright');
  const dirs = existsSync(base) ? readdirSync(base).filter((d) => /^chromium-\d+$/.test(d)).sort().reverse() : [];
  for (const d of dirs) {
    const p = join(base, d, 'chrome-linux64/chrome');
    if (existsSync(p)) return p;
  }
  throw new Error('Chromium não encontrado. Defina CHROME_PATH ou rode "npx playwright install chromium".');
}

export const launch = () => chromium.launch({ executablePath: chromePath(), headless: true });
