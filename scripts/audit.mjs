#!/usr/bin/env node
import { createRequire } from 'node:module';
import { existsSync } from 'node:fs';
import { mkdir, mkdtemp, writeFile } from 'node:fs/promises';
import { basename, join, resolve } from 'node:path';


const usage = 'node scripts/audit.mjs http://localhost:3000/path --out <folder> [--widths 320,390,768,1280,1440,1920] [--wait 300]';
function fail(reason) {
  process.stderr.write(`Audit incomplete. ${reason}\n`);
  process.exitCode = 2;
}

function parse(args) {
  const [url, ...rest] = args;
  if (!url || rest.length % 2 !== 0) return;
  let target;
  try { target = new URL(url); } catch { return; }
  if (!['http:', 'https:'].includes(target.protocol) ||
      !['localhost', '127.0.0.1', '[::1]'].includes(target.hostname) ||
      target.username || target.password) return;
  const opts = {};
  for (let i = 0; i < rest.length; i += 2) {
    const key = rest[i];
    if (!['--out', '--widths', '--wait'].includes(key) || key in opts) return;
    opts[key] = rest[i + 1];
  }
  const out = opts['--out'];
  const widths = [...new Set((opts['--widths'] ?? '320,390,768,1280,1440,1920').split(',').map(Number))];
  const wait = Number(opts['--wait'] ?? 300);
  if (!out || widths.length > 12 ||
      widths.some(w => !Number.isInteger(w) || w < 240 || w > 3840) ||
      !Number.isInteger(wait) || wait < 0 || wait > 10000) return;
  return { target, out, widths, wait };
}

function loadPlaywright() {
  for (const req of [createRequire(resolve('package.json')), createRequire(import.meta.url)]) {
    try { return req('playwright'); } catch { /* Try the other module root. */ }
  }
}

// Runs in the page. Only known issue codes and geometry leave this function.
function inspect() {
  const root = document.documentElement;
  const viewport = root.clientWidth;
  const excess = Math.max(0, root.scrollWidth - viewport);
  const findings = {};
  function warn(code, rect) {
    const group = findings[code] ??= { count: 0, samples: [] };
    group.count++;
    if (rect && group.samples.length < 3) {
      group.samples.push([rect.x, rect.y, rect.width, rect.height].map(Math.round));
    }
  }
  const hidden = n => n.closest('[inert],[aria-hidden="true"]');
  const controls = 'button,a[href],input,select,textarea,summary,[role="button"],[role="link"],[role="switch"],[role="checkbox"],[role="tab"]';
  const text = el => Boolean(el?.textContent?.trim());
  function named(n) {
    const hasLabel = n.getAttribute('aria-labelledby')?.split(/\s+/).some(id => text(document.getElementById(id)));
    return hasLabel || n.getAttribute('aria-label')?.trim() || [...(n.labels ?? [])].some(text) ||
      n.title?.trim() || n.alt?.trim() || n.querySelector('img[alt]')?.alt?.trim() ||
      (n.matches('input[type=submit],input[type=reset]') ||
        (n.matches('input[type=button]') && n.value?.trim())) ||
      (!n.matches('select,input,textarea') && text(n));
  }
  function luminance(css) {
    const rgb = /^rgb\((\d+), (\d+), (\d+)\)$/.exec(css);
    if (!rgb) return;
    return rgb.slice(1).reduce((sum, channel, i) => {
      const v = Number(channel) / 255;
      const linear = v <= 0.04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4;
      return sum + linear * [.2126, .7152, .0722][i];
    }, 0);
  }
  let testedText = 0;
  function contrast(n, css, rect) {
    if (!text(n) || n.children.length || css.textShadow !== 'none' || n.matches(':disabled')) return;
    const fg = luminance(css.color);
    if (fg === undefined) return;
    let bg;
    for (let layer = n; layer; layer = layer.parentElement) {
      const s = getComputedStyle(layer);
      if (s.opacity !== '1' || s.filter !== 'none' || s.mixBlendMode !== 'normal') return;
      if (bg !== undefined) continue;
      if (s.backgroundImage !== 'none') return;
      if (s.backgroundColor === 'rgba(0, 0, 0, 0)') continue;
      bg = luminance(s.backgroundColor);
      if (bg === undefined) return;
    }
    if (bg === undefined) return;
    testedText++;
    const ratio = (Math.max(fg, bg) + .05) / (Math.min(fg, bg) + .05);
    const px = parseFloat(css.fontSize);
    const large = px >= 24 || (px >= 56 / 3 && Number(css.fontWeight) >= 700);
    if (ratio < (large ? 3 : 4.5)) warn('contrast', rect);
  }
  const nodes = document.body.querySelectorAll('*');
  if (nodes.length > 3000) warn('limitedScan');
  for (let i = 0; i < Math.min(nodes.length, 3000); i++) {
    const n = nodes[i];
    if (!(n instanceof HTMLElement) || n.closest('[inert]')) continue;
    const rect = n.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) continue;
    const css = getComputedStyle(n);
    if (css.visibility !== 'visible' || css.opacity === '0') continue;
    if (n.matches(controls) && !n.matches(':disabled')) {
      if (hidden(n) && n.tabIndex >= 0) warn('focusableHidden', rect);
      if (hidden(n)) continue;
      if (!named(n)) warn('name', rect);
      if (rect.width < 24 || rect.height < 24) warn('smallTarget', rect);
      const x = rect.left + rect.width / 2, y = rect.top + rect.height / 2;
      if (x >= 0 && x < viewport && y >= 0 && y < root.clientHeight) {
        const top = document.elementFromPoint(x, y);
        if (top && !n.contains(top) && !top.contains(n) && !n.labels?.length) warn('coveredCenter', rect);
      }
    }
    if (hidden(n)) continue;
    if (n.matches('img:not([alt])') && n.getAttribute('role') !== 'presentation') warn('alt', rect);
    if (n.childElementCount === 0 && text(n) && n.clientWidth &&
        n.scrollWidth > n.clientWidth + 1 && ['hidden', 'clip'].includes(css.overflowX)) warn('clippedText', rect);
    contrast(n, css, rect);
  }
  return { excess, testedText, findings };
}

