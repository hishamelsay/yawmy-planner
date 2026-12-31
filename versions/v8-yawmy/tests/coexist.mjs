// v7 و v8 على نفس العنوان: v8 بياخد نسخة، ومحدش فيهم يلمس حاجة التاني
import assert from 'node:assert/strict';
import { serve, browser, suite, V7, V8, wait } from './lib.mjs';
const { test, run } = suite('coexist'); let srv, br;
const store7 = `const o={};for(const k of Object.keys(localStorage).filter(k=>/^yawmy\\.v7/.test(k)).sort())o[k]=localStorage.getItem(k);return JSON.stringify(o)`;
const media = n => `const l=await indexedDB.databases();if(!l.some(d=>d.name==='${n}'))return null;const d=await new Promise(r=>{const q=indexedDB.open('${n}');q.onsuccess=()=>r(q.result)});if(!d.objectStoreNames.contains('m')){d.close();return 'فاضية'}const s=d.transaction('m').objectStore('m'),a=await new Promise(r=>{const q=s.getAll();q.onsuccess=()=>r(q.result)});d.close();return Promise.all(a.map(x=>x.b.text()))`;

test('v8 لوحده مابيعملش قاعدة صور لـ v7', async () => {
  const p = await br.page(); await p.go(srv.url + V8 + '/'); await p.ev(`await ksDb();return 1`);
  assert.equal(await p.ev(media('yawmy.media')), null);
  await p.ev(`const d=await ksDb();d.close();ksDb.p=null;await new Promise(r=>{const q=indexedDB.deleteDatabase('ywm8.media');q.onsuccess=q.onblocked=r});localStorage.clear();return 1`);
  await p.close();
});
test('بيانات v7 وصورها وسلتها بتتنقل، و v7 تفضل زي ما هي', async () => {
  const a = await br.page(); await a.go(srv.url + V7 + '/');
  await a.ev(`S=mig(seed());S.prefs.done=1;S.name='سارة';items(key(noon())).push({id:'mine1',title:'حاجة من v7',scope:'me'});S.prefs.ph=await ksPut(new Blob(['صورة'],{type:'image/png'}),'pic1');save();const s=snap();S.shop=S.shop.slice(1);put(s,'اتمسحت');return 1`);
  const before = await a.ev(store7); await a.go('about:blank');
  const b = await br.page(); await b.go(srv.url + V8 + '/', 1500);
  assert.deepEqual(await b.ev(`return [JSON.stringify(S.items).includes('حاجة من v7'),S.name,await(await ksGet('pic1')).text(),trL().length,localStorage.getItem('yawmy.v8.mc')]`), [true, 'سارة', 'صورة', 1, null]);
  await b.ev(`items(key(noon())).push({id:'n8',title:'حاجة من v8',scope:'me'});save();await ksPut(new Blob(['٨']),'pic8');return 1`);
  assert.equal(await b.ev(store7), before);
  assert.deepEqual(await b.ev(media('yawmy.media')), ['صورة']);
  await a.go(srv.url + V7 + '/'); assert.equal(await a.ev(`return JSON.stringify(S).includes('حاجة من v8')`), false);
  await b.go(srv.url + V8 + '/'); assert.equal(await b.ev(`return JSON.stringify(S).includes('حاجة من v8')`), true, 'v8 لازم يفتح بياناته هو');
  assert.deepEqual([...a.errors, ...b.errors], []); await a.close(); await b.close();
});
test('كاش v8 بيفضل بعد ما v7 يشتغل، والعكس', async () => {
  const p = await br.page(); await p.go(srv.url + V8 + '/'); await p.ev(`await navigator.serviceWorker.ready;return 1`);
  await p.go(srv.url + V7 + '/'); await p.ev(`await navigator.serviceWorker.ready;return 1`); await wait(2500);
  const k = await p.ev(`return (await caches.keys()).sort()`); assert.deepEqual(k, ['yawmy-7', 'ywm8-2']); await p.close();
});
test('لو v7 مقفول برقم، v8 بيفتح مقفول', async () => {
  const p = await br.page(); await p.go(srv.url + V7 + '/'); await p.ev(`localStorage.setItem('yawmy.v7.lk',JSON.stringify({h:'x',s:'eA==',r:'y'}));for(const k of Object.keys(localStorage))if(k.startsWith('yawmy.v8'))localStorage.removeItem(k);sessionStorage.clear();return 1`);
  await p.go(srv.url + V8 + '/'); assert.equal(await p.ev(`return document.querySelector('#qfD').open`), true); await p.close();
});
test('لو بيانات v7 تالفة، v8 بياخد آخر نسخة سليمة منها', async () => {
  const p = await br.page(); await p.go(srv.url + V7 + '/');
  await p.ev(`localStorage.clear();const s=mig(seed());s.items[key(noon())].push({id:'m',title:'من السليمة',scope:'me'});localStorage.setItem('yawmy.v7.gd',Date.now()+'\\n'+JSON.stringify(s));localStorage.setItem('yawmy.v7','{"items":{');return 1`);
  await p.go(srv.url + V8 + '/'); assert.equal(await p.ev(`return JSON.stringify(S.items).includes('من السليمة')`), true); assert.equal(await p.ev(`return localStorage.getItem('yawmy.v7')`), '{"items":{'); await p.close();
});
run(async () => { srv = await serve(); br = await browser(); }, async () => { await br?.close(); await srv?.stop(); });
