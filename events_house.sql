-- Номер домика, где проходит мастер-класс на вячорках.
alter table events add column if not exists house_number integer;

-- Если уже есть старые мероприятия без номера домика, сначала заполните их, например:
-- update events set house_number = 1 where house_number is null;

-- Номер домика обязателен и только от 1 до 7.
alter table events drop constraint if exists events_house_number_check;
alter table events alter column house_number set not null;
alter table events add constraint events_house_number_check
  check (house_number between 1 and 7);

-- Модератор может менять мероприятия, в том числе номер домика.
drop policy if exists "events_house_update_moderator" on events;
create policy "events_house_update_moderator" on events
  for update to authenticated
  using (
    exists (
      select 1 from user_roles r
      where r.user_id = auth.uid() and r.role = 'moderator'
    )
  )
  with check (
    exists (
      select 1 from user_roles r
      where r.user_id = auth.uid() and r.role = 'moderator'
    )
  );
