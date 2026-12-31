/* البوابة بين الموقع وSupabase. على نفس عنوان الموقع: /api/<الباب>
   المتصفح مايشوفش مفاتيح الجلسة خالص: بتتحط في Cookie الكود مايقدرش يقراها.
   env: SUPABASE_URL، SUPABASE_KEY (العام)، MAINTAIN_KEY (كلمة سر طويلة للمهمة اليومية)، SUPABASE_SECRET (عشان حدود المحاولات تتحسب على IP المستخدم، ولازم للصور: المخزن مقفول والبوابة بس اللي بتكتب وتقرا منه) */
const RPC = {
  hello: ['p_device', 'p_name'], agree: ['p_kind', 'p_ver'], pull: ['p_device', 'p_epoch', 'p_since', 'p_next'],
  push: ['p_device', 'p_push', 'p_epoch', 'p_base', 'p_schema', 'p_items'], restore_day: ['p_device', 'p_day'],
  devices: [], revoke_device: ['p_device'], media_used: ['p_ids'], cancel_delete: []
};
/* أبواب غرفة التحكم اللي بتعدّي زي ما هي. الصلاحية بتتفحص في الداتابيز */
const ADM = {
  me: ['p_visitor'], stats: [], users: ['p_q', 'p_offset', 'p_limit'], user_block: ['p_id', 'p_on'], admins: [], settings: [],
  save: ['p_config', 'p_seen', 'p_note'], limits: ['p_data', 'p_media', 'p_devices'], log: [], feedback: [], feedback_set: ['p_id', 'p_reply', 'p_done'],
  polls: [], health: ['p_hours'], poll_new: ['p_question', 'p_options'], poll_close: ['p_id'], exported: ['p_what']
};
/* دي محتاجة باسورد صاحب الموقع من تاني */
const ADM_SURE = { remove_admin: ['p_id'], user_delete: ['p_id', 'p_on'] };
const UUID = /^[0-9a-f]{8}-([0-9a-f]{4}-){3}[0-9a-f]{12}$/i;
const hex = async t => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))].map(b => b.toString(16).padStart(2, '0')).join('');
export const PASS_MIN = 15, PASS_MAX = 72; // الحد الأقصى بالبايت: bcrypt بيهمل اللي بعده
export const MEDIA_MAX = 26214400; // ٢٥ ميجا للملف، زي جدول الصور
const MID = /^[A-Za-z0-9_-]{1,64}$/;
/* نوع الملف من المتصفح: أي حاجة ممكن تتنفّذ أو شكلها غريب بتتخزن كملف عادي */
const safeMime = t => { const m = String(t || '').split(';')[0].trim().toLowerCase(); return m.length <= 100 && /^[a-z]+\/[a-z0-9.+-]+$/.test(m) && !/html|svg|javascript|xml/.test(m) ? m : 'application/octet-stream'; };
const AT = '__Host-yw_at', RT = '__Host-yw_rt', KEEP = 60 * 60 * 24 * 60;

