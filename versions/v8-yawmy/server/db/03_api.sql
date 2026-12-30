-- يومي: الأبواب. كل باب بيرد بـ {ok:true,…} أو {ok:false,code:…}
-- الأبواب شغالة بدور yawmy_api، فشرط «صاحب الصف» ماشي عليها هي كمان

create function app.no(code text, extra json default null) returns json language sql immutable set search_path = '' as
$$ select json_strip_nulls(json_build_object('ok', false, 'code', code, 'info', extra)) $$;

-- القطعة دي مرفوضة ليه؟ فاضي يعني سليمة. d المحتوى نص، وh بصمته محسوبة على الجهاز
create function app.why_bad(k text, p text, d text, h text) returns text language plpgsql stable set search_path = '' as $$
declare t app.chunk_kinds; j json;
begin
  select * into t from app.chunk_kinds where kind = k;
  if not found then return 'kind'; end if;
  if not coalesce(case t.part
       when 'none' then p = ''
       when 'month' then p ~ '^\d{4}-(0[1-9]|1[0-2])$'
       when 'id' then p ~ '^[A-Za-z0-9_-]{1,64}$'
       when 'list' then exists (select 1 from app.chunk_kinds x where x.kind = p and x.part = 'id') end, false) then return 'part'; end if;
  if d is null then return null; end if;
  if octet_length(d) > t.max_bytes then return 'size'; end if;
  if h is distinct from encode(sha256(convert_to(d, 'UTF8')), 'hex') then return 'hash'; end if;
  if not pg_input_is_valid(d, 'json') then return 'json'; end if;
  j := d::json;
  if json_typeof(j) <> t.shape then return 'shape'; end if;
  -- يوم في شهر غير شهره، أو سجل تحت رقم غير رقمه: غلطة في التقسيم
  if t.part = 'month' and exists (select 1 from json_object_keys(j) x where x !~ ('^' || p || '-(0[1-9]|[12]\d|3[01])$')) then return 'day'; end if;
  if t.part = 'id' and (j ->> 'id') is distinct from p then return 'id'; end if;
  return null;
end $$;

-- ───────── أول اتصال: بيعمل الحساب لو جديد ويسجّل الجهاز ─────────
create function api.hello(p_device uuid, p_name text) returns json language plpgsql security definer set search_path = '' as $$
declare u uuid := app.me(); a app.profiles; d app.devices; l app.limits;
begin
  if u is null then return app.no('auth'); end if;
  if p_device is null or p_name is null or char_length(p_name) not between 1 and 60 then return app.no('device'); end if;
  insert into app.profiles (user_id) values (u) on conflict do nothing;
  select * into a from app.profiles where user_id = u for update;
  select * into l from app.limits;
  select * into d from app.devices where user_id = u and device_id = p_device;
  if d.revoked_at is not null then return app.no('revoked'); end if;
  if d.device_id is null then
    if (select count(*) from app.devices where user_id = u and revoked_at is null) >= l.devices then return app.no('devices'); end if;
    insert into app.devices (user_id, device_id, name) values (u, p_device, p_name);
    insert into app.security_events (user_id, kind, device_id) values (u, 'device_added', p_device);
  else
    update app.devices set last_seen_at = now() where user_id = u and device_id = p_device;
  end if;
  return json_build_object('ok', true, 'epoch', a.epoch, 'ver', a.ver, 'schema', a.schema_ver, 'empty', a.ver = 0, 'deleteAt', a.delete_at,
    'terms', l.terms_ver, 'agreed', (select count(distinct kind) = 2 from app.consents where user_id = u and doc_ver >= l.terms_ver),
    'bytes', a.data_bytes, 'maxBytes', l.data_bytes, 'mediaBytes', (select coalesce(sum(bytes), 0) from app.media where user_id = u), 'maxMedia', l.media_bytes);
end $$;

