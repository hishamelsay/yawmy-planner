// كل الاختبارات: node tests/run.mjs          من غير الصور: node tests/run.mjs quick
import { spawn } from 'node:child_process';
import path from 'node:path';
import fs from 'node:fs';
import { HERE, TMP } from './lib.mjs';
// بواقي أي تشغيل اتقفل في نصه
for (const d of fs.readdirSync(TMP)) try { fs.rmSync(path.join(TMP, d), { recursive: true, force: true }); } catch { }
const only = process.argv[2] || '', quick = only === 'quick', jobs = []; // quick من غير الصور، و visual الصور بس
for (const [f, n] of [['build', 1], ['merge', 1], ['flows', 3], ['data', 4], ['parity', 1], ['coexist', 1], ['accounts', 2], ['offline', 1]]) for (let i = 0; i < n; i++) jobs.push([f, [], n > 1 ? `${i}/${n}` : '']);
if (only === 'visual') jobs.length = 0;
if (!quick) for (const s of ['desktop', 'tablet', 'phone']) for (const t of ['night', 'day']) for (const i of [0, 1]) jobs.push(['visual', [s, t], i + '/2']);
const t0 = Date.now(), bad = [], sum = [];
const one = async () => { for (let j; j = jobs.shift();) await new Promise(ok => { const [f, a, SHARD] = j, p = spawn(process.execPath, [path.join(HERE, f + '.mjs'), ...a], { env: { ...process.env, SHARD } }); let o = ''; p.stdout.on('data', d => o += d); p.stderr.on('data', d => o += d); p.on('exit', c => { process.stdout.write(o); sum.push(...o.split('\n').filter(l => l.startsWith('= '))); if (c) bad.push([f, ...a, SHARD].join(' ')); ok(); }); }); };
await Promise.all(Array.from({ length: 3 }, one));
console.log('\n' + sum.join('\n') + `\n${bad.length ? 'وقع: ' + bad.join('، ') : 'كله نجح'}، ${((Date.now() - t0) / 1000).toFixed(0)} ثانية`);
process.exit(bad.length ? 1 : 0);
