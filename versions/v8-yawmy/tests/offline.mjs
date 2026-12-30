// السيرفر بيتقفل بجد، والموقع لازم يفتح
import assert from 'node:assert/strict';
import { serve, browser, suite, start, wait, V8 } from './lib.mjs';
const { test, run } = suite('offline'); let srv, br, p;
test('بيفتح وبيحفظ من غير نت', async () => {
  const u = srv.url + V8 + '/'; await start(p, u); await p.ev(`await navigator.serviceWorker.ready;return 1`);
  for (let i = 0; i < 40 && !await p.ev(`return !!(await caches.match('./'))&&!!(await caches.match('icon-512.png'))`); i++) await wait(250);
  await srv.stop(); srv = null; p.errors.length = 0;
  await p.go(u + 'index.html?offline=1#tasks', 1000);
  assert.deepEqual(await p.ev(`items(key(noon())).push({id:'of',title:'من غير نت',scope:'me'});save();return [V,$('main').innerText.length>200]`), ['tasks', true]);
  await p.go(u + '#today'); assert.equal(await p.ev(`return JSON.stringify(S.items).includes('من غير نت')`), true); assert.deepEqual(p.errors, []);
});
run(async () => { srv = await serve(); br = await browser(); p = await br.page(); }, async () => { await br?.close(); await srv?.stop(); });
