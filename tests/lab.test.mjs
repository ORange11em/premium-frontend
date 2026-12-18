import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { existsSync } from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright');
import { fileURLToPath } from 'node:url';
const assets = new URL('../examples/motion-lab/', import.meta.url);
const app = 'http://127.0.0.1/index.html';

async function openLab(t, width) {
  const executablePath = process.env.CHROMIUM_PATH ||
    (existsSync(chromium.executablePath()) ? undefined :
      existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined);
  const browser = await chromium.launch({executablePath});
  t.after(() => browser.close());
  const page = await browser.newPage({
    viewport: { width, height: width < 600 ? 650 : 860 },
    hasTouch: width < 600, offline: true, locale: 'th-TH'
  });
  page.setDefaultTimeout(4500);
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if(m.type() === 'error') errors.push(m.text()); });
  // Feed local assets straight to Chromium. No file scheme or network access required.
  await page.route('**/*', route => {
    const url = new URL(route.request().url());
    if (url.origin !== 'http://127.0.0.1' || !/^\/(fonts\/)?[a-z0-9.-]+$/i.test(url.pathname)) {
      errors.push('Unexpected external request');
      return route.abort();
    }
    return route.fulfill({path:fileURLToPath(new URL(url.pathname.slice(1), assets))});
  });
  await page.goto(app);
  await page.evaluate(() => document.fonts.ready);
  assert.deepEqual(errors, []);
  assert.equal(await page.locator('.card').count(), 48);
  return { page, errors };
}

test('48 offline examples load, open, play, reconfigure and reset', {timeout:120000}, async t => {
  const { page, errors } = await openLab(t, 1280);
  const ids = await page.locator('.caption').evaluateAll(rows => rows.map(r => r.dataset.detail));
  assert.equal(new Set(ids).size, 48);
  await page.selectOption('#speed', '2');
  for(const id of ids) {
    const card = page.locator('#card-' + id);
    const title = await card.locator('h2').textContent();
    await card.locator('.tune').click();
    assert.equal(await page.locator('#detailTitle').textContent(), title);
    const range = page.locator('.controls input[type=range]').first();
    const prev = await range.inputValue();
    const change = await range.evaluate(el => el.value === el.max ? el.min : el.max);
    await range.fill(change);
    assert.equal(await range.inputValue(), change);
    await page.locator('#play').click();
    if(id === 'view') await page.waitForTimeout(700);
    await page.locator('#reset').click();
    assert.equal(await range.inputValue(), prev);
    await page.locator('.close').click();
    assert.deepEqual(errors, [], id + ' generated an error ' + errors.join(' / '));
  }
});

test('Thai search, saved items, touch and rollback on a 320px screen', async t => {
  const { page, errors } = await openLab(t, 320);
  const checkWidth = async () => {
    const overflow = await page.evaluate(() =>
      [...document.querySelectorAll('html, .card, dialog[open], .controls')]
        .filter(el => el.scrollWidth > el.clientWidth + 1).map(el=>el.id || el.className));
    assert.deepEqual(overflow, []);
  };
  await checkWidth();
  await page.tap('#card-toggle .sunset');
  assert.equal(await page.getAttribute('#card-toggle .sunset','aria-checked'), 'true');
  await page.tap('#card-toggle .book');
  assert.equal(await page.getAttribute('#card-toggle .book','aria-pressed'), 'true');
  await page.tap('#lookup');
  await page.fill('#search','ย้อนคืน');
  await page.tap('#navresult');
  await page.tap('#card-optimistic .tune');
  await page.selectOption('select[data-key="1"]', '1');
  await page.locator('.preview .pill:has-text("129")').waitFor();
  await page.locator('.preview .pill:has-text("128")').waitFor();
  assert.match(await page.textContent('.preview .status'), /ไม่สำเร็จ/);
  await checkWidth();
  await page.keyboard.press('Escape');
  await page.locator('dialog').waitFor({state:'hidden'});
  assert.deepEqual(errors, []);
});
