// أدوات الاختبار: سيرفر محلي، ومتصفح ببروفايل مؤقت، وساعة ثابتة. من غير أي مكتبات.
import { spawn } from 'node:child_process';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const HERE = path.dirname(fileURLToPath(import.meta.url));
export const VERSIONS = path.resolve(HERE, '../..');
export const V7 = 'v7-yawmy', V8 = 'v8-yawmy';
export const TMP = path.join(HERE, '.tmp'); fs.mkdirSync(TMP, { recursive: true }); // الملفات المؤقتة جنب الاختبارات، مش على قرص الويندوز
export const wait = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { html: 'text/html; charset=utf-8', js: 'text/javascript', webmanifest: 'application/manifest+json', png: 'image/png', webp: 'image/webp' };

// api: دالة بترد على أي طلب بيبدأ بـ /api/، عشان نجرّب المزامنة
export async function serve(api) {
  const srv = http.createServer((q, r) => {
    if (api && q.url.startsWith('/api/')) return api(q, r);
    let p = path.join(VERSIONS, decodeURIComponent(new URL(q.url, 'http://x').pathname));
    if (p.endsWith(path.sep)) p += 'index.html';
    if (!p.startsWith(VERSIONS + path.sep) || !fs.existsSync(p) || !fs.statSync(p).isFile()) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'content-type': TYPES[p.split('.').pop()] || 'application/octet-stream', 'cache-control': 'no-store' });
    fs.createReadStream(p).pipe(r);
  });
  await new Promise(ok => srv.listen(0, '127.0.0.1', ok));
  return { url: `http://127.0.0.1:${srv.address().port}/`, stop: () => new Promise(ok => { srv.close(ok); srv.closeAllConnections(); }) };
}

const BROWSERS = [process.env.YAWMY_BROWSER, 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Google/Chrome/Application/chrome.exe'];

export async function browser() {
  const exe = BROWSERS.find(x => x && fs.existsSync(x));
  if (!exe) throw new Error('مفيش Edge أو Chrome. حط مساره في YAWMY_BROWSER');
  const dir = fs.mkdtempSync(path.join(TMP, 'yawmy-test-'));
  const ps = spawn(exe, ['--headless=new', '--remote-debugging-port=0', '--user-data-dir=' + dir, '--no-first-run', '--hide-scrollbars', '--disable-gpu', '--force-color-profile=srgb', 'about:blank'], { stdio: 'ignore' });
  let port;
  for (let i = 0; i < 100 && !port; i++) { await wait(150); try { port = fs.readFileSync(path.join(dir, 'DevToolsActivePort'), 'utf8').split('\n')[0]; } catch { } }
  if (!port) { ps.kill(); throw new Error('المتصفح مافتحش'); }
  return {
    page: o => page(port, o),
    async close() { const gone = new Promise(ok => ps.once('exit', ok)); ps.kill(); await Promise.race([gone, wait(3000)]); await wait(300); try { fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch { } }
  };
}

// الساعة: الأربعاء ٣٠ ديسمبر ٢٠٢٦، ١:٠٠ الضهر بتوقيت القاهرة. والأرقام العشوائية ثابتة
export const NOW = Date.parse('2026-12-30T13:00:00+02:00');
const FIX = (now, run) => `{const D=Date,t0=performance.now(),n=()=>${now}+(${run ? 'performance.now()-t0' : 0});window.Date=class extends D{constructor(...a){a.length?super(...a):super(n())}static now(){return Math.floor(n())}};
let r=12345;Math.random=()=>{r=(r*1103515245+12345)&0x7fffffff;return r/0x7fffffff}}`;

async function page(port, { now = NOW, run = true, fixed = true } = {}) {
  const t = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json();
  const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = no; });
  let id = 0, loaded; const pend = new Map, errors = [];
  ws.onmessage = e => {
    const m = JSON.parse(e.data);
    if (m.id) { pend.get(m.id)?.(m); pend.delete(m.id); }
    else if (m.method === 'Runtime.exceptionThrown') { const x = m.params.exceptionDetails; errors.push((x.exception?.description || x.text).slice(0, 300)); }
    else if (m.method === 'Page.loadEventFired') loaded?.();
  };
  // أي أمر مايردش في دقيقة بيقع برسالة، بدل ما الاختبار يفضل واقف
  const cdp = (method, params = {}) => new Promise((ok, no) => { const tm = setTimeout(() => no(new Error(method + ': مفيش رد من دقيقة')), 60000); pend.set(++id, m => { clearTimeout(tm); m.error ? no(new Error(method + ': ' + m.error.message)) : ok(m.result); }); ws.send(JSON.stringify({ id, method, params })); });
  for (const d of ['Runtime', 'Page', 'Network']) await cdp(d + '.enable');
  await cdp('Emulation.setTimezoneOverride', { timezoneId: 'Africa/Cairo' });
  if (fixed) await cdp('Page.addScriptToEvaluateOnNewDocument', { source: FIX(now, run) });
  const ev = async (fn, ...a) => {
    const src = typeof fn === 'string' ? `(async()=>{${fn}})()` : `(${fn})(...${JSON.stringify(a)})`;
    const r = await cdp('Runtime.evaluate', { expression: src, awaitPromise: true, returnByValue: true, userGesture: true });
    if (r.exceptionDetails) throw new Error('في الصفحة: ' + (r.exceptionDetails.exception?.description || r.exceptionDetails.text));
    return r.result.value;
  };
  // الخطوط بتيجي من النت، فلو علّقت بنعيد الفتح مرة واحدة
  const go = async (u, settle = 700, again = true) => { if (u.includes('#')) await cdp('Page.navigate', { url: 'about:blank' }), await wait(150); const l = new Promise(ok => loaded = ok); await cdp('Page.navigate', { url: u }); if (await Promise.race([l, wait(20000).then(() => 'late')]) === 'late') { if (again) return go(u, settle, false); throw new Error('الصفحة مافتحتش: ' + u); } await wait(settle); };
  return { cdp, ev, go, errors, close: async () => { const gone = new Promise(r => ws.onclose = r); await fetch(`http://127.0.0.1:${port}/json/close/${t.id}`).catch(() => { }); await Promise.race([gone, wait(3000)]); } };
}

