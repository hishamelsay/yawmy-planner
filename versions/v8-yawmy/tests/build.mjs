// البناء: مطابق للي مرفوع، وبيقف لو ملف ناقص أو فيه غلطة. كله على نسخة مؤقتة
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { suite, HERE } from './lib.mjs';
const { test, run } = suite('build'), R = path.dirname(HERE); let d;
const make = () => { const r = spawnSync('python', ['build.py'], { cwd: d, encoding: 'utf8', env: { ...process.env, PYTHONIOENCODING: 'utf-8' } }); return { code: r.status, out: r.stdout + r.stderr }; }, idx = () => fs.readFileSync(path.join(d, 'index.html'), 'utf8');
test('الملفات المولّدة هي نفس ناتج src', () => { const r = make(); assert.equal(r.code, 0, r.out); for (const f of ['index.html', 'sw.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png']) assert.ok(fs.readFileSync(path.join(d, f)).equals(fs.readFileSync(path.join(R, f))), 'شغّل build.py: ' + f); });
const breaks = (n, f, back) => test(n, () => { const h = idx(); f(); const r = make(); back(); assert.notEqual(r.code, 0); assert.equal(idx(), h, 'الصفحة القديمة لازم تفضل'); });
const s = f => path.join(d, 'src', f);
breaks('ملف ناقص بيوقف البناء', () => fs.renameSync(s('bell.js'), s('../bell.off')), () => fs.renameSync(s('../bell.off'), s('bell.js')));
breaks('ملف زيادة مش متوصل بيوقف البناء', () => fs.writeFileSync(s('x.js'), ''), () => fs.rmSync(s('x.js')));
breaks('غلاف ناقص بيوقف البناء', () => fs.renameSync(path.join(d, 'covers/0.webp'), path.join(d, '0.off')), () => fs.renameSync(path.join(d, '0.off'), path.join(d, 'covers/0.webp')));
let w; breaks('غلطة في الكود بتوقف البناء', () => { w = fs.readFileSync(s('week.js')); fs.appendFileSync(s('week.js'), '\nlet = ;'); }, () => fs.writeFileSync(s('week.js'), w));
run(() => { d = fs.mkdtempSync(path.join(os.tmpdir(), 'yawmy-build-')); fs.cpSync(R, d, { recursive: true, filter: x => !/[\\/](tests|baseline)([\\/]|$)/.test(path.relative(R, x) && '/' + path.relative(R, x)) }); }, () => fs.rmSync(d, { recursive: true, force: true }));
