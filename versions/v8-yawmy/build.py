"""يجمّع src/ في index.html واحد. عدّل في src وشغّل: python build.py
الترتيب مهم: ملف بيستعمل حاجة على طول لازم ييجي بعد الملف اللي بيعرّفها، وفي CSS الأخير بيغلب.
الصفحات بتتجمع من القوالب نفسها: {{المسار}} في أي ملف html بيتبدّل بمحتواه، والبداية من app/index.html"""
import base64, hashlib, pathlib, re, shutil, subprocess, sys
R = pathlib.Path(__file__).parent
SRC = R / "src"
CSS = [
    "ui/base.css", "app/shell.css", "features/today/leaf.css", "features/quick-add/quick.css", "features/today/stations.css", "ui/tools.css",
    "features/today/close-day.css", "app/layout.css", "ui/cards.css", "features/today/frame.css", "ui/sheet.css", "ui/shared-v5.css", "ui/shared-v6.css",
    "features/year/year.css", "features/fadfada/dialog.css", "features/money/envelopes.css", "features/fadfada/phone.css",
    "features/fadfada/record-bar.css", "features/food/cook-card.css", "features/study/study.css", "features/tasks/tasks.css",
    "features/calendar/calendar.css", "features/work/work.css", "features/notes/notes.css", "features/board/board.css", "features/study/sections.css",
    "features/library/library.css", "features/health/health.css", "ui/extras.css", "features/health/cocktail.css", "features/home/building.css",
    "features/home/finish.css", "ui/winter.css", "features/profile/card.css", "features/profile/profile.css", "platform/lock.css", "ui/accent.css",
    "features/profile/favorites.css", "features/profile/stations.css", "features/profile/letters.css", "features/ramadan/ramadan.css", "ui/day-sky.css",
    "features/site/site.css", "ui/phone.css", "ui/reduced-motion.css",
]
JS = [
    "data/sync.js", "ui/format.js", "data/state.js", "data/store.js", "data/governorates.js", "data/seed.js", "data/migrate.js", "data/load.js", "data/save.js",
    "data/records.js", "features/calendar/holidays.js", "features/calendar/prayers.js", "features/today/sayings.js", "features/today/leaf.js",
    "ui/drag.js", "features/today/leaf-tear.js", "features/today/sums.js", "features/health/habits-card.js", "features/money/spend-card.js",
    "features/today/close-day.js", "ui/toast.js", "ui/helpers.js", "app/router.js", "features/notes/day-note.js", "features/home/shop-card.js",
    "features/timer/engine.js", "features/tasks/state.js", "app/search.js", "ui/theme.js", "features/today/cat.js", "ui/motion.js",
    "features/health/mood.js", "features/timer/coffee-scene.js", "features/today/boat.js", "features/health/water.js", "features/health/battery.js",
    "features/money/gam.js", "features/money/pot-card.js", "features/money/goal.js", "features/week/chart-card.js", "ui/pause-offscreen.js", "ui/fold.js",
    "features/food/dishes.js", "ui/sheet.js", "features/tasks/item-sheet.js", "features/health/sleep.js", "features/health/vitamins.js",
    "features/health/habit-sheet.js", "features/money/spend-sheet.js", "features/money/bills.js", "features/calendar/occasions.js",
    "features/food/cook-card.js", "data/backup.js", "data/tabs.js", "app/arrange.js", "data/migrate-v5.js", "features/money/month.js",
    "features/money/envelopes.js", "features/ramadan/mode.js", "features/quick-add/quick.js", "features/tasks/repeat.js", "features/timer/saved.js",
    "features/today/day-bar.js", "features/fadfada/rules.js", "features/fadfada/voice.js", "features/study/subjects.js", "features/week/verdict.js",
    "ui/copy.js", "app/today-pages.js", "features/study/core.js", "features/study/exams.js", "features/study/today.js", "features/study/notebooks.js",
    "features/study/courses-books.js", "features/study/week.js", "features/study/fadfada.js", "features/year/year.js", "features/food/week-menu.js",
    "features/people/messages.js", "features/people/who.js", "features/people/debts.js", "features/people/noqta.js", "features/people/duties.js", "features/people/page.js",
    "features/bell/sources.js", "features/tasks/page.js", "features/tasks/new-task.js", "features/calendar/page.js", "features/work/work.js",
    "features/study/plan.js", "features/notes/core.js", "data/media.js", "features/notes/clean.js", "features/notes/shelf.js",
    "features/notes/paper.js", "features/notes/draw.js", "features/notes/events.js", "features/board/core.js", "features/board/draw.js",
    "features/board/bars.js", "features/board/add.js", "features/board/pointer.js", "features/board/commands.js", "features/board/dialogs.js",
    "features/board/export.js", "features/library/books-data.js", "features/library/core.js", "features/library/cover.js", "features/library/drag.js",
    "features/library/page.js", "features/library/open-book.js", "features/library/book-sheet.js", "features/library/courses.js",
    "features/library/gallery.js", "features/timer/page.js", "features/timer/coffee-menu.js", "features/health/core.js", "features/health/habits.js",
    "features/health/meds.js", "features/health/move.js", "features/health/body.js", "features/health/care.js", "features/health/cocktail.js",
    "features/food/fridge.js", "features/people/person.js", "features/ramadan/owed-days.js", "features/year/harvest.js", "features/year/extras.js", "features/home/building.js",
    "features/money/pots.js", "features/home/shopping.js", "features/home/refresh.js", "features/week/page.js", "features/week/section.js",
    "features/week/day.js", "app/sections.js", "app/first-run.js", "ui/winter.js", "features/profile/covers.js", "features/profile/profile.js",
    "features/profile/settings.js", "data/trash.js", "data/cloud.js", "data/cloud-media.js", "features/account/account.js", "features/site/site.js", "features/profile/favorites.js", "features/profile/stations.js", "features/profile/letters.js",
    "features/bell/bell.js", "features/ramadan/core.js", "features/ramadan/lanterns.js", "features/ramadan/day.js", "features/ramadan/khatma.js",
    "features/ramadan/imsakiya.js", "features/ramadan/mesaharati.js", "features/ramadan/sebha.js", "features/ramadan/zakat.js",
    "features/ramadan/harvest.js", "features/ramadan/prep.js", "features/ramadan/phone-calendar.js", "features/ramadan/bell.js", "platform/lock.js",
    "data/backup-lock.js", "app/boot.js", "app/start.js",
]
ROOT = ["platform/sw.js", "platform/manifest.webmanifest", "platform/icon-192.png", "platform/icon-512.png", "platform/_headers"]
used, lost = set(ROOT), []


