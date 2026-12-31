-- يومي: غرفة التحكم (صاحب الموقع والأدمنز)، وإعدادات الموقع العامة، وعدّ الزوار.
-- adm: للي داخل بحسابه، وكل باب بيتأكد من دوره الأول. gate: للبوابة بس بالمفتاح السري.
-- الأبواب دي صاحبها اللي بيشغّل الملف (محتاج يقرا auth.users)، ومفيش ولا واحد فيها بيقرا محتوى المستخدمين.
-- أول صاحب للموقع بيتضاف بإيدك مرة واحدة من SQL editor، بعد ما تعمل حسابك من الموقع:
--   insert into app.admins (user_id, role) select id, 'owner' from auth.users where email = 'YOUR-EMAIL';

create schema adm;
create schema gate;
revoke all on schema adm, gate from public;

create table app.site (
  only_row   boolean primary key default true check (only_row),
  config     jsonb not null default '{}' check (jsonb_typeof(config) = 'object' and octet_length(config::text) <= 32768),
  updated_at timestamptz not null default now(),
  last_maintain timestamptz
);
insert into app.site default values;

create table app.admins (
  user_id  uuid primary key references auth.users (id) on delete cascade,
  role     text not null check (role in ('owner', 'manager', 'viewer')),
  added_at timestamptz not null default now()
);

create table app.blocked (
  user_id uuid primary key references auth.users (id) on delete cascade,
  at      timestamptz not null default now()
);

create table app.admin_log (
  id     bigint generated always as identity primary key,
  actor  uuid,
  who    text not null,
  action text not null check (char_length(action) <= 40),
  detail text not null default '' check (char_length(detail) <= 300),
  at     timestamptz not null default now()
);
create index admin_log_at_idx on app.admin_log (at desc);

-- الزائر رقم عشوائي على جهازه. من الـ IP بنخزن بصمة بس
create table app.visitors (
  visitor   uuid primary key,
  first_day date not null,
  last_day  date not null,
  net       text not null,
  mobile    boolean not null default false,
  member    boolean not null default false
);
create index visitors_first_idx on app.visitors (first_day);
create index visitors_net_idx on app.visitors (net, first_day);
create table app.visit_days (
  day     date not null,
  visitor uuid not null references app.visitors on delete cascade,
  primary key (day, visitor)
);
create index visit_days_visitor_idx on app.visit_days (visitor);

create table app.feedback (
  id         bigint generated always as identity primary key,
  user_id    uuid references auth.users (id) on delete cascade,
  visitor    uuid not null,
  net        text not null,
  body       text not null check (char_length(body) between 1 and 1000),
  at         timestamptz not null default now(),
  done       boolean not null default false,
  reply      text check (char_length(reply) <= 1000),
  replied_at timestamptz
);
create index feedback_visitor_idx on app.feedback (visitor, at desc);
create index feedback_user_idx on app.feedback (user_id);
create index feedback_net_idx on app.feedback (net, at);

create table app.polls (
  id       bigint generated always as identity primary key,
  question text not null check (char_length(question) between 3 and 200),
  options  jsonb not null check (jsonb_typeof(options) = 'array' and jsonb_array_length(options) between 2 and 6),
  open     boolean not null default true,
  at       timestamptz not null default now()
);
create unique index polls_one_open on app.polls (open) where open;
create table app.poll_votes (
  poll_id bigint not null references app.polls on delete cascade,
  visitor uuid not null,
  net     text not null,
  choice  int not null check (choice between 0 and 5),
  primary key (poll_id, visitor)
);

-- صحة الموقع: أرقام بالساعة بس، من غير أي حاجة عن صاحب الطلب. ms: خانة زمن الرد
create table app.metrics (
  hour   timestamptz not null,
  op     text not null check (char_length(op) <= 24),
  ms     int not null,
  n      int not null default 0,
  errors int not null default 0,
  primary key (hour, op, ms)
);
-- أخطاء المتصفحات: النص متنضّف في البوابة، ومتجمّع
create table app.client_errors (
  day    date not null,
  msg    text not null check (char_length(msg) between 1 and 160),
  place  text not null default '' check (char_length(place) <= 80),
  mobile boolean not null,
  n      int not null default 1,
  last   timestamptz not null default now(),
  primary key (day, msg, place, mobile)
);

