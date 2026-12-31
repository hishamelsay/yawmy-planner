// شاشات الحساب في المتصفح، وراها البوابة الحقيقية وSupabase تجريبي والداتابيز. كل جهاز عنوان لوحده
import assert from 'node:assert/strict'; import fs from 'node:fs'; import path from 'node:path';
import { database, suite } from './lib.mjs'; import { fakeSupabase } from './fake-supabase.mjs'; import { handle } from '../gateway.js';
import { serve, browser, start, wait, V8 } from '../../tests/lib.mjs';
const { t, end } = suite('الحساب'), pg = await database(), sb = fakeSupabase(pg), ENV = { SUPABASE_URL: 'https://p.supabase.test', SUPABASE_KEY: 'public-key', SUPABASE_SECRET: sb.secret };
const gate = async (q, r) => {
  const parts = []; for await (const x of q) parts.push(x); const b = Buffer.concat(parts);
  const res = await handle(new Request(`http://${q.headers.host}${q.url}`, { method: q.method, headers: q.headers, body: b.length ? b : undefined }), ENV, sb.fetch);
  r.writeHead(res.status, [...res.headers]); r.end(Buffer.from(await res.arrayBuffer()));
};
const br = await browser(), open = [], PASS = 'الشاي بالنعناع كل صبح', day = '2026-12-30';
async function dev(api = gate, size) {
  const s = await serve(api), p = await br.page(); open.push(s); p.url = s.url + V8 + '/';
  if (size) await p.cdp('Emulation.setDeviceMetricsOverride', { width: size[0], height: size[1], deviceScaleFactor: 1, mobile: size[0] < 700 });
  await p.go(p.url, 300); return p;
}
const me = async p => { await p.ev(`location.hash='me'`); await wait(500); };
const until = async (p, js, what) => { for (let i = 0; i < 80; i++) { try { if (await p.ev(js)) return; } catch { } await wait(150); } throw Error('استنينا ومحصلش: ' + what + ' | ' + await p.ev(`return [$('#shT').textContent,$('#shE').textContent,typeof cloud!=='undefined'&&cloud.st].join(' / ')`)); };
const title = (p, h) => until(p, `return $('#sh').open&&$('#shT').textContent===${JSON.stringify(h)}`, h);
const fill = (p, v) => p.ev(`const F=$('#shF').elements;for(const [k,x] of Object.entries(${JSON.stringify(v)})){const e=F[k];if(e.type==='checkbox'){e.checked=x;e.onchange?.()}else e.value=x}return 1`);
const ok = p => p.ev(`$('#shOk').click();return 1`), tap = (p, a) => p.ev(`$('#pf-acc [data-ac="${a}"]').click();return 1`), errText = p => p.ev(`return $('#shE').textContent`);
const acc = async p => { await me(p); await until(p, `return !!$('#pf-acc')`, 'قسم الحساب'); await p.ev(`document.querySelector('#pfG [data-g=acc]').getAttribute('aria-expanded')==='true'||document.querySelector('#pfG [data-g=acc]').click();return 1`); };
const shot = async (p, n) => { fs.mkdirSync(path.join(import.meta.dirname, '..', '..', 'tests', '.tmp'), { recursive: true }); await p.ev(`await document.fonts.ready;await new Promise(r=>setTimeout(r,500))`); const { data } = await p.cdp('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(import.meta.dirname, '..', '..', 'tests', '.tmp', n + '.png'), Buffer.from(data, 'base64')); };
try {
  const a = await dev(gate, [390, 844]), mail = () => sb.mail.at(-1).code;
  await t('من غير بوابة مفيش أي أثر للحساب في الصفحة', async () => {
    const p = await dev(null); await me(p); await wait(800); assert.equal(await p.ev(`return !!$('#pf-acc')||$('#pfG').textContent.includes('حسابي')`), false); assert.deepEqual(p.errors, []); await p.close();
  });
  await t('اعمل حساب: رسايل واضحة للغلط، وبعدها كود، وبعدها نسأل عن اللي على الجهاز', async () => {
    await a.ev(`freshS();S.prefs.done=1;S.notes['${day}']='كلام من قبل الحساب';S.water['${day}']=4;save();return 1`); await wait(700); await a.ev(`$('#wz').open&&$('#wz').close();return 1`);
    await acc(a); await shot(a, 'account-out'); await tap(a, 'up'); await title(a, 'اعمل حساب');
    await fill(a, { name: 'سارة', email: 'sara@example.com', password: 'قصير' }); await ok(a); await until(a, `return $('#shE').textContent.includes('حرف على الأقل')`, 'رسالة القصير');
    await fill(a, { password: PASS }); await a.ev(`document.querySelector('#shB .eye').click();return 1`); assert.equal(await a.ev(`return $('#shF').elements.password.type`), 'text'); await shot(a, 'account-signup'); await ok(a); await title(a, 'اكتب الكود');
    await fill(a, { code: '111111' }); await ok(a); await until(a, `return $('#shE').textContent.includes('الكود غلط')`, 'رسالة الكود');
    await fill(a, { code: mail() }); await ok(a); await title(a, 'تنقل اللي على الجهاز لحسابك؟'); await shot(a, 'account-move'); await ok(a);
    await until(a, `return typeof cloud!=='undefined'&&!!ACC&&cloud.st==='ok'`, 'المزامنة'); assert.equal(await a.ev(`return S.notes['${day}']`), 'كلام من قبل الحساب');
    assert.equal(await a.ev(`return Object.keys(localStorage).some(k=>/password|token/i.test(k)||localStorage.getItem(k).includes(${JSON.stringify(PASS)}))||/yw_[ar]t/.test(document.cookie)`), false);
    assert.equal((await pg.query('select count(*)::int n from app.consents')).rows[0].n, 2); assert.deepEqual(a.errors, []);
  });
  await t('الإعدادات بعد الدخول: الاسم والإيميل وحالة المزامنة', async () => {
    await acc(a); await until(a, `return $('#pf-acc').textContent.includes('sara@example.com')&&$('#pfAs').textContent==='كله متزامن'`, 'بيانات الحساب'); await shot(a, 'account-in');
  });
  const b = await dev();
  await t('جهاز تاني: باسورد غلط بيقول كده، والصح بيجيب كل حاجة، وأي تعديل بيوصل للأول', async () => {
    await acc(b); await tap(b, 'in'); await title(b, 'دخول'); await fill(b, { email: 'sara@example.com', password: 'غلط غلط غلط غلط' }); await ok(b); await until(b, `return $('#shE').textContent.includes('مش مظبوط')`, 'رسالة الدخول');
    await fill(b, { password: PASS }); await ok(b); await until(b, `return !!ACC&&cloud.st==='ok'&&S.notes['${day}']==='كلام من قبل الحساب'`, 'البيانات نزلت'); assert.equal(await b.ev(`return S.water['${day}']`), 4);
    await b.ev(`S.water['${day}']=6;save();return 1`); await until(b, `return cloud.st==='ok'&&syLoad().C['water/2026-12'].includes(':6')`, 'رفع'); await a.ev(`await cloudGo();return 1`); await until(a, `return S.water['${day}']===6`, 'وصل للأول'); assert.deepEqual(b.errors, []);
  });
  await t('أجهزتي: تشيل جهاز، وهو يقف من غير ما بياناته تتمسح', async () => {
    await acc(a); await tap(a, 'dev'); await title(a, 'أجهزتي'); await a.ev(`const s=$('#shF').elements.d;s.value=s.options[1].value;return 1`); await ok(a); await until(a, `return !$('#sh').open`, 'اتقفل');
    await b.ev(`await cloudGo();return 1`); await until(b, `return cloud.st==='revoked'`, 'اتشال'); assert.equal(await b.ev(`return S.water['${day}']`), 6);
  });
  await t('امسح الحساب محتاج الباسورد، وتقدر ترجع', async () => {
    await acc(a); await tap(a, 'del'); await title(a, 'امسح الحساب'); await fill(a, { password: 'غلط' }); await ok(a); await until(a, `return $('#shE').textContent.length>0`, 'رفض');
    await fill(a, { password: PASS }); await ok(a); await until(a, `return cloud.st==='deleting'&&!$('#sh').open`, 'مستني المسح'); await acc(a); await until(a, `return !!$('#pf-acc [data-ac=keep]')`, 'زرار الرجوع'); await tap(a, 'keep'); await until(a, `return cloud.st==='ok'`, 'رجع');
  });
  await t('خروج: بيرجع لبيانات الجهاز، ودخول تاني يرجّع بيانات الحساب', async () => {
    await acc(a); await tap(a, 'out'); await title(a, 'خروج'); await ok(a); await until(a, `return typeof ACC!=='undefined'&&ACC===''`, 'خرج');
    assert.equal(await a.ev(`return S.water['${day}']`), 4); await acc(a); await tap(a, 'in'); await title(a, 'دخول'); await fill(a, { email: 'sara@example.com', password: PASS }); await ok(a);
    await until(a, `return !!ACC&&cloud.st==='ok'&&S.water['${day}']===6`, 'رجع الحساب');
  });
  await t('ابدأ على نضافة وهو داخل بحسابه: بيقول إنها هتتمسح من الحساب، وبتتمسح من الجهاز التاني', async () => {
    assert.match(await a.ev(`return $('footer p').textContent`), /مع حسابك/);
    const d = await dev(); await acc(d); await tap(d, 'in'); await title(d, 'دخول'); await fill(d, { email: 'sara@example.com', password: PASS }); await ok(d); await until(d, `return !!ACC&&cloud.st==='ok'&&S.water['${day}']===6`, 'دخل');
    await d.ev(`$('#fresh').click();return 1`); await title(d, 'تبدأ على نضافة؟'); assert.match(await d.ev(`return $('#shB').textContent+$('#sh').textContent`), /ومن حسابك/); await ok(d); await until(d, `return cloud.st==='ok'&&!S.water['${day}']`, 'اتمسح هنا');
    await until(d, `await cloudGo();return cloud.st==='ok'&&!syDiff(syLoad().C,sySplit(S)).length`, 'المسح اترفع'); // الحالة كانت «تمام» من قبل الرفع
    await a.ev(`await cloudGo();return 1`); await until(a, `return !S.water['${day}']&&!S.notes['${day}']`, 'اتمسح هناك');
    await a.ev(`S.water['${day}']=6;save();await cloudGo();return 1`); await d.close();
  });
  await t('الصور: من غير حد بتفضل على الجهاز ويتقال، ومع حد بتترفع وتنزل على الجهاز التاني', async () => {
    const pix = `const b=new Blob([new Uint8Array([82,73,70,70,1,2,3,4])],{type:'image/webp'});const id=await ksPut(b);S.prefs.ph=id;save();await cloudGo();await mdSync();return id`;
    const pid = await a.ev(pix); await until(a, `return cloud.media==='media_closed'`, 'المخزن مقفول'); await acc(a); await until(a, `return $('#pf-acc').textContent.includes('الصور لسه على الجهاز بس')`, 'الرسالة');
    await pg.query('update app.limits set media_bytes = 1000000');
    await a.ev(`await cloudGo();await mdSync();return 1`); await until(a, `return !cloud.media&&!!store.json('up')?.['${pid}']`, 'اترفعت'); assert.equal(sb.files.size, 1);
    const e = await dev(); await acc(e); await tap(e, 'in'); await title(e, 'دخول'); await fill(e, { email: 'sara@example.com', password: PASS }); await ok(e);
    await until(e, `return !!ACC&&S.prefs.ph==='${pid}'&&(await ksGet('${pid}'))?.size===8`, 'نزلت على التاني'); assert.equal(sb.files.size, 1); assert.deepEqual(e.errors, []); await e.close();
  });
  await t('نسيت الباسورد من أوله لآخره', async () => {
    const c = await dev(); await acc(c); await tap(c, 'in'); await title(c, 'دخول'); await fill(c, { email: 'sara@example.com' }); await c.ev(`$('#shD').click();return 1`); await title(c, 'نسيت الباسورد'); await ok(c); await title(c, 'باسورد جديد');
    await fill(c, { code: mail(), password: PASS + ' من جديد' }); await ok(c); await until(c, `return !!ACC&&cloud.st==='ok'&&S.water['${day}']===6`, 'دخل بالجديد'); await c.close();
  });
  await t('أسئلة أول مرة: لحساب جديد فاضي بس، وبعد ما المزامنة تخلص', async () => {
    assert.equal(await b.ev(`return $('#wz').open`), false);
    const c = await dev(); await c.ev(`S.prefs.done=1;save();return 1`); await acc(c); await tap(c, 'up'); await title(c, 'اعمل حساب'); await fill(c, { name: 'نور', email: 'nour@example.com', password: PASS }); await ok(c); await title(c, 'اكتب الكود'); await fill(c, { code: mail() }); await ok(c);
    await until(c, `return !!ACC&&cloud.st==='ok'&&$('#wz').open`, 'الأسئلة'); assert.equal(await c.ev(`return Object.values(S.items).flat().length+Object.keys(S.notes).length`), 0); await c.close();
  });
  assert.equal((await pg.query('select * from app.check_all()')).rows.length, 0);
} catch (e) { console.log(e); process.exitCode = 1; } finally { await br.close(); for (const s of open) await s.stop(); await pg.close(); }
const bad = process.exitCode; end(); process.exitCode ||= bad;