// بداية نضيفة من غير شاشة الترحيب، وبيانات تجريبية
// st: بيانات جاهزة، عشان نسختين يبدأوا من نفس الحاجة بالظبط
export const start = async (p, url, st) => {
  await p.go(url); await p.ev((k, s) => { localStorage.clear(); sessionStorage.clear(); if (s) return localStorage.setItem(K, s); S = mig(seed()); S.prefs.done = 1; save(); }, 0, st); await p.go(url); if (!st) await p.ev(`glSeed();save()`); // الأمثلة اللي بتتضاف مع الفتح بتاخد أرقام ثابتة
};

// كل ملف بيسجّل اختباراته هنا، وبيطلع بكود ١ لو حاجة وقعت
export function suite(name) {
  const T = [];
  const [si, sn] = (process.env.SHARD || '0/1').split('/').map(Number); let ti = 0;
  const only = process.env.ONLY && new RegExp(process.env.ONLY); // ONLY=dialog بيشغّل اللي اسمه فيه الكلمة بس
  const test = (n, f, o = {}) => { if (only && !only.test(n)) return; if (ti++ % sn === si) T.push({ n, f, ...o }); };
  const run = async (before, after) => {
    let ok = 0, bad = 0, known = 0; const t0 = Date.now();
    try {
      await before?.();
      for (const { n, f, todo } of T) {
        try { await f(); if (todo) { bad++; console.log(`✗ ${name}: ${n} (كان متوقع يقع ونجح، شيل todo)`); } else { ok++; console.log(`✓ ${name}: ${n}`); } }
        catch (e) { if (todo) { known++; console.log(`○ ${name}: ${n} (معروف: ${todo})`); } else { bad++; console.log(`✗ ${name}: ${n}\n    ${String(e.message).split('\n').slice(0, 6).join('\n    ')}`); } }
      }
    } catch (e) { bad++; console.log(`✗ ${name}: ${e.stack}`); } finally { await after?.(); }
    console.log(`= ${name}: ${ok} نجحوا، ${bad} وقعوا، ${known} معروفين،${ok + bad + known < T.length ? ` ${T.length - ok - known} ماشتغلوش،` : ''} ${((Date.now() - t0) / 1000).toFixed(0)} ثانية`);
    process.exit(bad ? 1 : 0);
  };
  return { test, run };
}
