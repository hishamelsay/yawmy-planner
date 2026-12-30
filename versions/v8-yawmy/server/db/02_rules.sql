-- يومي: القواعد اللي القاعدة بتفرضها بنفسها، حتى لو في غلطة في الموقع أو في الأبواب

-- ───────── كل قطعة: بصمة وحجم ورقم بيزيد، ونسخة في التاريخ ─────────
create function app.chunk_guard() returns trigger language plpgsql set search_path = '' as $$
begin
  if tg_op = 'UPDATE' then
    if (new.user_id, new.kind, new.part) is distinct from (old.user_id, old.kind, old.part) then
      raise exception 'chunk_identity' using errcode = 'check_violation';
    end if;
    if new.ver <= old.ver then
      raise exception 'chunk_ver_back' using errcode = 'check_violation';
    end if;
  end if;
  new.bytes := coalesce(octet_length(new.data::text), 0);
  new.hash := encode(sha256(convert_to(coalesce(new.data::text, ''), 'UTF8')), 'hex');
  new.updated_at := now();
  return new;
end $$;
create trigger chunk_guard before insert or update on app.chunks for each row execute function app.chunk_guard();

-- التاريخ بعد الكتابة مش قبلها: مع on conflict القاعدة بتشغّل «قبل الإضافة» حتى لو الصف موجود، فكان بيسجّل «ماكانتش موجودة»
create function app.chunk_keep() returns trigger language plpgsql set search_path = '' as $$
begin
  insert into app.chunk_history (user_id, kind, part, day, data, ver)
  values (new.user_id, new.kind, new.part, (now() at time zone 'UTC')::date,
          case when tg_op = 'UPDATE' then old.data end, case when tg_op = 'UPDATE' then old.ver else 0 end)
  on conflict do nothing;
  return null;
end $$;
create trigger chunk_keep after insert or update on app.chunks for each row execute function app.chunk_keep();

-- رقم النسخة مايرجعش لورا
create function app.profile_guard() returns trigger language plpgsql set search_path = '' as $$
begin
  if new.user_id <> old.user_id or (new.ver < old.ver and new.epoch = old.epoch) then
    raise exception 'profile_ver_back' using errcode = 'check_violation';
  end if;
  return new;
end $$;
create trigger profile_guard before update on app.profiles for each row execute function app.profile_guard();

-- أي ملف صفّه اتمسح، حتى مع مسح الحساب، يدخل طابور المسح
create function app.media_gone() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into app.file_deletions (path) values (old.user_id || '/' || old.media_id) on conflict do nothing;
  return null;
end $$;
create trigger media_gone after delete on app.media for each row execute function app.media_gone();

-- ملف اترفع تاني وهو في الطابور: يخرج منه
create function app.media_back() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  delete from app.file_deletions where path = new.user_id || '/' || new.media_id;
  return null;
end $$;
create trigger media_back after insert on app.media for each row execute function app.media_back();

-- ───────── صاحب الصف بس ─────────
do $$
declare t text;
begin
  foreach t in array array['profiles', 'devices', 'chunks', 'chunk_history', 'media', 'consents', 'security_events'] loop
    execute format('alter table app.%I enable row level security', t);
    execute format('alter table app.%I force row level security', t);
    execute format('create policy owner_only on app.%I for all to yawmy_api using (user_id = (select app.me())) with check (user_id = (select app.me()))', t);
  end loop;
  -- دول مالهمش صاحب: قراية بس للأبواب، والطابور مقفول خالص
  foreach t in array array['limits', 'chunk_kinds', 'file_deletions'] loop
    execute format('alter table app.%I enable row level security', t);
  end loop;
  create policy read_all on app.limits for select to yawmy_api using (true);
  create policy read_all on app.chunk_kinds for select to yawmy_api using (true);
end $$;

-- أقل صلاحية: مفيش مسح، والتاريخ والموافقات والسجل بيتضاف ليهم بس
grant usage on schema app to yawmy_api;
grant select on app.limits, app.chunk_kinds to yawmy_api;
grant select, insert on app.profiles, app.devices, app.chunks, app.chunk_history, app.media, app.consents, app.security_events to yawmy_api;
grant update (ver, schema_ver, data_bytes, chunk_count, delete_at) on app.profiles to yawmy_api;
grant update (name, last_seen_at, last_push_id, last_push_hash, last_push_ver, revoked_at) on app.devices to yawmy_api;
grant update (data, hash, bytes, ver, updated_at) on app.chunks to yawmy_api;
grant update (ready, unused_at) on app.media to yawmy_api;
