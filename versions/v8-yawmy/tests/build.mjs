// البناء: مطابق للي مرفوع، وبيقف لو ملف ناقص أو فيه غلطة. كله على نسخة مؤقتة
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { suite, HERE, TMP } from './lib.mjs';
const { test, run } = suite('build'), R = path.dirname(HERE); let d;
const make = () => { const r = spawnSync('python', ['build.py'], { cwd: d, encoding: 'utf8', env: { ...process.env, PYTHONIOENCODING: 'utf-8' } }); return { code: r.status, out: r.stdout + r.stderr }; }, idx = () => fs.readFileSync(path.join(d, 'index.html'), 'utf8');
test('الملفات المولّدة هي نفس ناتج src', () => { const r = make(); assert.equal(r.code, 0, r.out); for (const f of ['index.html', 'sw.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png']) assert.ok(fs.readFileSync(path.join(d, f)).equals(fs.readFileSync(path.join(R, f))), 'شغّل build.py: ' + f); });
const breaks = (n, f, back) => test(n, () => { const h = idx(); f(); const r = make(); back(); assert.notEqual(r.code, 0); assert.equal(idx(), h, 'الصفحة القديمة لازم تفضل'); });
const s = f => path.join(d, 'src', f);
breaks('ملف ناقص بيوقف البناء', () => fs.renameSync(s('features/bell/bell.js'), s('../bell.off')), () => fs.renameSync(s('../bell.off'), s('features/bell/bell.js')));
breaks('ملف زيادة مش متوصل بيوقف البناء', () => fs.writeFileSync(s('features/x.js'), ''), () => fs.rmSync(s('features/x.js')));
breaks('غلاف ناقص بيوقف البناء', () => fs.renameSync(path.join(d, 'covers/0.webp'), path.join(d, '0.off')), () => fs.renameSync(path.join(d, '0.off'), path.join(d, 'covers/0.webp')));
test('مفيش تخزين غير من باب البيانات', () => {
  const src = path.join(R, 'src'), DOOR = ['data/store.js', 'data/media.js', 'admin/store.js', 'platform/lock-early.html'], bad = []; // lock-early بيشتغل قبل أي كود، عشان الصفحة ماتبانش وهي مقفولة
  for (const f of fs.readdirSync(src, { recursive: true }).map(x => x.replaceAll('\\', '/')).filter(x => /\.(js|html)$/.test(x))) {
    const t = fs.readFileSync(path.join(src, f), 'utf8');
    if (!DOOR.includes(f) && /localStorage\s*[.[]|sessionStorage\s*[.[]|indexedDB\s*\./.test(t)) bad.push(f + ': بيكلّم التخزين مباشرة');
    if (!f.startsWith('data/') && /(?<!const |let |[\w.$])S=(?!=)|JSON\.stringify\(S\)/.test(t)) bad.push(f + ': بيبدّل البيانات كلها أو بينسخها من برّه data');
  }
  assert.deepEqual(bad, []);
});
let w; breaks('غلطة في الكود بتوقف البناء', () => { w = fs.readFileSync(s('features/week/page.js')); fs.appendFileSync(s('features/week/page.js'), '\nlet = ;'); }, () => fs.writeFileSync(s('features/week/page.js'), w));
run(() => { d = fs.mkdtempSync(path.join(TMP, 'yawmy-build-')); for (const x of fs.readdirSync(R)) if (x !== 'tests') fs.cpSync(path.join(R, x), path.join(d, x), { recursive: true }); }, () => fs.rmSync(d, { recursive: true, force: true }));
