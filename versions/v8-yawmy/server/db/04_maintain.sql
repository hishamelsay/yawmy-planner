-- ───────── الصيانة اليومية ───────── للمفتاح السري بس (service_role)، ومفيش مستخدم يقدر يناديها
-- في schema لوحدها (maint) عشان تفضل بعيدة عن أبواب المستخدمين (api). المهمة المجدولة بتنادي البوابة، والبوابة بتنادي دول: تنضيف، ومسح الحسابات اللي ميعادها جه، ومسح ملفاتها من المخزن
create schema maint;
revoke all on schema maint from public;

create function maint.due() returns json language plpgsql security definer set search_path = '' as $$
declare c json := app.clean();
begin
  return json_build_object('ok', true, 'cleaned', c, 'users',
    coalesce((select json_agg(user_id) from (select user_id from app.profiles where delete_at <= now() order by delete_at limit 50) x), '[]'));
end $$;

create function maint.files() returns json language sql stable security definer set search_path = '' as $$
  select json_build_object('ok', true, 'paths', coalesce((select json_agg(path) from (select path from app.file_deletions order by id limit 200) x), '[]')) $$;

create function maint.done(p_paths text[]) returns json language plpgsql security definer set search_path = '' as $$
begin
  delete from app.file_deletions where path = any (p_paths);
  return json_build_object('ok', true);
end $$;

revoke execute on function maint.due(), maint.files(), maint.done(text[]) from public, anon, authenticated;
grant usage on schema maint to service_role;
grant execute on function maint.due(), maint.files(), maint.done(text[]) to service_role;