create function api.agree(p_kind text, p_ver int) returns json language plpgsql security definer set search_path = '' as $$
declare u uuid := app.me();
begin
  if u is null then return app.no('auth'); end if;
  if p_kind is null or p_kind not in ('terms', 'sensitive') or p_ver is distinct from (select terms_ver from app.limits) then return app.no('terms'); end if;
  if not exists (select 1 from app.profiles where user_id = u) then return app.no('hello'); end if;
  insert into app.consents (user_id, kind, doc_ver) values (u, p_kind, p_ver) on conflict do nothing;
  return json_build_object('ok', true);
end $$;

-- ───────── هات الجديد ─────────
-- stable: كل الدفعة من لقطة واحدة. الجهاز بيكمّل من next لحد ما more تبقى false، وساعتها بس يطبّق
create function api.pull(p_device uuid, p_epoch uuid, p_since bigint, p_next json default null) returns json
language plpgsql stable security definer set search_path = '' as $$
declare u uuid := app.me(); a app.profiles; d app.devices; r json; n bigint; last json;
  v bigint := coalesce((p_next ->> 'v')::bigint, p_since + 1); -- من غير next: أول قطعة بعد النسخة اللي عند الجهاز
begin
  if u is null then return app.no('auth'); end if;
  select * into a from app.profiles where user_id = u;
  if not found then return app.no('hello'); end if;
  select * into d from app.devices where user_id = u and device_id = p_device;
  if not found then return app.no('hello'); end if;
  if d.revoked_at is not null then return app.no('revoked'); end if;
  if p_epoch is distinct from a.epoch then return app.no('epoch', json_build_object('epoch', a.epoch)); end if;
  if p_since is null or p_since < 0 then return app.no('since'); end if;
  if p_since > a.ver then return app.no('ahead'); end if;
  with c as (
    select kind, part, ver, hash, data, bytes from app.chunks
    where user_id = u and ver >= v and (ver, kind, part) > (v, coalesce(p_next ->> 'k', ''), coalesce(p_next ->> 'p', ''))
    order by ver, kind, part limit 500
  ), w as (select *, sum(bytes) over (order by ver, kind, part) - bytes as before from c), s as (select * from w where before < 2097152)
  select coalesce(json_agg(json_build_object('k', kind, 'p', part, 'v', ver, 'h', hash, 'd', data::text) order by ver, kind, part), '[]'), count(*),
         (select json_build_object('v', ver, 'k', kind, 'p', part) from s order by ver desc, kind desc, part desc limit 1)
    into r, n, last from s;
  return json_build_object('ok', true, 'ver', a.ver, 'schema', a.schema_ver, 'items', r, 'next', last,
    'more', n > 0 and exists (select 1 from app.chunks where user_id = u and ver >= (last ->> 'v')::bigint and (ver, kind, part) > ((last ->> 'v')::bigint, last ->> 'k', last ->> 'p')));
end $$;

