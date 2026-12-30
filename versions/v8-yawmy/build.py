"""يجمّع src/ في index.html واحد. عدّل في src وشغّل: python build.py"""
import pathlib, re, sys
R = pathlib.Path(__file__).parent
f = lambda n: (R / "src" / n).read_text(encoding="utf-8").strip()
top = f("top.html").replace("@@ICONS@@", f("icons.html"))
cards = f("cards.html").replace("@@CAL@@", f("cal.html")).replace("@@PIC@@", f("pic.svg"))
V5 = "\n".join(f(n) for n in ["order.js", "month.js", "env.js", "ramadan.js", "quick.js", "fadfada.js", "week.js", "study.js", "year.js", "people.js", "tasks.js", "calendar.js", "work.js", "notes.js", "board.js", "books.js", "lib.js", "gallery.js", "timer.js", "ahwa.js", "health.js", "extra.js", "home.js", "jard.js", "prefs.js", "shita.js", "covers.js", "karneh.js", "mahatat.js", "bell.js", "rama2.js", "lock.js"])
# ملف في src مش داخل في التجميع، أو غلاف كتاب ناقص، بيوقف البناء
me = pathlib.Path(__file__).read_text(encoding="utf-8")
lost = [p.name for p in (R / "src").iterdir() if f'"{p.name}"' not in me]
covers = {p.stem for p in (R / "covers").glob("*.webp")}
lost += [f"covers/{i}.webp" for i in re.findall(r"^(?:const BKS=\[)?\[(\d+),", f("books.js"), re.M) if i not in covers]
if lost:
    sys.exit("ملفات مش داخلة في التجميع أو ناقصة، index.html ما اتغيرش: " + "، ".join(lost))
html = f"""<!DOCTYPE html>
<html lang="ar" dir="rtl" data-theme="night">
<head>
<meta charset="utf-8">
@@CSP@@
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>يومي</title>
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icon-192.png">
<link rel="apple-touch-icon" href="icon-192.png">
<meta name="theme-color" content="#08111A">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@500;600;700;800;900&family=Rakkas&display=swap" rel="stylesheet">
<style>
{f("base.css")}
{f("cards.css")}
{f("natiga.css")}
{f("add.css")}
{f("v5.css")}
{f("v6.css")}
{f("v7.css")}
{f("shita.css")}
{f("profile.css")}
{f("mahatat.css")}
{f("rama.css")}
{f("sky.css")}
{f("phone.css")}
@keyframes ww{{to{{transform:translateX(-60px)}}}}
@media(prefers-reduced-motion:reduce){{*,*::before,*::after{{animation:none!important;transition-duration:.01s!important}}}}
</style>
</head>
<body class="nozina">
{top}
{cards}
{f("pages.html").replace("@@V5PAGES@@", f("v5pages.html").replace("@@MORE@@", ""))}
{f("add.html")}
{f("v5.html")}
<script>
{f("sync.js")}
{f("main.js")}
{f("natiga.js")}
{f("cards.js")}
{f("food.js")}
{f("add.js")}
{V5}
{f("boot.js")}
draw();nudge();setInterval(nudge,600000);
</script>
</body>
</html>
"""
# السكريبتات اللي في الملف ده بس هي اللي تشتغل: أي كود مدسوس في البيانات المتصفح بيرفضه
import base64, hashlib
H = " ".join("'sha256-" + base64.b64encode(hashlib.sha256(x.encode("utf-8")).digest()).decode() + "'" for x in re.findall(r"<script>(.*?)</script>", html, re.S))
html = html.replace("@@CSP@@", f'<meta http-equiv="Content-Security-Policy" content="script-src {H}; worker-src \'self\'; object-src \'none\'; base-uri \'none\'">', 1)
# السكريبت المجمّع يتفحص الأول: لو فيه غلطة، الصفحة القديمة تفضل شغالة
import shutil, subprocess
if shutil.which("node"):
    c = subprocess.run(["node", "--check", "-"], input=max(re.findall(r"<script>(.*?)</script>", html, re.S), key=len), capture_output=True, text=True, encoding="utf-8")
    if c.returncode:
        sys.exit("غلطة في الجافاسكريبت، index.html ما اتغيرش:\n" + c.stderr[:600])
(R / "index.html").write_text(html, encoding="utf-8")
for n in ("sw.js", "manifest.webmanifest", "icon-192.png", "icon-512.png"):
    shutil.copyfile(R / "src" / n, R / n)
print("ok", len(html))