def f(n):
    if n in used and not n.startswith("platform/sw"):
        lost.append(n + " (داخل مرتين)")
    used.add(n)
    if not (SRC / n).is_file():
        lost.append(n)
        return ""
    return (SRC / n).read_text(encoding="utf-8").strip()


def page(n):
    return re.sub(r"\{\{([\w/.-]+)\}\}", lambda m: page(m[1]), f(n))


html = page("app/index.html") + "\n"
css, js = "\n".join(map(f, CSS)), "\n".join(map(f, JS))
# غرفة التحكم: صفحة لوحدها (admin.html). قايمة الأقسام جاية من الموقع نفسه عشان ماتختلفش
mods = re.search(r"^const MODS=\[.*?\];\r?$", (SRC / "app/sections.js").read_text(encoding="utf-8"), re.S | re.M)
if not mods:
    sys.exit("مالقيتش قايمة MODS في app/sections.js")
# الشكل والرسومات من ملفات الموقع نفسه، عشان الغرفة تبقى حتة منه
shared = lambda n: re.sub(r"\{\{([\w/.-]+)\}\}", lambda m: shared(m[1]), (SRC / n).read_text(encoding="utf-8").strip())
ADMIN_SITE_CSS = ["ui/base.css", "app/shell.css", "features/today/leaf.css", "app/layout.css", "ui/cards.css", "features/today/frame.css", "ui/shared-v5.css",
                  "ui/shared-v6.css", "ui/accent.css", "ui/day-sky.css", "ui/reduced-motion.css"]
admin = re.sub(r"\{\{site:([\w/.-]+)\}\}", lambda m: shared(m[1]), f("admin/admin.html")) + "\n"
admin_css, admin_js = "\n".join([*map(shared, ADMIN_SITE_CSS), f("admin/admin.css")]), mods[0] + "\n" + f("admin/store.js") + "\n" + f("admin/admin.js")
# ملف في src مش داخل في التجميع، أو غلاف كتاب ناقص، بيوقف البناء
lost += [n for n in ROOT if not (SRC / n).is_file()]
lost += [n for p in SRC.rglob("*") if p.is_file() and p.suffix != ".md" and (n := p.relative_to(SRC).as_posix()) not in used]
covers = {p.stem for p in (R / "covers").glob("*.webp")}
lost += [f"covers/{i}.webp" for i in re.findall(r"^(?:const BKS=\[)?\[(\d+),", js, re.M) if i not in covers]
if lost:
    sys.exit("ملفات مش داخلة في التجميع أو ناقصة، index.html ما اتغيرش: " + "، ".join(lost))
def seal(html, css, js, extra=""):
    """يحط الشكل والكود، ويقفل الصفحة على سكريبتاتها بس"""
    html = html.replace("@@CSS@@", css, 1).replace("@@JS@@", js, 1)
    scripts = re.findall(r"<script>(.*?)</script>", html, re.S)
    H = " ".join("'sha256-" + base64.b64encode(hashlib.sha256(x.encode("utf-8")).digest()).decode() + "'" for x in scripts)
    html = html.replace("@@CSP@@", f'<meta http-equiv="Content-Security-Policy" content="script-src {H}; worker-src \'self\'; object-src \'none\'; base-uri \'none\'{extra}">', 1)
    # السكريبت المجمّع يتفحص الأول: لو فيه غلطة، الصفحة القديمة تفضل شغالة
    if shutil.which("node"):
        c = subprocess.run(["node", "--check", "-"], input=max(scripts, key=len), capture_output=True, text=True, encoding="utf-8")
        if c.returncode:
            sys.exit("غلطة في الجافاسكريبت، الصفحات ما اتغيرتش:\n" + c.stderr[:600])
    return html


html, admin = seal(html, css, js), seal(admin, admin_css, admin_js, "; connect-src 'self'; form-action 'self'")
(R / "index.html").write_text(html, encoding="utf-8")
(R / "admin.html").write_text(admin, encoding="utf-8")
for n in ROOT:
    shutil.copyfile(SRC / n, R / pathlib.PurePosixPath(n).name)
print("ok", len(html), len(admin))