-- ───────── خد الجديد: كله أو ولا حاجة ─────────
create function api.push(p_device uuid, p_push uuid, p_epoch uuid, p_base bigint, p_schema int, p_items json) returns json
language plpgsql security definer set search_path = '' as $$
declare u uuid := app.me(); a app.profiles; d app.devices; l app.limits; h text; bad json; n int; uniq int; diff bigint; fresh int; changed int; v bigint;
begin
  if u is null then return app.no('auth'); end if;
  if p_push is null or p_base is null or p_schema is null or p_items is null or json_typeof(p_items) <> 'array' then return app.no('request'); end if;
  -- صف الحساب ده بس اللي بيتقفل. جهازين لنفس الشخص بيدخلوا واحد ورا التاني
  select * into a from app.profiles where user_id = u for update;
  if not found then return app.no('hello'); end if;
  select * into d from app.devices where user_id = u and device_id = p_device;
  if not found then return app.no('hello'); end if;
  if d.revoked_at is not null then return app.no('revoked'); end if;
  h := encode(sha256(convert_to(p_items::text, 'UTF8')), 'hex');
  -- الرد ضاع والدفعة رجعت تاني: نفس الرد القديم
  if d.last_push_id = p_push then
    if d.last_push_hash <> h then return app.no('push_reused'); end if;
    return json_build_object('ok', true, 'ver', d.last_push_ver, 'repeat', true);
  end if;
  if a.delete_at is not null then return app.no('deleting'); end if;
  select * into l from app.limits;
  if (select count(distinct kind) from app.consents where user_id = u and doc_ver >= l.terms_ver) < 2 then return app.no('terms'); end if;
  if p_epoch is distinct from a.epoch then return app.no('epoch', json_build_object('epoch', a.epoch)); end if;
  if p_schema < a.schema_ver then return app.no('old_app'); end if;
  if p_base > a.ver then return app.no('ahead'); end if;
  if p_base < a.ver then return app.no('behind', json_build_object('ver', a.ver)); end if;
  n := json_array_length(p_items);
  if n = 0 or n > l.push_items then return app.no('count'); end if;

  select count(distinct (k, coalesce(p, ''))) into uniq from json_to_recordset(p_items) as x (k text, p text);
  if uniq <> n then return app.no('twice'); end if;
  select json_build_object('k', k, 'p', p, 'why', w) into bad
    from (select k, p, app.why_bad(k, coalesce(p, ''), x.d, x.h) w from json_to_recordset(p_items) as x (k text, p text, d text, h text)) q where w is not null limit 1;
  if bad is not null then return app.no('chunk', bad); end if;

  select coalesce(sum(coalesce(octet_length(x.d), 0) - coalesce(c.bytes, 0)), 0), count(*) filter (where c.kind is null),
         count(*) filter (where c.kind is null or c.data::text is distinct from x.d)
    into diff, fresh, changed
    from json_to_recordset(p_items) as x (k text, p text, d text)
    left join app.chunks c on c.user_id = u and c.kind = x.k and c.part = coalesce(x.p, '');
  if diff > 0 and a.data_bytes + diff > l.data_bytes or a.chunk_count + fresh > l.chunks then return app.no('full'); end if;

  v := a.ver;
  if changed > 0 then
    v := v + 1;
    insert into app.chunks as c (user_id, kind, part, data, ver)
    select u, x.k, coalesce(x.p, ''), x.d::json, v from json_to_recordset(p_items) as x (k text, p text, d text)
    on conflict (user_id, kind, part) do update set data = excluded.data, ver = excluded.ver where c.data::text is distinct from excluded.data::text;
  end if;
  update app.profiles set ver = v, schema_ver = greatest(schema_ver, p_schema), data_bytes = data_bytes + diff, chunk_count = chunk_count + fresh where user_id = u;
  update app.devices set last_seen_at = now(), last_push_id = p_push, last_push_hash = h, last_push_ver = v where user_id = u and device_id = p_device;
  return json_build_object('ok', true, 'ver', v);
end $$;

-- ───────── ارجع لأول يوم كذا ─────────
-- الرجوع نفسه بيتسجل كتعديل جديد، فباقي الأجهزة بتاخده، وينفع يترجع فيه
create function api.restore_day(p_device uuid, p_day date) returns json language plpgsql security definer set search_path = '' as $$
declare u uuid := app.me(); a app.profiles; n int; today date := (now() at time zone 'UTC')::date;
begin
  if u is null then return app.no('auth'); end if;
  select * into a from app.profiles where user_id = u for update;
  if not found or not exists (select 1 from app.devices where user_id = u and device_id = p_device and revoked_at is null) then return app.no('hello'); end if;
  if a.delete_at is not null then return app.no('deleting'); end if;
  if p_day is null or p_day > today or p_day < today - (select history_days from app.limits) then return app.no('day'); end if;
  -- أول نسخة من اليوم ده أو بعده هي شكل القطعة ساعتها. اللي ماتغيرش من ساعتها بيفضل زي ما هو
  update app.chunks c set data = o.data, ver = a.ver + 1
    from (select distinct on (kind, part) kind, part, data from app.chunk_history where user_id = u and day >= p_day order by kind, part, day) o
    where c.user_id = u and c.kind = o.kind and c.part = o.part and c.data::text is distinct from o.data::text;
  get diagnostics n = row_count;
  if n > 0 then
    update app.profiles set ver = ver + 1, data_bytes = (select coalesce(sum(bytes), 0) from app.chunks where user_id = u) where user_id = u;
  end if;
  insert into app.security_events (user_id, kind, device_id) values (u, 'restored', p_device);
  return json_build_object('ok', true, 'changed', n, 'ver', (select ver from app.profiles where user_id = u));