const json = (body, status = 200, cookies = []) => {
  const h = new Headers({ 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' });
  for (const c of cookies) h.append('set-cookie', c);
  return new Response(JSON.stringify(body), { status, headers: h });
};
const no = (code, status = 200, cookies) => json({ ok: false, code }, status, cookies);
const cookie = (n, v, age) => `${n}=${v}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${age}`;
const setSession = s => [cookie(AT, s.access_token, KEEP), cookie(RT, s.refresh_token, KEEP)];
const clear = [cookie(AT, '', 0), cookie(RT, '', 0)];
const readCookies = req => Object.fromEntries((req.headers.get('cookie') || '').split(';').map(x => x.trim()).filter(Boolean).map(x => { const i = x.indexOf('='); return [x.slice(0, i), x.slice(i + 1)]; }));
const claims = t => { try { return JSON.parse(atob(t.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))); } catch { return null; } };

/* ───────── الباسورد: طويل، ومش من المتوقع. من غير إجبار على رموز وأرقام (NIST 800-63B) ───────── */
export function weakPassword(p, email = '', name = '') {
  if (typeof p !== 'string' || [...p].length < PASS_MIN) return 'short';
  if (new TextEncoder().encode(p).length > PASS_MAX) return 'long';
  const s = p.toLowerCase().replace(/[\s_.\-]/g, ''), own = [email.split('@')[0], ...name.split(/\s+/)].map(x => x.toLowerCase()).filter(x => x.length > 2);
  if (new Set(s).size < 5) return 'common';
  if (/^(.{1,6})\1+$/.test(s)) return 'common'; // كلمة قصيرة متكررة
  let left = s;
  for (const w of [...own, 'password', 'passw0rd', 'qwertyuiop', 'qwerty', 'asdfghjkl', 'zxcvbnm', 'yawmy', 'yawmi', 'يومي', 'باسورد', 'iloveyou', 'welcome', 'letmein', 'admin']) left = left.split(w).join('');
  left = left.replace(/0123456789|123456789|12345678|1234567|123456|12345|1234|abcdefgh|abcdef|abcd/g, '').replace(/\d/g, '');
  return left.length < 4 ? 'common' : '';
}
const EMAIL = /^[^\s@<>()",;:\\]{1,64}@[^\s@<>()",;:\\]{1,185}\.[^\s@<>()",;:\\.]{2,}$/;
const AUTH_CODE = { invalid_credentials: 'bad_login', email_not_confirmed: 'unconfirmed', over_request_rate_limit: 'slow', over_email_send_rate_limit: 'slow', weak_password: 'common', same_password: 'same', otp_expired: 'code', captcha_failed: 'captcha', signup_disabled: 'closed', validation_failed: 'bad' };

/* المهمة اليومية: تنضيف، ومسح الحسابات اللي مهلتها خلصت، ومسح ملفاتها. لو حاجة وقعت بتفضل في الدور للمرة الجاية */
const same = (a, b) => { let d = a.length ^ b.length; for (let i = 0; i < b.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return !d; };
async function maintain(req, env, net) {
  const key = env.MAINTAIN_KEY || '';
  if (key.length < 32 || !env.SUPABASE_SECRET || !env.SUPABASE_URL) return no('none', 404);
  if (!same(req.headers.get('x-maintain-key') || '', key)) return no('none', 404);
  const base = env.SUPABASE_URL.replace(/\/$/, ''), h = { apikey: env.SUPABASE_SECRET, authorization: 'Bearer ' + env.SUPABASE_SECRET, 'content-type': 'application/json', 'content-profile': 'maint' };
  const rpc = async (n, a = {}) => { const r = await net(base + '/rest/v1/rpc/' + n, { method: 'POST', headers: h, body: JSON.stringify(a) }); if (r.status !== 200) throw Error(n); return r.json(); };
  try {
    let users = 0; const due = await rpc('due');
    for (const u of due.users) { if (!/^[0-9a-f-]{36}$/i.test(u)) continue; const r = await net(base + '/auth/v1/admin/users/' + u, { method: 'DELETE', headers: h }); if (r.status === 200 || r.status === 204 || r.status === 404) users++; }
    const done = [];
    for (const p of (await rpc('files')).paths) {
      const r = await net(base + '/storage/v1/object/media/' + p, { method: 'DELETE', headers: { apikey: h.apikey, authorization: h.authorization } });
      if (r.status === 200 || r.status === 404 || /not.?found|"404"/i.test(await r.text())) done.push(p);
    }
    if (done.length) await rpc('done', { p_paths: done });
    return json({ ok: true, users, files: done.length });
  } catch { return no('server', 502); }
}

/* ───────── صحة الموقع: كل طلب بيتعد (اسم الباب وزمن الرد ونجح ولا لأ)، من غير أي حاجة عن صاحبه ───────── */
const OPS = new Set([...Object.keys(RPC), 'site', 'feedback', 'vote', 'signup', 'confirm', 'resend', 'forgot', 'login', 'reset', 'logout', 'logout_all', 'me', 'password', 'ask_delete', 'media_up', 'media_get', 'maintain']);
const BINS = [50, 100, 200, 300, 500, 800, 1200, 2000, 3000, 5000, 10000, 30000];
/* رسالة الغلط ممكن يبقى فيها كلام من بيانات الشخص: أي حاجة بين علامات، وأي حروف مش إنجليزي، والأرقام الطويلة، بتتشال قبل التخزين */
export const scrub = m => String(m ?? '').slice(0, 600).replace(/(["'`«])(?:(?!\1|»).)*(\1|»|$)/g, '…').replace(/\S+@\S+/g, '…').replace(/https?:\/\/\S+/g, '…').replace(/[^\x20-\x7E…]+/g, '…').replace(/\d{3,}/g, '#').replace(/(…\s*)+/g, '… ').trim().slice(0, 160);

export async function handle(req, env, net = fetch, later) {
  const t0 = Date.now(), res = await route(req, env, net), op = new URL(req.url).pathname.replace(/^\/api\//, '');
  if (env.SUPABASE_SECRET && env.SUPABASE_URL && OPS.has(op)) {
    const ms = Date.now() - t0, save = net(env.SUPABASE_URL.replace(/\/$/, '') + '/rest/v1/rpc/metric', { method: 'POST', headers: { apikey: env.SUPABASE_SECRET, authorization: 'Bearer ' + env.SUPABASE_SECRET, 'content-type': 'application/json', 'content-profile': 'gate' }, body: JSON.stringify({ p_op: op, p_ms: BINS.find(b => ms <= b) || 60000, p_error: res.status >= 500 }) }).catch(() => { });
    if (later) later(save); else await save; // على Cloudflare بتتسجل بعد ما الرد يمشي
  }
  return res;
}

async function route(req, env, net) {
  const url = new URL(req.url), fn = url.pathname.replace(/^\/api\//, '');
  if (req.method !== 'POST') return no('method', 405);
  if (fn === 'maintain') return maintain(req, env, net); // مهمة مجدولة، مش متصفح: بمفتاحها هي
  /* طلب من موقع تاني مايعدّيش: نفس العنوان، ونوع محتوى مايتبعتش من فورم عادي */
  const up = fn === 'media_up'; // الملف نفسه هو جسم الطلب، ورقمه في خانة خاصة موقع تاني مايقدرش يبعتها
  if (req.headers.get('origin') !== url.origin || !(up ? req.headers.get('x-media-id') : /^application\/json\b/.test(req.headers.get('content-type') || ''))) return no('origin', 403);
  if (!env.SUPABASE_URL || !env.SUPABASE_KEY) return no('setup', 500);
  const max = up ? MEDIA_MAX : fn === 'push' ? 8e6 : fn === 'media_used' ? 2e5 : fn === 'adm_save' ? 6e4 : 4096;
  if (+req.headers.get('content-length') > max) return no('big', 413);
  let body = {}; if (!up) try { const t = await req.text(); if (t.length > max) return no('big', 413); body = JSON.parse(t || '{}'); } catch { return no('bad', 400); }
  if (!body || typeof body !== 'object') return no('bad', 400);

  const ip = req.headers.get('cf-connecting-ip');
  /* بيرجّع {status, data}. غلطة الشبكة بترمي */
  const sb = async (path, { method = 'POST', data, token, auth, headers = {} } = {}) => {
    const secret = auth && !token && env.SUPABASE_SECRET;
    const h = { apikey: secret || env.SUPABASE_KEY, 'content-type': 'application/json', ...headers };
    if (token) h.authorization = 'Bearer ' + token;
    if (secret && ip) h['sb-forwarded-for'] = ip;
    const r = await net(env.SUPABASE_URL.replace(/\/$/, '') + path, { method, headers: h, body: data === undefined ? undefined : JSON.stringify(data) });
    const text = await r.text(); let d = null; try { d = text ? JSON.parse(text) : null; } catch { }
    return { status: r.status, data: d };
  };
  const failed = r => { // رد Auth اللي مش ناجح
    const code = r.status === 429 ? 'slow' : AUTH_CODE[r.data?.error_code || r.data?.code];
    return code ? no(code) : no('server', 502);
  };
  const captcha = typeof body.captcha === 'string' ? { gotrue_meta_security: { captcha_token: body.captcha.slice(0, 2048) } } : {};
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const code = typeof body.code === 'string' ? body.code.replace(/\s/g, '').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)) : '';

  /* الجلسة: لو مفتاح الدخول خلص بيتجدد من غير ما الموقع يحس. بترجّع null لو لازم يدخل تاني */
  let fresh = [], token0 = null;
  const session = async force => {
    if (!force && token0) return token0; // اتجدد في نفس الطلب: الكوكي القديمة خلاص اتلغت
    const c = readCookies(req), at = c[AT], rt = c[RT];
    if (!force && at && claims(at)?.exp - 60 > Date.now() / 1000) return at;
    if (!rt) return null;
    const r = await sb('/auth/v1/token?grant_type=refresh_token', { data: { refresh_token: rt }, auth: true });
    if (r.status === 200 && r.data?.access_token) { fresh = setSession(r.data); return token0 = r.data.access_token; }
    if (r.status === 400 || r.status === 401 || r.status === 403) return null;
    throw Error('refresh');
  };
  /* نداء للداتابيز باسم المستخدم. بيرجّع {data}، أو {res} لو الطلب لازم يقف */
  const db = async (name, args, profile = 'api') => {
    let token = await session(); if (!token) return { res: no('auth', 200, clear) };
    const go = () => sb('/rest/v1/rpc/' + name, { token, data: args, headers: { 'content-profile': profile } });
    let r = await go();
    if (r.status === 401) { token = await session(true); if (!token) return { res: no('auth', 200, clear) }; r = await go(); }
    if (r.status !== 200) return { res: json({ ok: false, code: 'server' }, 502, fresh) };
    return { data: r.data };
  };
  const rpc = async (name, args) => { const x = await db(name, args); return x.res || json(x.data, 200, fresh); };
  /* المخزن بالمفتاح السري، والمكان دايمًا من الداتابيز مش من المتصفح */
  const store = (path, o) => net(env.SUPABASE_URL.replace(/\/$/, '') + '/storage/v1/object/' + path, { ...o, headers: { apikey: env.SUPABASE_SECRET, authorization: 'Bearer ' + env.SUPABASE_SECRET, ...o.headers } });
  const passLogin = (e, p) => sb('/auth/v1/token?grant_type=password', { data: { email: e, password: p, ...captcha }, auth: true });
  const who = u => ({ ok: true, user: { id: u.id, email: u.email, name: String(u.user_metadata?.name || '').slice(0, 60) } });
  /* بالمفتاح السري: الأبواب العامة اللي مفيهاش حساب */
  const gate = async (name, data) => {
    const r = await net(env.SUPABASE_URL.replace(/\/$/, '') + '/rest/v1/rpc/' + name, { method: 'POST', headers: { apikey: env.SUPABASE_SECRET, authorization: 'Bearer ' + env.SUPABASE_SECRET, 'content-type': 'application/json', 'content-profile': 'gate' }, body: JSON.stringify(data) });
    if (r.status !== 200) throw Error(name);
    return r.json();
  };
  const netId = async () => (await hex((env.VISIT_SALT || env.SUPABASE_SECRET) + '|' + (ip || ''))).slice(0, 32);
  /* دخل بنجاح. الحساب الموقوف مايدخلش */
  const enter = async s => {
    const r = await sb('/rest/v1/rpc/whoami', { token: s.access_token, data: {}, headers: { 'content-profile': 'api' } });
    if (r.data?.code === 'auth') { await sb('/auth/v1/logout?scope=local', { token: s.access_token }).catch(() => { }); return no('blocked', 200, clear); }
    return json(who(s.user), 200, setSession(s));
  };
  /* الباسورد من تاني للي داخل. بيرجّع {token, user, cookies} أو {res} */
  const sure = async password => {
    const token = await session(); if (!token) return { res: no('auth', 200, clear) };
    const m = await sb('/auth/v1/user', { method: 'GET', token });
    if (m.status !== 200) return { res: m.status === 401 || m.status === 403 ? no('auth', 200, clear) : no('server', 502) };
    if (typeof password !== 'string' || !password || password.length > 200) return { res: json({ ok: false, code: 'bad_login' }, 200, fresh) };
    const l = await passLogin(m.data.email, password);
    if (l.status !== 200) return { res: failed(l) };
    return { token: l.data.access_token, cookies: setSession(l.data) };
  };

  try {
    if (Object.hasOwn(RPC, fn)) { // كود المزامنة بيبعت الخانات بالترتيب (قايمة)، والشاشات بأسمائها
      const v = Array.isArray(body) ? Object.fromEntries(RPC[fn].map((k, i) => [k, body[i]])) : body;
      return await rpc(fn, Object.fromEntries(RPC[fn].filter(k => v[k] !== undefined).map(k => [k, v[k]])));
    }
    if (up || fn === 'media_get') {
      if (!env.SUPABASE_SECRET) return no('media_closed');
      const mid = up ? req.headers.get('x-media-id') : body.id;
      if (typeof mid !== 'string' || !MID.test(mid)) return no('media');
      if (!up) {
        const x = await db('media_path', { p_id: mid }); if (x.res) return x.res; if (!x.data.ok) return json(x.data, 200, fresh);
        const r = await store('authenticated/media/' + x.data.path, { method: 'GET' });
        if (r.status !== 200) return json({ ok: false, code: 'server' }, 502, fresh);
        const h = new Headers({ 'content-type': x.data.mime, 'content-disposition': 'attachment', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' });
        for (const c of fresh) h.append('set-cookie', c);
        return new Response(r.body, { status: 200, headers: h });
      }
      const file = await req.arrayBuffer(), mime = safeMime(req.headers.get('content-type'));
      if (!file.byteLength) return no('media'); if (file.byteLength > MEDIA_MAX) return no('big', 413);
      const a = await db('media_add', { p_id: mid, p_mime: mime, p_bytes: file.byteLength }); if (a.res) return a.res;
      if (!a.data.ok) return json(a.data, 200, fresh);
      if (!a.data.ready) {
        const r = await store('media/' + a.data.path, { method: 'POST', body: file, headers: { 'content-type': mime } });
        if (r.status !== 200 && !/"409"|already exists/i.test(await r.text())) return json({ ok: false, code: 'server' }, 502, fresh);
        const z = await db('media_ready', { p_id: mid }); if (z.res) return z.res;
      }
      return json({ ok: true }, 200, fresh);
    }
    if (fn === 'error') { // غلطة حصلت في متصفح حد
      if (!env.SUPABASE_SECRET) return no('none', 404);
      const msg = scrub(body.msg), place = String(body.at || '').replace(/[^a-z0-9_.:#-]/gi, '').slice(0, 80);
      return json(msg ? await gate('client_error', { p_msg: msg, p_place: place, p_mobile: body.m === true }) : { ok: false, code: 'text' });
    }
    if (fn === 'site' || fn === 'feedback' || fn === 'vote') {
      if (!env.SUPABASE_SECRET) return no('none', 404);
      const v = typeof body.v === 'string' && UUID.test(body.v) ? body.v : null, member = !!readCookies(req)[RT];
      if (fn === 'site') return json(await gate('site', { p_visitor: v, p_net: await netId(), p_mobile: body.m === true, p_member: member, p_count: body.count === true && !/bot|crawl|spider|headless/i.test(req.headers.get('user-agent') || '') }));
      if (fn === 'vote') return json(await gate('vote', { p_visitor: v, p_net: await netId(), p_poll: Number.isSafeInteger(body.poll) ? body.poll : null, p_choice: Number.isInteger(body.choice) && body.choice >= 0 && body.choice < 6 ? body.choice : null }));
      let user = null; // اسم صاحب الشكوى من جلسة متأكدين منها، مش من اللي المتصفح باعته
      if (member) { const t = await session().catch(() => null); if (t) { const m = await sb('/auth/v1/user', { method: 'GET', token: t }); if (m.status === 200) user = m.data.id; } }
      return json(await gate('feedback', { p_visitor: v, p_user: user, p_net: await netId(), p_body: typeof body.text === 'string' ? body.text.slice(0, 2000) : null }), 200, fresh);
    }
    if (fn.startsWith('adm_')) {
      const k = fn.slice(4), args = keys => Object.fromEntries(keys.filter(x => body[x] !== undefined).map(x => [x, body[x]]));
      const adm = async (name, a) => { const x = await db(name, a, 'adm'); return x.res || json(x.data, 200, fresh); };
      if (Object.hasOwn(ADM, k)) return await adm(k, args(ADM[k]));
      if (Object.hasOwn(ADM_SURE, k)) {
        const s = await sure(body.password); if (s.res) return s.res;
        const r = await sb('/rest/v1/rpc/' + k, { token: s.token, data: args(ADM_SURE[k]), headers: { 'content-profile': 'adm' } });
        return r.status === 200 ? json(r.data, 200, s.cookies) : no('server', 502);
      }
      if (k === 'add') { // أدمن جديد: لو ملوش حساب بنعمله بالإيميل والباسورد اللي صاحب الموقع كتبهم
        if (!env.SUPABASE_SECRET) return no('setup', 500);
        if (!EMAIL.test(email)) return no('email');
        if (body.role !== 'manager' && body.role !== 'viewer') return no('role');
        const s = await sure(body.password); if (s.res) return s.res;
        const owner = (name, data) => sb('/rest/v1/rpc/' + name, { token: s.token, data, headers: { 'content-profile': 'adm' } });
        const f = await owner('find', { p_email: email });
        if (f.status !== 200) return no('server', 502); if (!f.data.ok) return json(f.data, 200, s.cookies);
        let uid = f.data.id, created = false;
        if (!uid) {
          const name = typeof body.name === 'string' ? body.name.trim().slice(0, 60) : '';
          if (!name) return json({ ok: false, code: 'name' }, 200, s.cookies);
          const w = weakPassword(body.next, email, name); if (w) return json({ ok: false, code: w }, 200, s.cookies);
          const c = await net(env.SUPABASE_URL.replace(/\/$/, '') + '/auth/v1/admin/users', { method: 'POST', headers: { apikey: env.SUPABASE_SECRET, authorization: 'Bearer ' + env.SUPABASE_SECRET, 'content-type': 'application/json' }, body: JSON.stringify({ email, password: body.next, email_confirm: true, user_metadata: { name } }) });
          if (c.status !== 200 && c.status !== 201) return json({ ok: false, code: 'server' }, 502, s.cookies);
          uid = (await c.json()).id; created = true;
        } else if (!f.data.confirmed) return json({ ok: false, code: 'unconfirmed' }, 200, s.cookies);
        const a = await owner('add_admin', { p_id: uid, p_role: body.role });
        return a.status === 200 ? json({ ...a.data, created }, 200, s.cookies) : no('server', 502);
      }
      return no('none', 404);
    }
    if (fn === 'signup') {
      if (env.SUPABASE_SECRET) { const s = await gate('site', { p_visitor: null, p_net: '', p_mobile: false, p_member: false, p_count: false }); if (s.config?.signups === false) return no('closed'); }
      const name = typeof body.name === 'string' ? body.name.trim() : '';
      if (!name || [...name].length > 60) return no('name');
      if (!EMAIL.test(email)) return no('email');
      const w = weakPassword(body.password, email, name); if (w) return no(w);
      const r = await sb('/auth/v1/signup', { data: { email, password: body.password, data: { name }, ...captcha }, auth: true });
      /* الإيميل المتسجل قبل كده بياخد نفس الرد، عشان محدش يعرف مين عنده حساب */
      if (r.status === 200 || r.data?.error_code === 'user_already_exists') return json({ ok: true, confirm: true });
      return failed(r);
    }
    if (fn === 'confirm') {
      if (!EMAIL.test(email) || !/^\d{6,10}$/.test(code)) return no('code');
      const r = await sb('/auth/v1/verify', { data: { type: 'signup', email, token: code, ...captcha }, auth: true });
      if (r.status !== 200 || !r.data?.access_token) return r.status >= 500 ? no('server', 502) : no(r.status === 429 ? 'slow' : 'code');
      return await enter(r.data);
    }
    if (fn === 'resend' || fn === 'forgot') {
      if (!EMAIL.test(email)) return no('email');
      const r = await sb(fn === 'resend' ? '/auth/v1/resend' : '/auth/v1/recover', { data: { email, ...(fn === 'resend' && { type: 'signup' }), ...captcha }, auth: true });
      if (r.status === 429) return no('slow');
      return r.status >= 500 ? no('server', 502) : json({ ok: true });
    }
    if (fn === 'login') {
      if (!EMAIL.test(email) || typeof body.password !== 'string' || !body.password || body.password.length > 200) return no('bad_login');
      const r = await passLogin(email, body.password);
      if (r.status !== 200 || !r.data?.access_token) return failed(r);
      return await enter(r.data);
    }
    if (fn === 'reset') { // نسيت الباسورد: الكود اللي على الإيميل والباسورد الجديد مع بعض
      if (!EMAIL.test(email) || !/^\d{6,10}$/.test(code)) return no('code');
      const w = weakPassword(body.password, email); if (w) return no(w);
      const v = await sb('/auth/v1/verify', { data: { type: 'recovery', email, token: code, ...captcha }, auth: true });
      if (v.status !== 200 || !v.data?.access_token) return v.status >= 500 ? no('server', 502) : no(v.status === 429 ? 'slow' : 'code');
      const u = await sb('/auth/v1/user', { method: 'PUT', token: v.data.access_token, data: { password: body.password } });
      if (u.status !== 200) return failed(u);
      await sb('/auth/v1/logout?scope=others', { token: v.data.access_token }).catch(() => { }); // اللي كان داخل بالباسورد القديم يخرج
      return json(who(v.data.user), 200, setSession(v.data));
    }
    if (fn === 'logout' || fn === 'logout_all') {
      const t = await session().catch(() => null);
      if (t) await sb('/auth/v1/logout?scope=' + (fn === 'logout' ? 'local' : 'global'), { token: t }).catch(() => { });
      else if (fn === 'logout_all') return no('auth', 200, clear);
      return json({ ok: true }, 200, clear);
    }
    if (fn === 'me' || fn === 'password' || fn === 'ask_delete') {
      const token = await session(); if (!token) return no('auth', 200, clear);
      const m = await sb('/auth/v1/user', { method: 'GET', token });
      if (m.status === 401 || m.status === 403) return no('auth', 200, clear);
      if (m.status !== 200) return json({ ok: false, code: 'server' }, 502, fresh);
      if (fn === 'me') return json(who(m.data), 200, fresh);
      /* تغيير الباسورد ومسح الحساب محتاجين الباسورد من تاني */
      if (typeof body.password !== 'string' || !body.password || body.password.length > 200) return json({ ok: false, code: 'bad_login' }, 200, fresh);
      if (fn === 'password') { const w = weakPassword(body.next, m.data.email, String(m.data.user_metadata?.name || '')); if (w) return json({ ok: false, code: w }, 200, fresh); }
      const l = await passLogin(m.data.email, body.password);
      if (l.status !== 200) return failed(l);
      if (fn === 'ask_delete') {
        const r = await sb('/rest/v1/rpc/ask_delete', { token: l.data.access_token, data: body.days === undefined ? {} : { p_days: body.days }, headers: { 'content-profile': 'api' } });
        return r.status === 200 ? json(r.data, 200, setSession(l.data)) : no('server', 502);
      }
      const u = await sb('/auth/v1/user', { method: 'PUT', token: l.data.access_token, data: { password: body.next, current_password: body.password } });
      if (u.status !== 200) return failed(u);
      await sb('/auth/v1/logout?scope=others', { token: l.data.access_token }).catch(() => { });
      return json({ ok: true }, 200, setSession(l.data));
    }
    return no('none', 404);
  } catch {
    return json({ ok: false, code: 'server' }, 502, fresh);
  }
}