do $$
declare t text;
begin
  foreach t in array array['site', 'admins', 'blocked', 'admin_log', 'visitors', 'visit_days', 'feedback', 'polls', 'poll_votes', 'metrics', 'client_errors'] loop
    execute format('alter table app.%I enable row level security', t);
  end loop;
end $$;

-- الحساب الموقوف كأنه مش داخل، في كل الأبواب وفي قواعد الصفوف
create or replace function app.me() returns uuid language sql stable security definer set search_path = '' as $$
  select u from (select (nullif(current_setting('request.jwt.claims', true), '')::json ->> 'sub')::uuid as u) x
  where not exists (select 1 from app.blocked b where b.user_id = x.u) $$;

create function api.whoami() returns json language sql stable security definer set search_path = '' as $$
  select case when app.me() is null then app.no('auth') else json_build_object('ok', true) end $$;
grant create on schema api to yawmy_api;
alter function api.whoami() owner to yawmy_api;
revoke create on schema api from yawmy_api;
revoke execute on function api.whoami() from public, anon;
grant execute on function api.whoami() to authenticated;

create function app.today() returns date language sql stable set search_path = '' as
$$ select (now() at time zone 'Africa/Cairo')::date $$;

-- دور اللي داخل في الإدارة، أو فاضي
create function app.role() returns text language sql stable set search_path = '' as
$$ select a.role from app.admins a join auth.users u on u.id = a.user_id where a.user_id = app.me() and u.email_confirmed_at is not null $$;

-- level: 1 يشوف، 2 يعدّل الموقع، 3 صاحب الموقع
create function app.can(level int) returns boolean language sql stable set search_path = '' as
$$ select coalesce(case app.role() when 'owner' then 3 when 'manager' then 2 when 'viewer' then 1 end >= level, false) $$;

create function app.log(p_action text, p_detail text) returns void language sql set search_path = '' as $$
  insert into app.admin_log (actor, who, action, detail)
  values (app.me(), coalesce((select email from auth.users where id = app.me()), '?'), p_action, left(coalesce(p_detail, ''), 300)) $$;

-- ───────── غرفة التحكم ─────────
create function adm.me(p_visitor uuid default null) returns json language plpgsql security definer set search_path = '' as $$
begin
  if not app.can(1) then return app.no('admin'); end if;
  -- جهاز الأدمن مايتحسبش زائر
  if p_visitor is not null then delete from app.visitors where visitor = p_visitor; end if;
  return json_build_object('ok', true, 'role', app.role(), 'id', app.me(), 'email', (select email from auth.users where id = app.me()));
end $$;

create function adm.stats() returns json language plpgsql stable security definer set search_path = '' as $$
declare t date := app.today(); r json;
begin
  if not app.can(1) then return app.no('admin'); end if;
  with u as (select id, (created_at at time zone 'Africa/Cairo')::date as d from auth.users
             where email_confirmed_at is not null and id not in (select user_id from app.admins))
  select json_build_object('ok', true, 'today', t,
    'users', json_build_object('total', (select count(*) from u), 'today', (select count(*) from u where d = t),
      'week', (select count(*) from u where d > t - 7), 'month', (select count(*) from u where d > t - 30),
      'active', (select count(distinct user_id) from app.devices where last_seen_at > now() - interval '7 days' and user_id in (select id from u)),
      'blocked', (select count(*) from app.blocked)),
    'visitors', (select json_build_object('total', count(*), 'guests', count(*) filter (where not member), 'members', count(*) filter (where member),
      'today', count(*) filter (where last_day = t), 'newToday', count(*) filter (where first_day = t),
      'mobile', count(*) filter (where mobile), 'nets', count(distinct net), 'returned', count(*) filter (where last_day >= first_day + 7)) from app.visitors),
    'days', (select json_agg(json_build_object('d', g.d,
      'visits', (select count(*) from app.visit_days v where v.day = g.d),
      'fresh', (select count(*) from app.visitors v where v.first_day = g.d),
      'signups', (select count(*) from u where u.d = g.d)) order by g.d)
      from (select t - i as d from generate_series(0, 29) i) g),
    'health', json_build_object('data', (select coalesce(sum(data_bytes), 0) from app.profiles), 'media', (select coalesce(sum(bytes), 0) from app.media),
      'database', pg_database_size(current_database()), 'filesWaiting', (select count(*) from app.file_deletions),
      'deleting', (select count(*) from app.profiles where delete_at is not null), 'maintained', (select last_maintain from app.site)),
    'open', (select count(*) from app.feedback where not done)) into r;
  return r;
