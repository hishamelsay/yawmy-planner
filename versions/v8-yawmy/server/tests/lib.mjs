// Postgres حقيقي جوه Node (PGlite). مكانه برّه المشروع، وممكن يتغير بـ YAWMY_PGLITE
import fs from 'node:fs'; import path from 'node:path'; import { createHash, randomUUID } from 'node:crypto'; import { pathToFileURL } from 'node:url';
const HOME = process.env.YAWMY_PGLITE || 'D:/Yawm-Tools/pglite', DB = path.join(import.meta.dirname, '..', 'db');
export const sha = t => createHash('sha256').update(t, 'utf8').digest('hex'), id = randomUUID;

// بديل صغير لجدول المستخدمين والأدوار اللي Supabase بيعملهم
const STUB = `create role anon nologin; create role authenticated nologin; create role service_role nologin; create schema auth; create table auth.users (id uuid primary key, email text, raw_user_meta_data jsonb not null default '{}', email_confirmed_at timestamptz default now(), created_at timestamptz not null default now(), last_sign_in_at timestamptz);`;
export async function database() {
  const { PGlite } = await import(pathToFileURL(path.join(HOME, 'node_modules/@electric-sql/pglite/dist/index.js')).href);
  const pg = await PGlite.create(); await pg.exec(STUB);
  for (const f of fs.readdirSync(DB).filter(f => f.endsWith('.sql')).sort()) await pg.exec(fs.readFileSync(path.join(DB, f), 'utf8'));
  return pg;
}
// ينفّذ بدور المستخدم اللي داخل، زي ما السيرفر بيعمل
export async function as(pg, user, sql, args = [], role = 'authenticated') {
  return pg.transaction(async t => {
    await t.query(`select set_config('request.jwt.claims', $1, true)`, [user ? JSON.stringify({ sub: user, role }) : '']);
    await t.exec(`set local role ${role}`); return (await t.query(sql, args)).rows;
  });
}
export const call = async (pg, user, fn, ...a) => (await as(pg, user, `select api.${fn}(${a.map((_, i) => '$' + (i + 1)).join(',')}) r`, a))[0].r;
export const item = (k, p, v) => v === null ? { k, p, d: null } : (d => ({ k, p, d, h: sha(d) }))(JSON.stringify(v));
export const items = (...l) => JSON.stringify(l);

// مستخدم جاهز بجهاز وموافقات
export async function person(pg, name = 'لابتوب') {
  const u = id(), dev = id(); await pg.query('insert into auth.users values ($1, $2)', [u, u + '@example.test']);
  const h = await call(pg, u, 'hello', dev, name); await call(pg, u, 'agree', 'terms', 1); await call(pg, u, 'agree', 'sensitive', 1);
  return { u, dev, epoch: h.epoch };
}
export const push = (pg, x, base, l, o = {}) => call(pg, x.u, 'push', o.dev || x.dev, o.id || id(), o.epoch || x.epoch, base, o.schema || 8, typeof l === 'string' ? l : items(...l));
export async function pull(pg, x, since = 0, dev = x.dev) {
  const all = []; let next = null, r, pages = 0;
  do { r = await call(pg, x.u, 'pull', dev, x.epoch, since, next && JSON.stringify(next)); if (!r.ok) return r; all.push(...r.items); next = r.next; pages++; } while (r.more);
  return { ...r, items: all, pages };
}
export function suite(name) {
  let ok = 0, bad = 0; const t0 = Date.now();
  return {
    async t(n, f) { try { await f(); ok++; console.log(`✓ ${name}: ${n}`); } catch (e) { bad++; console.log(`✗ ${name}: ${n}\n   ${String(e.message).slice(0, 500)}`); } },
    end() { console.log(`= ${name}: ${ok} نجحوا، ${bad} وقعوا، ${Math.round((Date.now() - t0) / 1000)} ثانية`); process.exitCode = bad ? 1 : 0; }
  };
}