end $$;

-- ───────── الأجهزة ─────────
create function api.devices() returns json language sql stable security definer set search_path = '' as $$
  select case when app.me() is null then app.no('auth') else json_build_object('ok', true, 'items', coalesce((
    select json_agg(json_build_object('id', device_id, 'name', name, 'seen', last_seen_at, 'revoked', revoked_at is not null) order by last_seen_at desc)
    from app.devices where user_id = app.me()), '[]')) end $$;

create function api.revoke_device(p_device uuid) returns json language plpgsql security definer set search_path = '' as $$
declare u uuid := app.me();
begin
  if u is null then return app.no('auth'); end if;
  update app.devices set revoked_at = now() where user_id = u and device_id = p_device and revoked_at is null;
  if not found then return app.no('device'); end if;
  insert into app.security_events (user_id, kind, device_id) values (u, 'device_revoked', p_device);
  return json_build_object('ok', true);
end $$;

-- ───────── الصور: الصف الأول، وبعده الملف، وبعده «جاهز» ─────────
create function api.media_add(p_id text, p_mime text, p_bytes int) returns json language plpgsql security definer set search_path = '' as $$
declare u uuid := app.me(); m app.media; a app.profiles; mx bigint;
begin
  if u is null then return app.no('auth'); end if;
  select * into a from app.profiles where user_id = u for update;
  if not found then return app.no('hello'); end if;
  if a.delete_at is not null then return app.no('deleting'); end if;
  select * into m from app.media where user_id = u and media_id = p_id;
  if found then
    if m.bytes is distinct from p_bytes or m.mime is distinct from p_mime then return app.no('media_reused'); end if;
    update app.media set unused_at = null where user_id = u and media_id = p_id;
    return json_build_object('ok', true, 'path', u || '/' || p_id, 'ready', m.ready);
  end if;
  select media_bytes into mx from app.limits;
  if mx is null then return app.no('media_closed'); end if;
  if (select coalesce(sum(bytes), 0) from app.media where user_id = u) + p_bytes > mx then return app.no('full'); end if;
  begin
    insert into app.media (user_id, media_id, mime, bytes) values (u, p_id, p_mime, p_bytes);
  exception when check_violation or not_null_violation then return app.no('media');
  end;
  return json_build_object('ok', true, 'path', u || '/' || p_id, 'ready', false);
end $$;

create function api.media_ready(p_id text) returns json language plpgsql security definer set search_path = '' as $$
begin
  if app.me() is null then return app.no('auth'); end if;
  update app.media set ready = true where user_id = app.me() and media_id = p_id;
  if not found then return app.no('media'); end if;
  return json_build_object('ok', true);
end $$;

-- مكان ملف جاهز بتاع اللي داخل، عشان البوابة تنزّله
create function api.media_path(p_id text) returns json language plpgsql stable security definer set search_path = '' as $$
declare m app.media;
begin
  if app.me() is null then return app.no('auth'); end if;
  select * into m from app.media where user_id = app.me() and media_id = p_id and ready;
  if not found then return app.no('media'); end if;
  return json_build_object('ok', true, 'path', m.user_id || '/' || m.media_id, 'mime', m.mime);
end $$;