end $$;

create function adm.users(p_q text default '', p_offset int default 0, p_limit int default 30) returns json language plpgsql stable security definer set search_path = '' as $$
declare r json; n bigint; q text := '%' || replace(replace(replace(left(coalesce(p_q, ''), 100), '\', '\\'), '%', '\%'), '_', '\_') || '%';
begin
  if not app.can(1) then return app.no('admin'); end if;
  select count(*) into n from auth.users u where u.id not in (select user_id from app.admins)
    and (u.email ilike q or coalesce(u.raw_user_meta_data ->> 'name', '') ilike q);
  select coalesce(json_agg(x), '[]') into r from (
    select u.id, u.email, left(coalesce(u.raw_user_meta_data ->> 'name', ''), 60) as name, u.created_at as joined,
      u.email_confirmed_at is not null as confirmed, greatest(u.last_sign_in_at, (select max(last_seen_at) from app.devices d where d.user_id = u.id)) as seen,
      (select count(*) from app.devices d where d.user_id = u.id and revoked_at is null) as devices,
      coalesce((select data_bytes from app.profiles p where p.user_id = u.id), 0) as data,
      (select coalesce(sum(bytes), 0) from app.media m where m.user_id = u.id) as media,
      (select delete_at from app.profiles p where p.user_id = u.id) as "deleteAt",
      exists (select 1 from app.blocked b where b.user_id = u.id) as blocked
    from auth.users u where u.id not in (select user_id from app.admins)
      and (u.email ilike q or coalesce(u.raw_user_meta_data ->> 'name', '') ilike q)
    order by u.created_at desc, u.id offset greatest(coalesce(p_offset, 0), 0) limit least(greatest(coalesce(p_limit, 30), 1), 1000)) x;
  return json_build_object('ok', true, 'total', n, 'items', r);
end $$;

create function adm.user_block(p_id uuid, p_on boolean) returns json language plpgsql security definer set search_path = '' as $$
declare e text;
begin
  if not app.can(3) then return app.no('admin'); end if;
  select email into e from auth.users where id = p_id;
  if e is null or exists (select 1 from app.admins where user_id = p_id) then return app.no('user'); end if;
  if p_on then insert into app.blocked (user_id) values (p_id) on conflict do nothing;
  else delete from app.blocked where user_id = p_id; end if;
  perform app.log(case when p_on then 'block' else 'unblock' end, e);
  return json_build_object('ok', true);
end $$;

-- المسح بمهلة ٧ أيام زي مسح المستخدم لنفسه، ومعاه إيقاف عشان مايلغيهوش. المهمة اليومية بتكمّل
create function adm.user_delete(p_id uuid, p_on boolean) returns json language plpgsql security definer set search_path = '' as $$
declare e text;
begin
  if not app.can(3) then return app.no('admin'); end if;
  select email into e from auth.users where id = p_id;
  if e is null or exists (select 1 from app.admins where user_id = p_id) then return app.no('user'); end if;
  insert into app.profiles (user_id) values (p_id) on conflict do nothing;
  update app.profiles set delete_at = case when p_on then now() + interval '7 days' end where user_id = p_id;
  if p_on then insert into app.blocked (user_id) values (p_id) on conflict do nothing;
  else delete from app.blocked where user_id = p_id; end if;
  perform app.log(case when p_on then 'delete' else 'undelete' end, e);
  return json_build_object('ok', true);
end $$;

create function adm.admins() returns json language plpgsql stable security definer set search_path = '' as $$
begin
  if not app.can(1) then return app.no('admin'); end if;
  return json_build_object('ok', true, 'items', (select coalesce(json_agg(json_build_object('id', u.id, 'email', u.email,
    'name', left(coalesce(u.raw_user_meta_data ->> 'name', ''), 60), 'role', a.role, 'added', a.added_at, 'seen', u.last_sign_in_at) order by a.added_at), '[]')
    from app.admins a join auth.users u on u.id = a.user_id));
end $$;

create function adm.find(p_email text) returns json language plpgsql stable security definer set search_path = '' as $$
declare x record;
begin
  if not app.can(3) then return app.no('admin'); end if;
  select u.id, u.email_confirmed_at is not null as confirmed, a.role into x
    from auth.users u left join app.admins a on a.user_id = u.id where lower(u.email) = lower(p_email);
  return json_build_object('ok', true, 'id', x.id, 'confirmed', coalesce(x.confirmed, false), 'role', x.role);
end $$;

create function adm.add_admin(p_id uuid, p_role text) returns json language plpgsql security definer set search_path = '' as $$
declare e text;
begin
  if not app.can(3) then return app.no('admin'); end if;
  if p_role is null or p_role not in ('manager', 'viewer') then return app.no('role'); end if;
  -- إيميل ماتأكدش ممكن يكون حد تاني اللي سجّله: مابيبقاش أدمن
  select email into e from auth.users where id = p_id and email_confirmed_at is not null;
  if e is null then return app.no('unconfirmed'); end if;
  insert into app.admins as a (user_id, role) values (p_id, p_role)
    on conflict (user_id) do update set role = excluded.role where a.role <> 'owner';
  if not found then return app.no('owner'); end if;
  delete from app.blocked where user_id = p_id;
  perform app.log('admin_add', e || ' · ' || p_role);
  return json_build_object('ok', true);
end $$;

create function adm.remove_admin(p_id uuid) returns json language plpgsql security definer set search_path = '' as $$
begin
  if not app.can(3) then return app.no('admin'); end if;
  delete from app.admins where user_id = p_id and role <> 'owner';
  if not found then return app.no('owner'); end if;
  perform app.log('admin_remove', (select email from auth.users where id = p_id));
  return json_build_object('ok', true);
end $$;

create function adm.settings() returns json language plpgsql stable security definer set search_path = '' as $$
begin
  if not app.can(1) then return app.no('admin'); end if;
  return json_build_object('ok', true, 'config', (select config from app.site), 'updated', (select updated_at from app.site),
    'limits', (select json_build_object('data', data_bytes, 'media', media_bytes, 'devices', devices, 'history', history_days) from app.limits));
end $$;

-- p_seen: آخر تعديل شافه. لو حد تاني غيّر بعده مابنكتبش فوقه
create function adm.save(p_config jsonb, p_seen timestamptz, p_note text default '') returns json language plpgsql security definer set search_path = '' as $$
declare w timestamptz := clock_timestamp();
begin
  if not app.can(2) then return app.no('admin'); end if;
  if p_config is null or jsonb_typeof(p_config) <> 'object' or octet_length(p_config::text) > 32768 then return app.no('config'); end if;
  update app.site set config = p_config, updated_at = w where updated_at = p_seen;
  if not found then return app.no('stale'); end if;
  perform app.log('settings', p_note);
  return json_build_object('ok', true, 'updated', w);
end $$;

-- الأرقام بيكتبها صاحب الموقع. media فاضي: رفع الصور مقفول
create function adm.limits(p_data bigint, p_media bigint, p_devices int) returns json language plpgsql security definer set search_path = '' as $$
begin
  if not app.can(3) then return app.no('admin'); end if;
  if p_data is null or p_data not between 1 and 1073741824 or p_devices is null or p_devices not between 1 and 1000
     or (p_media is not null and p_media not between 1 and 107374182400) then return app.no('limit'); end if;
  update app.limits set data_bytes = p_data, media_bytes = p_media, devices = p_devices;
  perform app.log('limits', format('data %s · media %s · devices %s', p_data, coalesce(p_media::text, 'off'), p_devices));
  return json_build_object('ok', true);
end $$;

create function adm.log() returns json language plpgsql stable security definer set search_path = '' as $$
begin
  if not app.can(1) then return app.no('admin'); end if;
  return json_build_object('ok', true, 'items', (select coalesce(json_agg(json_build_object('who', who, 'action', action, 'detail', detail, 'at', at) order by id desc), '[]')
    from (select * from app.admin_log order by id desc limit 200) x));
end $$;

create function adm.feedback() returns json language plpgsql stable security definer set search_path = '' as $$
begin
  if not app.can(1) then return app.no('admin'); end if;
  return json_build_object('ok', true, 'items', (select coalesce(json_agg(json_build_object('id', f.id, 'body', f.body, 'at', f.at, 'done', f.done, 'reply', f.reply,
      'email', u.email) order by f.done, f.id desc), '[]')
    from (select * from app.feedback order by done, id desc limit 200) f left join auth.users u on u.id = f.user_id));
end $$;

create function adm.feedback_set(p_id bigint, p_reply text default null, p_done boolean default null) returns json language plpgsql security definer set search_path = '' as $$
begin
  if not app.can(2) then return app.no('admin'); end if;
  if char_length(coalesce(p_reply, '')) > 1000 then return app.no('long'); end if;
  update app.feedback set done = coalesce(p_done, done), reply = coalesce(nullif(btrim(p_reply), ''), reply),
    replied_at = case when nullif(btrim(p_reply), '') is null then replied_at else now() end where id = p_id;
  if not found then return app.no('feedback'); end if;
  perform app.log('feedback', '#' || p_id);
  return json_build_object('ok', true);
end $$;

create function adm.polls() returns json language plpgsql stable security definer set search_path = '' as $$
begin
  if not app.can(1) then return app.no('admin'); end if;
  return json_build_object('ok', true, 'items', (select coalesce(json_agg(json_build_object('id', p.id, 'question', p.question, 'options', p.options, 'open', p.open, 'at', p.at,
      'votes', (select json_agg((select count(*) from app.poll_votes v where v.poll_id = p.id and v.choice = i) order by i) from generate_series(0, jsonb_array_length(p.options) - 1) i)) order by p.id desc), '[]')
    from (select * from app.polls order by id desc limit 20) p));
end $$;

create function adm.poll_new(p_question text, p_options jsonb) returns json language plpgsql security definer set search_path = '' as $$
begin
  if not app.can(2) then return app.no('admin'); end if;
  if p_question is null or char_length(btrim(p_question)) not between 3 and 200 or p_options is null or jsonb_typeof(p_options) <> 'array' then return app.no('poll'); end if;
  if jsonb_array_length(p_options) not between 2 and 6
     or exists (select 1 from jsonb_array_elements(p_options) o where jsonb_typeof(o) <> 'string' or char_length(btrim(o #>> '{}')) not between 1 and 80) then return app.no('poll'); end if;
  update app.polls set open = false where open;
  insert into app.polls (question, options) values (btrim(p_question), p_options);
  perform app.log('poll_new', btrim(p_question));
  return json_build_object('ok', true);
end $$;

create function adm.poll_close(p_id bigint) returns json language plpgsql security definer set search_path = '' as $$
begin
  if not app.can(2) then return app.no('admin'); end if;
  update app.polls set open = false where id = p_id and open;
  if not found then return app.no('poll'); end if;
  perform app.log('poll_close', '#' || p_id);
  return json_build_object('ok', true);
end $$;

create function adm.exported(p_what text) returns json language plpgsql security definer set search_path = '' as $$
begin
  if not app.can(1) then return app.no('admin'); end if;
  perform app.log('export', left(p_what, 40));
  return json_build_object('ok', true);
end $$;

-- p_hours: ٢٤ (بالساعة) أو ١٦٨ (كل ٦ ساعات). p95 = حد الخانة اللي تحتها ٩٥٪ من الطلبات
create function adm.health(p_hours int default 24) returns json language plpgsql stable security definer set search_path = '' as $$
declare h int := case when p_hours = 168 then 168 else 24 end; step interval; till timestamptz; since timestamptz; r json;
begin
  if not app.can(1) then return app.no('admin'); end if;
  step := case when h = 24 then interval '1 hour' else interval '6 hours' end;
  till := date_trunc('hour', now()) + interval '1 hour';
  since := till - h * interval '1 hour';
  with cur as (select * from app.metrics where hour >= since),
  slot as (select since + i * step as t from generate_series(0, h / (extract(epoch from step)::int / 3600) - 1) i),
  p95 as (
    select slot.t, (select ms from (select ms, sum(n) over (order by ms) as run, sum(n) over () as total from cur where cur.hour >= slot.t and cur.hour < slot.t + step) x
      where run >= total * 0.95 order by ms limit 1) as ms from slot)
  select json_build_object('ok', true, 'hours', h,
    'series', (select json_agg(json_build_object('t', s.t,
        'n', (select coalesce(sum(n), 0) from cur where cur.hour >= s.t and cur.hour < s.t + step),
        'errors', (select coalesce(sum(errors), 0) from cur where cur.hour >= s.t and cur.hour < s.t + step),
        'p95', coalesce(s.ms, 0)) order by s.t) from p95 s),
    'total', (select json_build_object('n', coalesce(sum(n), 0), 'errors', coalesce(sum(errors), 0)) from cur),
    'before', (select json_build_object('n', coalesce(sum(n), 0), 'errors', coalesce(sum(errors), 0)) from app.metrics where hour >= since - h * interval '1 hour' and hour < since),
    'p95', coalesce((select ms from (select ms, sum(n) over (order by ms) as run, sum(n) over () as total from cur) x where run >= total * 0.95 order by ms limit 1), 0),
    'ops', (select coalesce(json_agg(o order by o.p95 desc, o.n desc), '[]') from (
        select op, sum(n) as n, sum(errors) as errors,
          (select ms from (select ms, sum(n) over (order by ms) as run, sum(n) over () as total from cur c2 where c2.op = c.op) x where run >= total * 0.95 order by ms limit 1) as p95
        from cur c group by op) o),
    'clientTotal', (select coalesce(sum(n), 0) from app.client_errors where last >= since),
    'client', (select coalesce(json_agg(e), '[]') from (select msg, place, mobile, sum(n) as n, max(last) as last from app.client_errors where last >= since
        group by msg, place, mobile order by sum(n) desc, max(last) desc limit 30) e)) into r;
  return r;
end $$;

-- ───────── للبوابة بس ─────────
create function gate.metric(p_op text, p_ms int, p_error boolean) returns json language plpgsql security definer set search_path = '' as $$
begin
  insert into app.metrics as m (hour, op, ms, n, errors) values (date_trunc('hour', now()), left(p_op, 24), p_ms, 1, case when p_error then 1 else 0 end)
    on conflict (hour, op, ms) do update set n = m.n + 1, errors = m.errors + excluded.errors;
  return json_build_object('ok', true);
end $$;

-- حد ٣٠٠ نوع غلطة في اليوم، عشان محدش يملا الداتابيز. اللي متسجل قبل كده بيتعد عادي
create function gate.client_error(p_msg text, p_place text, p_mobile boolean) returns json language plpgsql security definer set search_path = '' as $$
declare t date := app.today();
begin
  if p_msg is null or char_length(p_msg) not between 1 and 160 then return app.no('text'); end if;
  update app.client_errors set n = least(n + 1, 1000000), last = now() where day = t and msg = p_msg and place = left(coalesce(p_place, ''), 80) and mobile = coalesce(p_mobile, false);
  if not found and (select count(*) from app.client_errors where day = t) < 300 then
    insert into app.client_errors (day, msg, place, mobile) values (t, p_msg, left(coalesce(p_place, ''), 80), coalesce(p_mobile, false)) on conflict do nothing;
  end if;
  return json_build_object('ok', true);
end $$;

-- إعدادات الموقع، ولو معاه رقم زائر بنسجّل الزيارة
create function gate.site(p_visitor uuid, p_net text, p_mobile boolean, p_member boolean, p_count boolean) returns json language plpgsql security definer set search_path = '' as $$
declare t date := app.today(); p app.polls; mine json;
begin
  if p_count and p_visitor is not null then
    update app.visitors set last_day = t, net = p_net, member = member or p_member where visitor = p_visitor;
    -- حد للأرقام الجديدة من نفس الشبكة في اليوم، عشان محدش ينفخ العداد
    if not found and (select count(*) from app.visitors where net = p_net and first_day = t) < 500 then
      insert into app.visitors (visitor, first_day, last_day, net, mobile, member) values (p_visitor, t, t, p_net, coalesce(p_mobile, false), coalesce(p_member, false)) on conflict do nothing;
    end if;
    insert into app.visit_days (day, visitor) select t, visitor from app.visitors where visitor = p_visitor on conflict do nothing;
  end if;
  select * into p from app.polls where open;
  select coalesce(json_agg(json_build_object('id', id, 'body', body, 'reply', reply, 'at', replied_at) order by id desc), '[]') into mine
    from (select * from app.feedback where visitor = p_visitor and reply is not null order by id desc limit 5) x;
  return json_build_object('ok', true, 'config', (select config from app.site), 'replies', mine,
    'poll', case when p.id is null then null else json_build_object('id', p.id, 'question', p.question, 'options', p.options,
      'voted', exists (select 1 from app.poll_votes where poll_id = p.id and visitor = p_visitor)) end);
end $$;

create function gate.feedback(p_visitor uuid, p_user uuid, p_net text, p_body text) returns json language plpgsql security definer set search_path = '' as $$
begin
  if p_visitor is null or p_body is null or char_length(btrim(p_body)) not between 1 and 1000 then return app.no('text'); end if;
  if (select count(*) from app.feedback where visitor = p_visitor and at > now() - interval '1 day') >= 5
     or (select count(*) from app.feedback where net = p_net and at > now() - interval '1 day') >= 30 then return app.no('slow'); end if;
  insert into app.feedback (user_id, visitor, net, body) values ((select id from auth.users where id = p_user), p_visitor, p_net, btrim(p_body));
  return json_build_object('ok', true);
end $$;

create function gate.vote(p_visitor uuid, p_net text, p_poll bigint, p_choice int) returns json language plpgsql security definer set search_path = '' as $$
declare p app.polls;
begin
  select * into p from app.polls where id = p_poll and open;
  if p.id is null or p_visitor is null or p_choice is null or p_choice < 0 or p_choice >= jsonb_array_length(p.options) then return app.no('poll'); end if;
  if (select count(*) from app.poll_votes where poll_id = p.id and net = p_net) >= 50 then return app.no('slow'); end if;
  insert into app.poll_votes (poll_id, visitor, net, choice) values (p.id, p_visitor, p_net, p_choice) on conflict do nothing;
  return json_build_object('ok', true);
end $$;

-- الصيانة اليومية: بتسجّل إمتى اشتغلت، وبتنضّف الزيارات القديمة
create or replace function maint.due() returns json language plpgsql security definer set search_path = '' as $$
declare c json := app.clean();
begin
  delete from app.visit_days where day < app.today() - 400;
  delete from app.metrics where hour < now() - interval '30 days';
  delete from app.client_errors where day < app.today() - 30;
  delete from app.admin_log where at < now() - interval '365 days';
  delete from app.feedback where done and at < now() - interval '180 days';
  update app.site set last_maintain = now();
  return json_build_object('ok', true, 'cleaned', c, 'users',
    coalesce((select json_agg(user_id) from (select user_id from app.profiles where delete_at <= now() order by delete_at limit 50) x), '[]'));
end $$;

-- ───────── مين ينادي إيه ─────────
revoke execute on all functions in schema adm, gate from public, anon, authenticated;
revoke execute on function app.today(), app.role(), app.can(int), app.log(text, text) from public;
grant usage on schema adm to authenticated;
grant execute on all functions in schema adm to authenticated;
grant usage on schema gate to service_role;
grant execute on all functions in schema gate to service_role;
