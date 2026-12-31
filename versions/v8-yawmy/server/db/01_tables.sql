-- يومي: الجداول.
-- app مقفولة على برّه، وapi فيها الأبواب بس. الشرح في docs/database-design.md
-- محتاج Postgres 16 أو أحدث.

create schema app;
create schema api;
revoke all on schema app, api from public;

-- الدور اللي الأبواب بتشتغل بيه. مايقدرش يدخل لوحده، ومايقدرش يعدّي شرط «صاحب الصف»
create role yawmy_api nologin noinherit;
-- على Supabase المستخدم اللي بيشغّل الملف مش superuser: لازم يبقى عضو في الدور علشان ينقل ملكية الأبواب ليه
grant yawmy_api to current_user;

-- مين اللي داخل. الرقم جاي من جلسة الدخول، مش من اللي المتصفح باعته
create function app.me() returns uuid language sql stable set search_path = '' as
$$ select (nullif(current_setting('request.jwt.claims', true), '')::json ->> 'sub')::uuid $$;

-- ───────── حدود عامة، صف واحد ─────────
create table app.limits (
  only_row       boolean primary key default true check (only_row),
  terms_ver      int not null default 1 check (terms_ver > 0),
  data_bytes     bigint not null default 10485760 check (data_bytes > 0),   -- 10 MB لكل مستخدم: أكبر من اللي المتصفح بيشيله أصلًا
  chunks         int not null default 20000 check (chunks > 0),
  devices        int not null default 20 check (devices > 0),
  push_items     int not null default 1000 check (push_items > 0),
  media_bytes    bigint check (media_bytes > 0),                            -- فاضي: رفع الصور مقفول لحد ما الحد يتقرر
  history_days   int not null default 30 check (history_days > 0)
);
insert into app.limits default values;

-- ───────── أنواع البيانات المسموحة ─────────
-- part: month شهر، id رقم السجل، list اسم قايمة، none قطعة واحدة
create table app.chunk_kinds (
  kind       text primary key check (kind ~ '^[a-zA-Z]{1,16}$'),
  part       text not null check (part in ('month', 'id', 'list', 'none')),
  shape      text not null check (shape in ('object', 'array')),
  max_bytes  int  not null check (max_bytes between 1 and 2097152),
  sensitive  boolean not null,
  label      text not null
);

insert into app.chunk_kinds (kind, part, shape, max_bytes, sensitive, label) values
  ('items',    'month', 'object', 262144, false, 'المهام'),
  ('spend',    'month', 'object', 262144, true,  'المصاريف'),
  ('water',    'month', 'object',  16384, false, 'المية'),
  ('mood',     'month', 'object',  16384, true,  'المود'),
  ('batt',     'month', 'object',  16384, true,  'البطارية'),
  ('sleep',    'month', 'object',  32768, true,  'النوم'),
  ('medsLog',  'month', 'object',  65536, true,  'جرعات الأدوية'),
  ('focus',    'month', 'object',  16384, false, 'التركيز'),
  ('notes',    'month', 'object', 262144, true,  'كلام اليوم'),
  ('move',     'month', 'object',  65536, true,  'الحركة'),
  ('study',    'month', 'object',  65536, false, 'المذاكرة'),
  ('plan',     'month', 'object',  65536, false, 'منيو الأكل'),
  ('words',    'month', 'object',  32768, true,  'كلمة اليوم'),
  ('pages',    'id',    'object', 1048576, true, 'الملاحظات'),
  ('boards',   'id',    'object', 1048576, true, 'اللوحات'),
  ('books',    'id',    'object', 262144, false, 'المكتبة'),
  ('habits',   'id',    'object', 131072, false, 'العادات'),
  ('order',    'list',  'array',  262144, false, 'ترتيب القوايم'),
  ('later',    'none',  'array',  262144, false, 'مهام من غير يوم'),
  ('bills',    'none',  'array',  262144, true,  'الفواتير'),
  ('income',   'none',  'array',  262144, true,  'الدخل'),
  ('debts',    'none',  'array',  262144, true,  'الديون'),
  ('noqta',    'none',  'array',  262144, true,  'النقطة'),
  ('gams',     'none',  'array',  131072, true,  'الجمعيات'),
  ('pot',      'none',  'object',  65536, true,  'الحصالة'),
  ('pots',     'none',  'array',  131072, true,  'الحصالات'),
  ('env',      'none',  'array',  131072, true,  'الظروف'),
  ('envMv',    'none',  'object', 131072, true,  'نقل الظروف'),
  ('meds',     'none',  'array',  131072, true,  'الأدوية'),
  ('care',     'none',  'object', 262144, true,  'العناية'),
  ('body',     'none',  'object', 262144, true,  'قياسات الجسم'),
  ('visits',   'none',  'array',  262144, true,  'الزيارات'),
  ('mvP',      'none',  'object',  16384, true,  'خطة الحركة'),
  ('subj',     'none',  'array',  524288, false, 'المواد'),
  ('kash',     'none',  'array',   65536, false, 'الكشاكيل'),
  ('jobs',     'none',  'array',  262144, false, 'الشغل'),
  ('duty',     'none',  'array',  131072, false, 'الواجب'),
  ('hand',     'none',  'array',  131072, false, 'التسليمات'),
  ('shop',     'none',  'array',  262144, false, 'طلبات البيت'),
  ('foods',    'none',  'array',  262144, false, 'الأكلات'),
  ('ppl',      'none',  'object', 262144, true,  'الناس'),
  ('dates',    'none',  'array',  131072, true,  'المناسبات'),
  ('rama',     'none',  'object', 131072, false, 'رمضان'),
  ('goal',     'none',  'object', 131072, true,  'الهدف'),
  ('miles',    'none',  'array',  262144, true,  'المحطات'),
  ('lets',     'none',  'array',  524288, true,  'الرسايل'),
  ('weekNote', 'none',  'object', 262144, true,  'كلام الأسبوع'),
  ('tlog',     'none',  'array', 1048576, false, 'سجل التايمر'),
  ('settings', 'none',  'object', 131072, false, 'الإعدادات');

