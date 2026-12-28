-- Общая галерея фото из профилей. Выполните в Supabase: SQL Editor → Run.

alter table public.user_reviews enable row level security;

drop policy if exists "read all photos" on public.user_reviews;
create policy "read all photos" on public.user_reviews
  for select using (true);

drop policy if exists "insert own photo" on public.user_reviews;
create policy "insert own photo" on public.user_reviews
  for insert with check (auth.uid() = user_id);

drop policy if exists "delete own photo" on public.user_reviews;
create policy "delete own photo" on public.user_reviews
  for delete using (auth.uid() = user_id);

grant select on public.user_reviews to anon, authenticated;
grant insert, delete on public.user_reviews to authenticated;

do $$
begin
  if exists (select 1 from pg_class where relname = 'user_reviews_id_seq') then
    grant usage, select on sequence public.user_reviews_id_seq to authenticated;
  end if;
end $$;

-- Фото всех пользователей + ник автора (часть email до @). Email не показываем.
create or replace function public.gallery_photos()
returns table (
  id text,
  image_url text,
  author text,
  created_at timestamptz,
  is_mine boolean
)
language sql
security definer
set search_path = public
as $$
  select
    r.id::text,
    r.image_url::text,
    split_part(coalesce(u.email, 'Гость'), '@', 1),
    r.created_at,
    (r.user_id = auth.uid())
  from public.user_reviews r
  left join auth.users u on u.id = r.user_id
  order by r.created_at desc;
$$;

grant execute on function public.gallery_photos() to anon, authenticated;

-- Удалить можно только своё фото.
create or replace function public.delete_my_photo(p_id text)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_deleted int;
begin
  if v_uid is null then
    return false;
  end if;

  delete from public.user_reviews
  where id::text = p_id and user_id = v_uid;

  get diagnostics v_deleted = row_count;
  return v_deleted > 0;
end;
$$;

grant execute on function public.delete_my_photo(text) to authenticated;

notify pgrst, 'reload schema';
