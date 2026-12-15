-- Балы за QR-коды на статуях. Выполните этот файл в Supabase: SQL Editor → Run.

-- Одна статуя даёт одну запись на пользователя, поэтому балы не начислятся дважды.
create table if not exists public.user_points (
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  statue_id text not null,
  points int not null default 10,
  created_at timestamptz not null default now(),
  unique (user_id, statue_id)
);

alter table public.user_points enable row level security;

drop policy if exists "read own points" on public.user_points;
create policy "read own points" on public.user_points
  for select using (auth.uid() = user_id);

drop policy if exists "insert own points" on public.user_points;
create policy "insert own points" on public.user_points
  for insert with check (auth.uid() = user_id);

-- Начисление баллов. Ответ: ok | already | no_auth.
create or replace function public.claim_statue_points(p_statue_id text, p_points int default 10)
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_inserted int;
begin
  if v_uid is null then
    return 'no_auth';
  end if;

  insert into public.user_points (user_id, statue_id, points)
  values (v_uid, p_statue_id, greatest(coalesce(p_points, 0), 0))
  on conflict (user_id, statue_id) do nothing;

  get diagnostics v_inserted = row_count;

  if v_inserted = 0 then
    return 'already';
  end if;

  return 'ok';
end;
$$;

grant execute on function public.claim_statue_points(text, int) to authenticated, anon;

-- Без этих прав PostgREST вернёт ошибку "permission denied for table user_points"
grant select, insert on public.user_points to authenticated;
grant select on public.user_points to anon;
grant usage, select on sequence public.user_points_id_seq to authenticated;
notify pgrst, 'reload schema';