-- الملفات اللي لسه مستخدمة. الباقي بياخد تاريخ، ومايتمسحش غير بعد المهلة
create function api.media_used(p_ids text[]) returns json language plpgsql security definer set search_path = '' as $$
declare u uuid := app.me();
begin
  if u is null then return app.no('auth'); end if;
  if p_ids is null then return app.no('request'); end if;
  update app.media set unused_at = case when media_id = any (p_ids) then null else now() end
    where user_id = u and (unused_at is null) <> (media_id = any (p_ids));
  return json_build_object('ok', true);
end $$;

-- ───────── مسح الحساب ─────────
create function api.ask_delete(p_days int default 7) returns json language plpgsql security definer set search_path = '' as $$
declare u uuid := app.me(); w timestamptz;
begin
  if u is null then return app.no('auth'); end if;
  if p_days is null or p_days not between 0 and 30 then return app.no('day'); end if;
  update app.profiles set delete_at = now() + make_interval(days => p_days) where user_id = u and delete_at is null returning delete_at into w;
  if w is null then return app.no('deleting'); end if;
  insert into app.security_events (user_id, kind) values (u, 'delete_asked');
  return json_build_object('ok', true, 'at', w);
end $$;

create function api.cancel_delete() returns json language plpgsql security definer set search_path = '' as $$
declare u uuid := app.me();
begin
  if u is null then return app.no('auth'); end if;
  update app.profiles set delete_at = null where user_id = u and delete_at is not null;
  if not found then return app.no('not_deleting'); end if;
  insert into app.security_events (user_id, kind) values (u, 'delete_cancelled');
  return json_build_object('ok', true);
end $$;

-- ───────── للصيانة بس، مش متاحين لأي مستخدم ─────────
create function app.clean() returns json language plpgsql set search_path = '' as $$
declare h int; m int; e int; d int := (select history_days from app.limits);
begin
  delete from app.chunk_history where day < (now() at time zone 'UTC')::date - d; get diagnostics h = row_count;
  delete from app.media where unused_at < now() - make_interval(days => d) or (not ready and created_at < now() - interval '2 days'); get diagnostics m = row_count;
  delete from app.security_events where at < now() - interval '180 days'; get diagnostics e = row_count;
  return json_build_object('history', h, 'media', m, 'events', e);
end $$;

-- فحص يومي: أي صف بيطلع هنا معناه إن فيه بيانات مش متسقة
create function app.check_all() returns table (user_id uuid, problem text) language sql stable set search_path = '' as $$
  select c.user_id, 'hash ' || c.kind || '/' || c.part from app.chunks c where c.hash <> encode(sha256(convert_to(coalesce(c.data::text, ''), 'UTF8')), 'hex')
  union all select c.user_id, 'ver ' || c.kind || '/' || c.part from app.chunks c join app.profiles p using (user_id) where c.ver > p.ver
  union all select p.user_id, 'bytes' from app.profiles p where p.data_bytes <> (select coalesce(sum(bytes), 0) from app.chunks c where c.user_id = p.user_id)
  union all select p.user_id, 'count' from app.profiles p where p.chunk_count <> (select count(*) from app.chunks c where c.user_id = p.user_id)
$$;

-- ───────── مين ينادي إيه ─────────
revoke execute on all functions in schema app, api from public;
grant execute on function app.me(), app.no(text, json), app.why_bad(text, text, text, text), app.chunk_guard(), app.chunk_keep(), app.profile_guard(), app.media_gone(), app.media_back() to yawmy_api;
grant usage, create on schema api to yawmy_api;
do $$
declare f regprocedure;
begin
  for f in select p.oid::regprocedure from pg_proc p where p.pronamespace = 'api'::regnamespace loop
    execute format('alter function %s owner to yawmy_api', f);
    execute format('revoke execute on function %s from public, anon', f);
    execute format('grant execute on function %s to authenticated', f);
  end loop;
end $$;
revoke create on schema api from yawmy_api;
grant usage on schema api to authenticated;
