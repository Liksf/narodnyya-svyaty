-- Балы за QR-коды на статуях. Выполните этот файл в Supabase: SQL Editor → Run.
-- Можно выполнять повторно: чистка данных безопасна.

create table if not exists public.user_points (
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  statue_id text not null,
  points int not null default 10,
  created_at timestamptz not null default now(),
  unique (user_id, statue_id)
);

-- Чистка старых данных: одна статуя даёт один балл один раз.
-- 1. Убрать повторы по одной и той же статуе (оставляем самый ранний запись).
delete from public.user_points a
using public.user_points b
where a.user_id = b.user_id
  and a.statue_id = b.statue_id
  and a.id > b.id;

-- 2. За одну статую — не больше 10 баллов.
update public.user_points set points = 10 where points > 10;

-- 3. Всего у пользователя — не больше 20 баллов (оставляем самые ранние записи).
with running as (
  select id,
         sum(points) over (
           partition by user_id
           order by created_at, id
           rows between unbounded preceding and current row
         ) as total
  from public.user_points
)
delete from public.user_points up
using running r
where up.id = r.id
  and r.total > 20;

create unique index if not exists user_points_user_statue_idx
  on public.user_points (user_id, statue_id);

alter table public.user_points enable row level security;
drop policy if exists "read own points" on public.user_points;
create policy "read own points" on public.user_points
  for select using (auth.uid() = user_id);

-- Прямая вставка из браузера запрещена: баллы начисляет только функция ниже,
-- иначе можно вписать любые баллы и любую статую.
drop policy if exists "insert own points" on public.user_points;
revoke insert, update, delete on public.user_points from authenticated, anon;
grant select on public.user_points to authenticated, anon;

-- Начисление баллов. 10 баллов за статую, всего не больше 20.
-- Ответ: ok | already | limit | bad_statue | no_auth.
create or replace function public.claim_statue_points(p_statue_id text, p_points int default 10)
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_total int := 0;
  v_inserted int := 0;
begin
  if v_uid is null then
    return 'no_auth';
  end if;

  if p_statue_id is null or p_statue_id not in ('kupalle', 'maslenitsa', 'bagach', 'kolyadovshchiki') then
    return 'bad_statue';
  end if;

  if exists (
    select 1 from public.user_points
    where user_id = v_uid and statue_id = p_statue_id
  ) then
    return 'already';
  end if;

  select coalesce(sum(points), 0) into v_total
  from public.user_points
  where user_id = v_uid;

  if v_total >= 20 then
    return 'limit';
  end if;

  insert into public.user_points (user_id, statue_id, points)
  values (v_uid, p_statue_id, least(10, 20 - v_total))
  on conflict (user_id, statue_id) do nothing;

  get diagnostics v_inserted = row_count;

  if v_inserted = 0 then
    return 'already';
  end if;

  return 'ok';
end;
$$;

grant execute on function public.claim_statue_points(text, int) to authenticated, anon;
grant usage, select on sequence public.user_points_id_seq to authenticated;
notify pgrst, 'reload schema';