async function auditWidth(browser, target, width, wait, folder) {
  const height = width < 768 ? 844 : 960;
  const context = await browser.newContext({
    viewport: { width, height }, deviceScaleFactor: 1, acceptDownloads: false,
    serviceWorkers: 'block', permissions: []
  });
  let blocked = 0, exceptions = 0, consoleErrors = 0, missingResources = 0;
  try {
    if (!context.routeWebSocket) throw new Error('unsupported');
    await context.routeWebSocket(/.*/, ws => { blocked++; ws.close(); });
    await context.route('**/*', async route => {
      const request = route.request();
      if (new URL(request.url()).origin !== target.origin ||
          !['GET', 'HEAD'].includes(request.method()) || request.resourceType() === 'eventsource') {
        blocked++;
        return route.abort();
      }
      // Chromium can follow redirects without re-entering the interception handler.
      // Require the final local URL, including its trailing slash if applicable.
      try {
        const response = await route.fetch({ maxRedirects: 0, timeout: 12000 });
        if (response.status() >= 300 && response.status() < 400 && response.status() !== 304) {
          blocked++;
          return await route.abort();
        }
        await route.fulfill({ response });
      } catch {
        missingResources++;
        await route.abort().catch(() => {});
      }
    });
    const page = await context.newPage();
    page.setDefaultTimeout(15000);
    page.on('pageerror', () => exceptions++);
    page.on('console', msg => { if (msg.type() === 'error') consoleErrors++; });
    page.on('response', r => { if (r.status() >= 400) missingResources++; });
    const response = await page.goto(target.href, { waitUntil: 'domcontentloaded' });
    if (!response?.ok() || new URL(page.url()).origin !== target.origin) throw new Error('navigation');
    const fontsReady = await page.evaluate(() => Promise.race([document.fonts.ready.then(() => true), new Promise(r => setTimeout(() => r(false), 3000))]));
    await page.waitForTimeout(wait);
    if (new URL(page.url()).origin !== target.origin) throw new Error('navigation');
    const { excess, testedText, findings } = await page.evaluate(inspect);
    const tooTall = await page.evaluate(() => document.documentElement.scrollHeight > 8000 || document.documentElement.scrollWidth > 4000);
    await page.screenshot({
      path: join(folder, `${width}.png`), fullPage: !tooTall, animations: 'disabled',
      mask: [page.locator('input,textarea,[contenteditable=true]')]
    });
    for (const [code, count] of Object.entries({
      exceptions, consoleErrors, missingResources, blocked, fontsPending: Number(!fontsReady), viewportCaptureOnly: Number(tooTall)
    })) {
      if (count) findings[code] = { count };
    }
    return { width, height, excess, testedText, findings };
  } finally { await context.close(); }
}

async function main() {
  const args = process.argv.slice(2);
  if (args.length === 1 && args[0] === '--help') return console.log(usage);
  const opts = parse(args);
  if (!opts) return fail(`Expected a loopback HTTP(S) URL. Usage: ${usage}`);
  const pw = loadPlaywright();
  if (!pw?.chromium) return fail('Playwright 1.48+ is required in the trusted project or skill environment.');
  const binaries = [process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH, pw.chromium.executablePath(), '/usr/bin/chromium', '/usr/bin/chromium-browser'];
  const executablePath = binaries.find(p => p && existsSync(p));
  let browser;
  try {
    browser = await pw.chromium.launch({ executablePath, headless: true });
  } catch { return fail('Chromium did not launch. Check Playwright and browser availability.'); }
  try {
    await mkdir(opts.out, { recursive: true, mode: 0o700 });
    const folder = await mkdtemp(join(opts.out, 'audit-'));
    console.log(`Local captures and report: ${basename(folder)}/ under --out`);
    const report = [];
    for (const width of opts.widths) {
      try {
        const row = await auditWidth(browser, opts.target, width, opts.wait, folder);
        report.push(row);
        const warnings = Object.entries(row.findings).map(([code, f]) => `${code}=${f.count}`);
        console.log(`${width}px overflow=${row.excess}px textSamples=${row.testedText} ${warnings.join(' ')}`.trim());
      } catch {
        report.push({width, incomplete: true});
        fail(`${width}px could not be checked. Use a final URL without redirects. Verify local route, Playwright 1.48+ and browser support.`);
      }
    }
    await writeFile(join(folder, 'report.json'), JSON.stringify(report, null, 2) + '\n', { mode: 0o600 });
    if (!process.exitCode && report.some(row => row.excess > 1)) process.exitCode = 1;
  } finally { await browser.close(); }
}
main().catch(() => fail('Check the trusted local environment and output permissions.'));
