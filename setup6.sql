-- Lets the portal save "marked as done" ticks from the to-do list.
alter table public.activity drop constraint if exists activity_kind_check;
alter table public.activity add constraint activity_kind_check
  check (kind in ('L','P','Q','T','W','R','F','D'));