-- ───────── الحساب ─────────
create table app.profiles (
  user_id     uuid primary key references auth.users (id) on delete cascade,
  epoch       uuid not null default gen_random_uuid(),  -- بيتغير لو رجّعنا السيرفر من نسخة احتياطية، فالأجهزة تعرف
  ver         bigint not null default 0 check (ver >= 0),
  schema_ver  int not null default 1 check (schema_ver > 0),
  data_bytes  bigint not null default 0 check (data_bytes >= 0),
  chunk_count int not null default 0 check (chunk_count >= 0),
  created_at  timestamptz not null default now(),
  delete_at   timestamptz
);
create index profiles_delete_idx on app.profiles (delete_at) where delete_at is not null;

create table app.devices (
  user_id        uuid not null references app.profiles on delete cascade,
  device_id      uuid not null,
  name           text not null check (char_length(name) between 1 and 60),
  created_at     timestamptz not null default now(),
  last_seen_at   timestamptz not null default now(),
  last_push_id   uuid,
  last_push_hash text,
  last_push_ver  bigint,
  revoked_at     timestamptz,
  primary key (user_id, device_id),
  check ((last_push_id is null) = (last_push_ver is null) and (last_push_id is null) = (last_push_hash is null))
);

-- ───────── البيانات ─────────
create table app.chunks (
  user_id    uuid not null references app.profiles on delete cascade,
  kind       text not null references app.chunk_kinds,
  part       text not null default '' check (char_length(part) <= 64),
  data       json,                       -- json مش jsonb: بيرجّع اللي اتبعت حرف بحرف
  hash       text not null,              -- بصمة المحتوى، القاعدة هي اللي بتحسبها
  bytes      int  not null,
  ver        bigint not null check (ver > 0),
  updated_at timestamptz not null default now(),
  primary key (user_id, kind, part)
);
create index chunks_pull_idx on app.chunks (user_id, ver, kind, part);
create index chunks_kind_idx on app.chunks (kind);

create table app.chunk_history (
  user_id uuid not null references app.profiles on delete cascade,
  kind    text not null,
  part    text not null,
  day     date not null,
  data    json,                          -- شكلها قبل أول تعديل في اليوم. فاضي: ماكانتش موجودة
  ver     bigint not null,
  primary key (user_id, kind, part, day)
);
create index chunk_history_day_idx on app.chunk_history (day);

-- ───────── الصور والتسجيلات ─────────
create table app.media (
  user_id    uuid not null references app.profiles on delete cascade,
  media_id   text not null check (media_id ~ '^[A-Za-z0-9_-]{1,64}$'),
  mime       text not null check (char_length(mime) <= 100 and mime ~ '^[a-z]+/[a-z0-9.+-]+$' and mime not in ('text/html', 'image/svg+xml', 'application/xhtml+xml', 'text/javascript', 'application/javascript')),
  bytes      int  not null check (bytes between 1 and 26214400),
  ready      boolean not null default false,
  created_at timestamptz not null default now(),
  unused_at  timestamptz,
  primary key (user_id, media_id)
);
create index media_unused_idx on app.media (unused_at) where unused_at is not null;
create index media_stuck_idx on app.media (created_at) where not ready;

-- الملف نفسه في مخزن الصور، فمسح الصف مابيمسحوش. الطابور ده بيضمن إنه يتمسح
create table app.file_deletions (
  id        bigint generated always as identity primary key,
  path      text not null unique,
  queued_at timestamptz not null default now()
);

-- ───────── الموافقات وسجل الأمان ─────────
create table app.consents (
  user_id     uuid not null references app.profiles on delete cascade,
  kind        text not null check (kind in ('terms', 'sensitive')),
  doc_ver     int  not null check (doc_ver > 0),
  accepted_at timestamptz not null default now(),
  primary key (user_id, kind, doc_ver)
);

create table app.security_events (
  id        bigint generated always as identity primary key,
  user_id   uuid not null references app.profiles on delete cascade,
  kind      text not null check (kind in ('device_added', 'device_revoked', 'restored', 'delete_asked', 'delete_cancelled')),
  device_id uuid,
  at        timestamptz not null default now()
);
create index security_events_user_idx on app.security_events (user_id, at desc);
create index security_events_at_idx on app.security_events (at);
