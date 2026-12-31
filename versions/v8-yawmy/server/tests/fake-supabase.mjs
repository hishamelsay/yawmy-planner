// بديل لـ Supabase للاختبارات بس: الدخول في الذاكرة، والأبواب رايحة للداتابيز الحقيقية (PGlite).
// مش جزء من الموقع، ومش دليل إن Supabase الحقيقي بيرد كده بالظبط: ده بيتجرّب على مشروع التجربة
import { call, id } from './lib.mjs';
export function fakeSupabase(pg) {
  const users = new Map, sessions = new Map, log = [], S = { life: 3600, down: false, mail: [], log, users };
  const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url');
  const res = (status, data) => new Response(data === undefined ? null : JSON.stringify(data), { status });
  const fail = (status, error_code) => res(status, { error_code });
  const pub = u => ({ id: u.id, email: u.email, user_metadata: { name: u.name } });
  const open = u => { const sid = id(), refresh_token = id(); const at = `x.${b64({ sub: u.id, sid, exp: Math.floor(Date.now() / 1000) + S.life })}.x`; sessions.set(sid, { u, rt: refresh_token }); return { access_token: at, refresh_token, user: pub(u) }; };
  const who = t => { try { const c = JSON.parse(Buffer.from(t.split('.')[1], 'base64url')), s = sessions.get(c.sid); return s && c.exp > Date.now() / 1000 ? { ...s, sid: c.sid } : null; } catch { return null; } };
  const code = u => { const c = String(100000 + S.mail.length * 7); S.mail.push({ to: u.email, code: c }); u.code = c; };
  const files = S.files = new Map; S.secret = 'secret-key';
  S.expireAll = () => { S.life = -10; }; S.user = e => users.get(e);
  S.fetch = async (url, o) => {
    const x = new URL(url), path = x.pathname, t = o.headers.authorization?.slice(7);
    if (path.startsWith('/storage/v1/object/')) { // المخزن: بالمفتاح السري بس
      log.push({ path, headers: o.headers });
      if (S.down) throw new TypeError('network');
      if (o.headers.apikey !== S.secret || t !== S.secret) return res(400, { statusCode: '403', message: 'denied' });
      const key = path.slice(19).replace(/^authenticated\//, '');
      if (o.method === 'DELETE') return files.delete(key.replace(/^media\//, 'media/')) ? res(200, {}) : res(400, { statusCode: '404', message: 'Object not found' });
      if (o.method === 'POST') { if (files.has(key)) return res(400, { statusCode: '409', message: 'The resource already exists' }); files.set(key, Buffer.from(o.body)); return res(200, { Key: key }); }
      return files.has(key) ? new Response(files.get(key)) : res(400, { statusCode: '404' });
    }
    const b = o.body ? JSON.parse(o.body) : {};
    log.push({ path: path + x.search, headers: o.headers, body: b });
    if (S.down) throw new TypeError('network');
    if (path === '/auth/v1/signup') {
      if (users.has(b.email) && users.get(b.email).ok) return fail(422, 'user_already_exists');
      const u = users.get(b.email) || { id: id(), email: b.email }; Object.assign(u, { pass: b.password, name: b.data.name }); users.set(b.email, u);
      await pg.query(`insert into auth.users (id, email, raw_user_meta_data, email_confirmed_at) values ($1, $2, $3, null) on conflict (id) do update set raw_user_meta_data = excluded.raw_user_meta_data`, [u.id, u.email, JSON.stringify({ name: u.name })]); code(u); return res(200, pub(u));
    }
    if (path === '/auth/v1/verify') { const u = users.get(b.email); if (!u || u.code !== b.token) return fail(403, 'otp_expired'); u.code = null; u.ok = true; await pg.query('update auth.users set email_confirmed_at = coalesce(email_confirmed_at, now()), last_sign_in_at = now() where id = $1', [u.id]); return res(200, open(u)); }
    if (path === '/auth/v1/admin/users' && o.method === 'POST') { // صاحب الموقع بيعمل حساب أدمن
      if (t !== S.secret) return fail(401, 'bad_jwt'); if (users.has(b.email)) return fail(422, 'email_exists');
      const u = { id: id(), email: b.email, pass: b.password, name: b.user_metadata.name, ok: true }; users.set(b.email, u);
      await pg.query('insert into auth.users (id, email, raw_user_meta_data) values ($1, $2, $3)', [u.id, u.email, JSON.stringify(b.user_metadata)]); return res(200, pub(u));
    }
    if (path === '/auth/v1/resend' || path === '/auth/v1/recover') { const u = users.get(b.email); if (u) code(u); return res(200, {}); }
    if (path === '/auth/v1/token' && x.searchParams.get('grant_type') === 'password') {
      const u = users.get(b.email); if (!u || u.pass !== b.password) return fail(400, 'invalid_credentials'); if (!u.ok) return fail(400, 'email_not_confirmed'); await pg.query('update auth.users set last_sign_in_at = now() where id = $1', [u.id]); return res(200, open(u));
    }
    if (path === '/auth/v1/token') { // التجديد: المفتاح القديم بيتلغي
      for (const [sid, s] of sessions) if (s.rt === b.refresh_token) { sessions.delete(sid); return res(200, open(s.u)); }
      return fail(400, 'refresh_token_not_found');
    }
    if (t === S.secret) { // المهمة اليومية
      if (path.startsWith('/auth/v1/admin/users/')) { const uid = path.split('/').pop(); for (const [k, u] of users) if (u.id === uid) users.delete(k); for (const [sid, s] of sessions) if (s.u.id === uid) sessions.delete(sid); await pg.query('delete from auth.users where id = $1', [uid]); return res(200, {}); }
      const p = o.headers['content-profile'];
      if (path.startsWith('/rest/v1/rpc/') && (p === 'maint' || p === 'gate')) { const { as } = await import('./lib.mjs'), n = Object.keys(b); try { const rows = await as(pg, null, `select ${p}.${path.slice(13)}(${n.map((k, i) => `${k} => $${i + 1}`).join(',')}) r`, n.map(k => b[k]), 'service_role'); return res(200, rows[0].r); } catch (e) { S.dbError = e.message; return fail(400, 'db'); } }
    }
    const me = t && who(t); if (!me) return fail(401, 'bad_jwt');
    if (path === '/auth/v1/user') {
      if (o.method === 'GET') return res(200, pub(me.u));
      if (b.password === me.u.pass) return fail(422, 'same_password'); me.u.pass = b.password; return res(200, pub(me.u));
    }
    if (path === '/auth/v1/logout') {
      const scope = x.searchParams.get('scope');
      for (const [sid, s] of sessions) if (s.u === me.u && (scope === 'global' || (scope === 'local') === (sid === me.sid))) sessions.delete(sid);
      return res(204);
    }
    if (path.startsWith('/rest/v1/rpc/')) {
      const fn = path.slice(13), names = Object.keys(b), args = names.map(k => b[k] && typeof b[k] === 'object' && k !== 'p_ids' ? JSON.stringify(b[k]) : b[k]), schema = o.headers['content-profile'];
      if (!/^[a-z_]+$/.test(fn) || schema !== 'api' && schema !== 'adm') return fail(404, 'no_route');
      try {
        const { as } = await import('./lib.mjs');
        const rows = await as(pg, me.u.id, `select ${schema}.${fn}(${names.map((n, i) => `${n} => $${i + 1}`).join(',')}) r`, args);
        return res(200, rows[0].r);
      } catch (e) { S.dbError = e.message; return fail(400, 'db'); }
    }
    return fail(404, 'no_route');
  };
  return S;
}
