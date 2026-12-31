// الموقع نفسه على جهازين، بكود المزامنة بتاعه، والداتابيز في النص. كل جهاز عنوان لوحده فتخزينه لوحده
import assert from 'node:assert/strict'; import { database, person, call, sha, suite } from './lib.mjs';
import { serve, browser, wait, V8 } from '../../tests/lib.mjs';
const { t, end } = suite('الموقع'), pg = await database(), kinds = (await pg.query('select * from app.chunk_kinds')).rows;
// بديل البوابة اللي هتقف قدام الداتابيز. mode: '' عادي، lost نفّذ والرد ضاع مرة، down مفيش نت. lose: كل كام رفعة ردها يضيع
function device(U) {
  const D = { mode: '', n: {}, lose: 0 };
  D.api = async (q, r) => {
    let b = ''; for await (const x of q) b += x; const f = q.url.slice(5); D.n[f] = (D.n[f] || 0) + 1;
    if (f === 'me' || f === 'site') { r.writeHead(404); return r.end(); } // سؤال شاشة الحساب "فيه بوابة؟"، مش من المزامنة
    if (D.mode === 'down') return q.socket.destroy();
    const a = JSON.parse(b).map(x => x && typeof x === 'object' ? JSON.stringify(x) : x); let o; try { o = await call(pg, U.u, f, ...a); } catch (e) { console.log('   غلطة في الداتابيز: ' + e.message); r.writeHead(500); return r.end(); }
    if (f === 'push' && (D.mode === 'lost' || D.lose && D.n.push % D.lose === 0)) { D.mode = ''; r.writeHead(502); return r.end(); } // قطع الخط نفسه المتصفح بيعيده لوحده
    r.writeHead(200, { 'content-type': 'application/json' }); r.end(JSON.stringify(o));
  };
  return D;
}
const br = await browser(), open = [], GO = 'while(cloud.st==="run")await new Promise(r=>setTimeout(r,30));cloud.call=cloudNet;const r=await cloudGo();clearTimeout(cloud.tm);cloud.again=false;return r';
async function dev(U, before) {
  const D = device(U), s = await serve(D.api), p = await br.page(); open.push(s); D.p = p; D.url = s.url + V8 + '/';
  await p.go(D.url, 300); if (before) await p.ev(before); await p.ev(`localStorage.setItem('yawmy.v8.who','${U.u}')`); await p.go(D.url, 300);
  D.go = async () => { let r; for (let i = 0; i < 4; i++) { r = await p.ev(GO); if (!['wait', 'busy', 'run'].includes(r) || D.mode === 'down') break; } return r; };
  D.S = async () => JSON.parse(await p.ev('return snap()')); D.do = x => p.ev(x + ';save();clearTimeout(cloud.tm)'); return D;
}
const LOCAL = `S=mig(seed());S.demo=0;S.prefs.done=1;save();`, day = '2026-12-30', clean = async () => assert.deepEqual((await pg.query('select * from app.check_all()')).rows, []);
const same = async (a, b) => { for (let i = 0; i < 2; i++) for (const x of [a, b]) assert.equal(await x.go(), 'ok'); const [x, y] = [await a.S(), await b.S()]; assert.deepEqual(x, y); return x; };
let failed = 0;
try {
  const U = await person(pg), a = await dev(U, LOCAL + `const w=whoTake('${U.u}');if(w)throw Error(w)`), b = await dev(U);
  await t('قايمة الأنواع في الموقع هي نفسها اللي في الداتابيز', async () => {
    const k = await a.p.ev('return[...SYK.month.map(k=>[k,"month"]),...SYK.id.map(k=>[k,"id"]),...SYK.one.map(k=>[k,"none"]),["order","list"],["settings","none"]]'), s = l => l.map(String).sort(); assert.deepEqual(s(k), s(kinds.map(x => [x.kind, x.part])));
  });
  await t('بيانات الجهاز بتترفع لأكونت جديد وتنزل على التاني زي ما هي، وتتفتح من غير أخطاء', async () => {
    const S0 = await a.S(); assert.ok(S0.items[day].length && S0.bills.length); assert.equal(await a.go(), 'ok'); assert.deepEqual(await a.S(), S0); assert.equal(await b.go(), 'ok'); assert.deepEqual(await b.S(), S0);
    await b.p.go(b.url, 300); assert.deepEqual(await b.S(), S0); for (const v of ['today', 'tasks', 'home', 'health', 'notes', 'week', 'library']) await b.p.ev(`location.hash='${v}';await new Promise(r=>setTimeout(r,60))`); assert.deepEqual([...a.p.errors, ...b.p.errors], []); await clean();
  });
  await t('مفيش تغيير: طلبين صغيرين ومفيش رفع. وتعديل واحد بيرفع قطعته بس', async () => {
    await same(a, b); a.n = {}; await a.go(); assert.deepEqual(a.n, { hello: 1, pull: 1 }); await a.do(`S.water['${day}']=(S.water['${day}']||0)+1`); await a.go(); assert.equal(a.n.push, 1);
    assert.deepEqual((await pg.query('select kind, part from app.chunks where user_id = $1 and ver = (select ver from app.profiles where user_id = $1)', [U.u])).rows, [{ kind: 'water', part: '2026-12' }]);
  });
  await t('كوباية على كل جهاز، ومهمة متكررة، ونفس الملاحظة، من غير نت: كله بيوصل صح', async () => {
    await a.do(`S.water['${day}']=3;S.items['${day}'].push({id:'rep',title:'رياضة',rep:'day',st:'todo',done:false});S.notes['${day}']='أصل'`); await same(a, b);
    for (const [x, w] of [[a, 'لابتوب'], [b, 'موبايل']]) await x.do(`S.water['${day}']++;const o=loc('rep');mark(o.x,o.k);S.notes['${day}']+='\\n${w}'`);
    const s = await same(a, b), l = Object.values(s.items).flat(); assert.equal(s.water[day], 5); assert.equal(l.filter(x => x.title === 'رياضة').length, 2); assert.deepEqual(s.notes[day].split('\n').sort(), ['أصل', 'لابتوب', 'موبايل'].sort());
  });
  await t('الرد ضاع، وبعدها كوباية كمان، والصفحة اتقفلت: مفيش حاجة اتحسبت مرتين', async () => {
    const w = (await same(a, b)).water[day]; await a.do(`S.water['${day}']++`); a.mode = 'lost'; assert.equal(await a.p.ev(GO), 'wait'); assert.ok(await a.p.ev('return !!syLoad().pend'));
    await b.do(`S.water['${day}']++`); await b.go(); await a.p.go(a.url, 300); await a.do(`S.water['${day}']++`); assert.equal((await same(a, b)).water[day], w + 3);
  });
  await t('المتصفح اتقفل بين حفظ البيانات وتسجيل المزامنة: بيكمّل من غير تكرار', async () => {
    const w = (await same(a, b)).water[day]; await b.do(`S.water['${day}']+=2`); await b.go();
    await a.p.ev(`const set=store.set;store.set=(n,v)=>{if(n==='main'){store.set=()=>{throw Error('dead')};throw Error('dead')}return set(n,v)};${GO.replace('return r', 'store.set=set;return r')}`);
    assert.ok(await a.p.ev('return store.get("sync").includes(\'"next":"\')'), 'الحفظ الناقص متسجل'); await a.p.go(a.url, 300); assert.equal((await a.S()).water[day], w + 2); assert.equal((await same(a, b)).water[day], w + 2);
  });
  await t('مساحة المتصفح خلصت: بيقف من غير ما يلمس حاجة، ويكمّل بعدها', async () => {
    await same(a, b); await b.do(`S.shop.push({id:'sp1',t:'لبن'})`); await b.go(); const s = await a.S();
    assert.equal(await a.p.ev(`const set=store.set;store.set=(n,v)=>{if(n==='sync')throw Error('q');return set(n,v)};${GO.replace('return r', 'store.set=set;return r')}`), 'space'); assert.deepEqual(await a.S(), s); assert.ok((await same(a, b)).shop.some(x => x.id === 'sp1'));
  });
  await t('السيرفر رجع لنسخة قديمة: اللي على الأجهزة يفضل ويترفع تاني، والعدّاد مايتضاعفش', async () => {
    const old = await same(a, b); await a.do(`S.shop.push({id:'new1',t:'جديد'});S.water['${day}']+=1`); const s = await same(a, b);
    const o = JSON.stringify(old.shop); await pg.exec('set session_replication_role = replica');
    try { await pg.query(`update app.chunks set data = $2::text::json, hash = $3, bytes = $4 where user_id = $1 and kind = 'shop'`, [U.u, o, sha(o), Buffer.byteLength(o)]); } finally { await pg.exec('set session_replication_role = origin'); }
    await pg.query('update app.profiles set epoch = gen_random_uuid(), data_bytes = (select sum(bytes) from app.chunks where user_id = $1) where user_id = $1', [U.u]);
    const r = await same(a, b); assert.ok(r.shop.some(x => x.id === 'new1')); assert.equal(r.water[day], s.water[day]); assert.deepEqual(r, s); await clean();
  });
  await t('جهاز ضاع منه سجل المزامنة: مايمسحش ومايضاعفش', async () => { const s = await same(a, b); await a.p.ev(`store.drop('sync')`); assert.deepEqual(await same(a, b), s); });
  await t('بيانات الجهاز تلفت أو رجعت لنسخة أقدم: السيرفر مايتمسحش منه حاجة', async () => {
    await a.do(`S.shop.push({id:'keep1',t:'سكر'})`); const s = await same(a, b), K = `yawmy.v8@${U.u}`;
    for (const [n, x] of [['النسختين تلفوا', `localStorage.setItem('${K}','{bad');localStorage.setItem('${K}.gd','1\\n{bad')`], ['البيانات اختفت', `localStorage.removeItem('${K}');localStorage.removeItem('${K}.gd')`], ['رجع لنسخة أقدم', `const o=JSON.parse(localStorage.getItem('${K}'));o.shop=[];o.items={};localStorage.setItem('${K}.gd','1\\n'+JSON.stringify(o));localStorage.setItem('${K}','{bad')`]]) {
      await a.p.ev(x); await a.p.go(a.url, 300); const r = await same(a, b); assert.deepEqual([r.shop.map(x => x.id).sort(), Object.values(r.items).flat().length, r.water], [s.shop.map(x => x.id).sort(), Object.values(s.items).flat().length, s.water], n);
      assert.equal(await a.p.ev('document.querySelector("dialog[open]")?.close();return 1'), 1);
    }
  });
  await t('مقطوع: بيفضل شغال ومحفوظ. وتابين مع بعض مايبوظوش العدّاد', async () => {
    const w = (await same(a, b)).water[day], c = await br.page(); await c.go(a.url, 300); a.mode = 'down'; await a.do(`S.water['${day}']++`); assert.equal(await a.go(), 'wait'); a.mode = '';
    await c.ev(`S.water['${day}']++;save()`); await Promise.all([c.ev(GO), a.p.ev(GO)]); await wait(200); await c.close(); assert.equal((await same(a, b)).water[day], w + 2);
  });
  await t('حروف مكسورة في الكلام مابتوقفش المزامنة، وقطعة مرفوضة مابتوقفش الباقي', async () => {
    await a.do(`S.pages.push({id:'emo',t:'ق\\ud83d',h:'<p>\\u0000أ</p>',k:'k0'});S.foods.push({id:'big',n:'x'.repeat(300000),g:[]});S.shop.push({id:'ok1',t:'عيش'})`); assert.equal(await a.go(), 'part'); await b.go(); const s = await b.S(); assert.ok(s.shop.some(x => x.id === 'ok1') && s.pages.some(x => x.id === 'emo'));
    await a.do(`S.foods=S.foods.filter(x=>x.id!=='big');S.pages=S.pages.filter(x=>x.id!=='emo')`); await same(a, b); await clean();
  });
  await t('الأمثلة مابتترفعش، والجهاز المتشال بيقف من غير ما بياناته تضيع', async () => {
    const V = await person(pg), c = await dev(V), ver = async () => (await pg.query('select ver from app.profiles where user_id = $1', [V.u])).rows[0].ver; await c.go(); await c.do('S=mig(seed())'); const v0 = await ver(); assert.equal(await c.go(), 'demo'); assert.equal(await ver(), v0);
    await c.do(`freshS();S.notes['${day}']='يفضل'`); assert.equal(await c.go(), 'ok'); await call(pg, V.u, 'revoke_device', await c.p.ev('return syLoad().dev')); assert.equal(await c.go(), 'revoked'); assert.equal((await c.S()).notes[day], 'يفضل'); await c.p.close();
  });
  await t('لوحدها: التعديل بيترفع بعد ثواني من غير ما حد يدوس، والنت لما يرجع بيكمّل. ومن غير أكونت مابتشتغلش', async () => {
    const w = (await same(a, b)).water[day], on = 'cloud.call=null;return cloudOn()'; assert.equal(await a.p.ev(on), true); await wait(800); await a.p.ev(`S.water['${day}']++;save()`); await wait(4500); await b.go(); assert.equal((await b.S()).water[day], w + 1);
    a.mode = 'down'; await a.p.ev(`S.water['${day}']++;save()`); await wait(3500); assert.equal(await a.p.ev('return cloud.st'), 'wait'); a.mode = ''; await a.p.ev(`dispatchEvent(new Event('online'))`); await wait(1000); await b.go(); assert.equal((await b.S()).water[day], w + 2); await a.p.go(a.url, 300);
    const n = await br.page(); await n.go(a.url.replace('127.0.0.1', 'localhost'), 300).catch(() => { }); assert.deepEqual(await n.ev('return[ACC,cloudOn()]'), ['', false]); await n.close();
  });
  await t('30 جولة تعديل عشوائي على الجهازين، وردود بتضيع، وصفحات بتتقفل: مفيش إضافة ضاعت ولا اتكررت، والعدّادات مظبوطة', async () => {
    let seed = 7; const rnd = n => (seed = seed * 48271 % 2147483647) % n, S = await same(a, b), L = ['shop', 'jobs', 'foods', 'later'], added = [], gone = new Set; let w = S.water[day], st = 0; const f0 = S.focus[day] || 0; a.n = {}; b.n = {}; a.lose = 4; b.lose = 3;
    for (let i = 0; i < 30; i++) for (const x of [a, b]) {
      const J = []; for (let j = rnd(4); j >= 0; j--) {
        const n = `z${i}${x === a ? 'a' : 'b'}${j}`, k = L[rnd(L.length)], z = rnd(99);
        [() => { J.push(`S.water['${day}']=(S.water['${day}']||0)+1`); w++; }, () => { J.push(`S.focus['${day}']=(S.focus['${day}']||0)+5`); st += 5; }, () => { J.push(`S['${k}'].push({id:'${n}',n:'${n}',t:'${n}',title:'${n}',g:[]})`); added.push([k, n]); }, () => { J.push(`(S.items['${day}']??=[]).push({id:'${n}',title:'${n}',done:false,st:'todo'})`); added.push(['items', n]); },
          () => { J.push(`S.pages.push({id:'${n}',t:'${n}',h:'<p>${n}</p>',x:'${n}',k:'k0'})`); added.push(['pages', n]); }, () => J.push(`{const l=S.items['${day}'];if(l.length)l[${z}%l.length].note='${n}'}`), () => J.push(`{const l=S.pages.filter(x=>x.id[0]==='z');if(l.length>1){const q=l[${z}%l.length];S.pages=S.pages.filter(x=>x!==q);R.push(q.id)}}`)][rnd(7)]();
      }
      for (const g of await x.p.ev(`const R=[];${J.join(';')};save();return R`)) gone.add(g); if (rnd(3)) await x.go(); if (!rnd(9)) await x.p.go(x.url, 150);
    }
    a.lose = b.lose = 0; const s = await same(a, b), all = k => k === 'items' ? Object.values(s.items).flat() : s[k]; assert.equal(s.water[day], w); assert.equal(s.focus[day], f0 + st);
    for (const [k, n] of added) assert.equal(all(k).filter(x => x.id === n).length, gone.has(n) ? 0 : 1, `${k} ${n}`); console.log(`   إضافات ${added.length}، مسح ${gone.size}، مية ${w}، رفعات ${a.n.push + b.n.push}`); assert.deepEqual([...a.p.errors, ...b.p.errors], []); await clean();
  });
} catch (e) { console.log(e); failed = 1; } finally { await br.close(); for (const s of open) await s.stop(); await pg.close(); }
end(); if (failed) process.exitCode = 1;
