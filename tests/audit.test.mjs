import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { fileURLToPath } from 'node:url';
import { mkdtemp, readFile, readdir, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { once } from 'node:events';

const script = fileURLToPath(new URL('../scripts/audit.mjs', import.meta.url));
function call(...args) {
  return new Promise((resolve, reject) => {
    const p = spawn(process.execPath, [script, ...args], {
      stdio: ['ignore', 'pipe', 'pipe'], timeout: 60000
    });
    let output = '';
    for (const stream of [p.stdout,p.stderr]) stream.on('data', b => output += b);
    p.on('error', reject);
    p.on('close', code => resolve({ code, output }));
  });
}

test('rejects unsupported inputs before opening a browser', async () => {
  for (const args of [
    ['file:///sample.html'], ['https://example.invalid'],
    ['http://user:SECRET@localhost'], ['http://localhost', '--widths', '-4'],
    ['http://localhost', '--wait', '20000']
  ]) {
    const result = await call(...args, '--out', '.');
    assert.equal(result.code, 2, result.output);
    assert.match(result.output, /Usage/);
    assert.doesNotMatch(result.output, /SECRET/);
  }
});

test('local fixture sweep, warnings, no redirects, no writes, incomplete routes', async t => {
  const good = await readFile(new URL('./fixtures/audit-good.html', import.meta.url));
  const bad = await readFile(new URL('./fixtures/audit-bad.html', import.meta.url));
  const visits = [];
  const server = createServer((request, res) => {
    const path = request.url.split('?')[0];
    visits.push([path, request.method]);
    switch (path) {
      case '/favicon.ico': res.writeHead(204); return res.end();
      case '/good': case '/bad':
        res.writeHead(200, {'content-type':'text/html; charset=utf-8'});
        return res.end(path === '/good' ? good : bad);
      case '/bounce': res.writeHead(302, { location: '/unexpected' }); return res.end();
      default: res.writeHead(404); return res.end('missing');
    }
  });
  server.listen(0, '127.0.0.1');
  await once(server,'listening');
  t.after(() => {
    server.close();
    server.closeAllConnections?.();
  });
  const base = 'http://127.0.0.1:' + server.address().port;
  const dir = await mkdtemp(fileURLToPath(new URL('./audit-run-', import.meta.url)));
  t.after(() => rm(dir, {recursive:true, force:true}));
  const check = async (route, widths, code) => {
    const out = join(dir, route);
    const result = await call(base + '/' + route + '?sample=INTERNAL-QUERY', '--out', out, '--widths', widths, '--wait', '120');
    assert.equal(result.code, code, result.output);
    const entries = await readdir(out);
    assert.equal(entries.length, 1);
    const folder = join(out, entries[0]);
    const raw = await readFile(join(folder,'report.json'), 'utf8');
    assert.doesNotMatch(result.output + raw, /INTERNAL-|EXAMPLE-ENTRY/);
    const rows = JSON.parse(raw);
    for (const row of rows) {
      if (row.incomplete) continue;
      const png = await readFile(join(folder, row.width + '.png'));
      assert.equal(png.readUInt32BE(16), row.width + row.excess);
    }
    return rows;
  };
  const clean = await check('good', '320,390,768,1280,1440,1920', 0);
  assert.deepEqual(clean.map(r => r.width), [320,390,768,1280,1440,1920]);
  for (const row of clean) {
    assert.equal(row.excess,0);
    assert.ok(row.testedText >= 2);
    assert.deepEqual(row.findings, {});
  }
  const [small,large] = await check('bad','320,768',1);
  assert.equal(small.excess,260);
  assert.equal(large.excess,0);
  for (const code of ['contrast','name','alt','smallTarget','focusableHidden','clippedText','coveredCenter','consoleErrors','exceptions','blocked']) {
    assert.ok(small.findings[code]?.count, 'Missing warning ' + code);
  }
  assert.equal(small.findings.blocked.count,2);
  assert.equal((await check('missing','390',2))[0].incomplete, true);
  assert.equal((await check('bounce','390',2))[0].incomplete, true);
  assert(!visits.some(([path,method]) => method !== 'GET' || path === '/unexpected'));
});
