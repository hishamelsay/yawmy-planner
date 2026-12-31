// غرفة التحكم والموقع في متصفح حقيقي، وراهم البوابة والداتابيز
import assert from 'node:assert/strict'; import fs from 'node:fs'; import path from 'node:path';
import { suite } from './lib.mjs'; import { start, OWNER } from '../dev.mjs'; import { browser, wait } from '../../tests/lib.mjs';
const { t, end } = suite('غرفة التحكم'), s = await start(0), br = await browser(), SHOTS = path.join(import.meta.dirname, '..', '..', 'tests', '.tmp');
const page = async (w, h) => { const p = await br.page({ fixed: false }); await p.cdp('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 700 }); return p; };
const until = async (p, js, what) => { for (let i = 0; i < 60; i++) { try { if (await p.ev(js)) return; } catch { } await wait(150); } throw Error('استنينا ومحصلش: ' + what); };
const shot = async (p, n) => { fs.mkdirSync(SHOTS, { recursive: true }); await p.ev(`await document.fonts.ready;await new Promise(r=>setTimeout(r,600))`); const { data } = await p.cdp('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false }); fs.writeFileSync(path.join(SHOTS, 'dash-' + n + '.png'), Buffer.from(data, 'base64')); };
const sql = async (q, a) => (await s.pg.query(q, a)).rows;
const login = (p, v) => p.ev(`const F=document.querySelector('#login');F.email.value=${JSON.stringify(v.email)};F.password.value=${JSON.stringify(v.password)};F.requestSubmit();return 1`);
const tab = async (p, k, h) => { await p.ev(`location.hash='${k}';return 1`); await until(p, `return document.querySelector('#view h1')?.textContent===${JSON.stringify(h)}`, h); };
const click = (p, q) => p.ev(`document.querySelector(${JSON.stringify(q)}).click();return 1`);
const dlg = async (p, v) => { await until(p, `return document.querySelector('#dlg').open`, 'النافذة'); await p.ev(`const F=document.querySelector('#dlgF');for(const [k,x] of Object.entries(${JSON.stringify(v)}))F.elements[k].value=x;F.requestSubmit();return 1`); };
const closed = p => until(p, `return !document.querySelector('#dlg').open`, 'النافذة اتقفلت: ' + 'x');
const noSide = async (p, n) => assert.ok(await p.ev('return document.documentElement.scrollWidth<=innerWidth+1'), 'تمرير بالعرض: ' + n);

try {
  const a = await page(1440, 900); await a.go(s.url + 'admin', 600);
  await t('من غير دخول: شاشة الدخول بس، وباسورد غلط بيقول كده', async () => {
    await until(a, `return !document.querySelector('#gate').hidden`, 'شاشة الدخول'); assert.equal(await a.ev(`return document.querySelector('#app').hidden`), true); await shot(a, 'gate');
    await login(a, { email: OWNER.email, password: 'غلط غلط غلط غلط' }); await until(a, `return document.querySelector('#login .err').textContent.includes('مش مظبوط')`, 'رسالة');
  });
  await t('صاحب الموقع يدخل، وكل الصفحات بتفتح من غير أخطاء ولا تمرير بالعرض', async () => {
    await login(a, OWNER); await until(a, `return !document.querySelector('#app').hidden&&!!document.querySelector('.leaf')`, 'النهاردة');
    for (const [k, h] of [['home', 'النهاردة'], ['users', 'المستخدمين'], ['locks', 'الأقسام'], ['look', 'الشكل والإعلانات'], ['inbox', 'الرسايل والتصويت'], ['admins', 'الأدمنز'], ['server', 'السيرفر والحدود'], ['log', 'سجل الأدمنز']]) { await tab(a, k, h); await shot(a, k); await noSide(a, k); }
    assert.deepEqual(a.errors, []);
  });
  await t('البحث، وإيقاف حساب من الجدول، ومسحه بالباسورد', async () => {
    await tab(a, 'users', 'المستخدمين'); await a.ev(`const F=document.querySelector('[data-f=search]');F.q.value='user3@';F.requestSubmit();return 1`); await until(a, `return document.querySelectorAll('#view tbody tr').length===1`, 'نتيجة واحدة');
    await click(a, '[data-a=block]'); await until(a, `return document.querySelector('#view tbody').textContent.includes('موقوف')`, 'موقوف');
    await click(a, '[data-a=del]'); await dlg(a, { password: OWNER.password }); await closed(a); await until(a, `return document.querySelector('#view tbody').textContent.includes('هيتمسح')`, 'مستني المسح');
    await click(a, '[data-a=undelete]'); await dlg(a, { password: OWNER.password }); await closed(a); await until(a, `return document.querySelector('#view tbody').textContent.includes('شغال')`, 'رجع');
  });
  await t('قفل قسم وإعلان: المعاينة تتغير قبل النشر، والناس تشوفه بعده بس', async () => {
    const guest = await page(390, 844); const open = async () => { await guest.go(s.url, 900); await guest.ev(`S.prefs.done=1;save();document.querySelector('dialog[open]')?.close();return 1`); };
    await open(); assert.equal(await guest.ev(`return document.querySelector('#siteBar').textContent.includes('امتحانات')`), false);
    await tab(a, 'look', 'الشكل والإعلانات'); await click(a, '[data-v=exam]'); await until(a, `return !document.querySelector('#bar').hidden&&document.querySelector('#frame').contentDocument.querySelector('#siteBar').textContent.includes('الامتحانات')`, 'المعاينة'); assert.equal(await a.ev(`return document.querySelector('#frame').contentDocument.querySelector('#wz').open`), false, 'المعاينة من غير أسئلة أول مرة'); await shot(a, 'preview');
    await a.ev(`const i=document.querySelector('[data-p="daily.text"]');i.value='<img src=x onerror=alert(1)> صباح الفل';i.dispatchEvent(new Event('input',{bubbles:true}));return 1`);
    await tab(a, 'locks', 'الأقسام'); await click(a, '[data-p="locks.water.mode"][value=locked]'); await click(a, '[data-p="locks.notes.mode"][value=locked]');
    await until(a, `return !!document.querySelector('[data-p="locks.notes.msg"]')`, 'خانة الرسالة'); await a.ev(`const m=document.querySelector('[data-p="locks.notes.msg"]');m.value='بنظبطه وراجعين';m.dispatchEvent(new Event('input',{bubbles:true}));return 1`);
    await open(); assert.equal(await guest.ev(`return !!document.querySelector('[data-slk]')`), false, 'قبل النشر');
    await click(a, '#publish'); await until(a, `return document.querySelector('#bar').hidden`, 'اتنشر'); await open();
    assert.equal(await guest.ev(`return document.querySelector('#siteBar').textContent.includes('الامتحانات')`), true);
    assert.ok(await guest.ev(`return document.querySelector('.leaf.top q').textContent.includes('<img src=x')&&!document.querySelector('.leaf.top q img')`), 'رسالة اليوم كلام مش كود');
    await guest.ev(`location.hash='health';await new Promise(r=>setTimeout(r,300));return 1`); assert.ok(await guest.ev(`const c=document.querySelector('.g [data-slk]');return!!c&&c.inert`), 'كارت المية مقفول'); await shot(guest, 'locked-card');
    await guest.ev(`location.hash='notes';await new Promise(r=>setTimeout(r,300));return 1`); assert.equal(await guest.ev(`return !document.querySelector('#siteLock').hidden&&document.querySelector('#siteLock p').textContent`), 'بنظبطه وراجعين'); await noSide(guest, 'الموقع'); await shot(guest, 'locked-page');
    assert.deepEqual(guest.errors, []); await guest.close();
  });
  await t('دوسة على كارت قسم توديه في المعاينة، و«قريب» بيوصل للموقع المفتوح من غير تحديث', async () => {
    const g = await page(390, 844); await g.go(s.url, 900); await g.ev(`S.prefs.done=1;save();document.querySelector('dialog[open]')?.close();location.hash='ramadan';return 1`);
    await tab(a, 'locks', 'الأقسام'); await click(a, '.door[data-k=rama] h3'); await until(a, `return document.querySelector('#frame').contentWindow.location.hash==='#ramadan'`, 'المعاينة راحت لرمضان');
    await click(a, '[data-p="locks.rama.mode"][value=soon]'); await until(a, `return !!document.querySelector('[data-p="locks.rama.until"]')`, 'خانة التاريخ');
    await a.ev(`const i=document.querySelector('[data-p="locks.rama.until"]');i.value=new Date(Date.now()+20*864e5).toISOString().slice(0,10);i.dispatchEvent(new Event('input',{bubbles:true}));return 1`);
    const F = `document.querySelector('#frame').contentDocument`; await until(a, `return ${F}.querySelector('#siteLock p').textContent.includes('بيفتح')`, 'المعاينة');
    assert.equal(await a.ev(`const b=document.querySelector('.phone'),r=document.querySelector('#frame').getBoundingClientRect(),p=b.getBoundingClientRect();return b.scrollLeft===0&&b.scrollTop===0&&Math.abs(p.right-8-r.right)<2&&Math.abs(p.left+8-r.left)<3`), true, 'الموقع قاعد جوه الموبايل مظبوط'); await shot(a, 'preview-soon');
    await click(a, '#publish'); await until(a, `return document.querySelector('#bar').hidden`, 'اتنشر');
    await g.ev(`document.dispatchEvent(new Event('visibilitychange'));return 1`); await until(g, `return !document.querySelector('#siteLock').hidden&&document.querySelector('#siteLock p').textContent.includes('بيفتح')`, 'الموقع المفتوح اتحدّث'); await shot(g, 'soon');
    await click(a, '[data-p="locks.rama.mode"][value=""]'); await click(a, '#publish'); await until(a, `return document.querySelector('#bar').hidden`, 'اتنشر');
    await g.ev(`document.dispatchEvent(new Event('visibilitychange'));return 1`); await until(g, `return document.querySelector('#siteLock').hidden`, 'اتفتح تاني'); assert.deepEqual(g.errors, []); await g.close();
  });
  await t('بلاغ وتصويت من الموقع يوصلوا، والرد يرجع لصاحبه', async () => {
    const g = await page(390, 844); await g.go(s.url, 900); await g.ev(`S.prefs.done=1;save();document.querySelector('dialog[open]')?.close();return 1`);
    await g.ev(`document.querySelector('[data-bug]').click();document.querySelector('#shF').elements.x.value='المؤقّت مابيرنش';document.querySelector('#shOk').click();return 1`); await until(g, `return !document.querySelector('#sh').open`, 'اتبعت');
    await click(g, '[data-sb=poll]'); await g.ev(`document.querySelector('#shB input[type=radio]').checked=true;document.querySelector('#shOk').click();return 1`); await until(g, `return !document.querySelector('#sh').open&&!document.querySelector('[data-sb=poll]')`, 'صوّت');
    await tab(a, 'inbox', 'الرسايل والتصويت'); await until(a, `return document.querySelector('#view').textContent.includes('المؤقّت مابيرنش')`, 'البلاغ وصل');
    await click(a, '[data-a=reply]'); await dlg(a, { reply: 'اتصلّح خلاص' }); await closed(a);
    await g.go(s.url, 900); await until(g, `return document.querySelector('#siteBar').textContent.includes('اتصلّح خلاص')`, 'الرد'); await g.close();
  });
  await t('أدمن «يشوف بس»: يدخل من غرفة التحكم ومفيش عنده زراير تعديل', async () => {
    const pass = 'القمر طالع فوق البيوت';
    await tab(a, 'admins', 'الأدمنز'); await click(a, '[data-a=addAdmin]'); await dlg(a, { name: 'مساعد', email: 'helper@yawmy.test', next: pass, role: 'viewer', password: OWNER.password }); await closed(a);
    await until(a, `return document.querySelector('#view').textContent.includes('helper@yawmy.test')`, 'اتضاف');
    await click(a, '#out'); await until(a, `return !document.querySelector('#gate').hidden`, 'خرج'); await login(a, { email: 'helper@yawmy.test', password: pass }); await until(a, `return !document.querySelector('#app').hidden`, 'دخل');
    await tab(a, 'users', 'المستخدمين'); assert.equal(await a.ev(`return document.querySelectorAll('[data-a=del],[data-a=block]').length`), 0);
    await tab(a, 'locks', 'الأقسام'); assert.equal(await a.ev(`return [...document.querySelectorAll('[data-p]')].every(x=>x.disabled)`), true);
    await tab(a, 'admins', 'الأدمنز'); assert.equal(await a.ev(`return !!document.querySelector('[data-a=addAdmin],[data-a=rmAdmin]')`), false); assert.deepEqual(a.errors, []);
  });
  await t('على الموبايل: الصفحات كلها من غير تمرير بالعرض', async () => {
    await a.cdp('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
    for (const [k, h] of [['home', 'النهاردة'], ['users', 'المستخدمين'], ['locks', 'الأقسام'], ['look', 'الشكل والإعلانات'], ['inbox', 'الرسايل والتصويت'], ['server', 'السيرفر والحدود']]) { await tab(a, k, h); await noSide(a, k); await shot(a, 'phone-' + k); }
    assert.equal((await sql('select count(*)::int n from app.admins'))[0].n, 2);
  });
} catch (e) { console.log(e); process.exitCode = 1; } finally { await br.close(); await s.stop(); }
end();
