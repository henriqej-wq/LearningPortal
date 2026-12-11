-- One-time database setup. Run in the Supabase SQL editor.
-- Replace PARENT_EMAIL and DEVICE_CODE with your own values before running.
create table public.devices (code text primary key, label text);
create table public.activity (
  id text primary key,
  device text not null,
  topic text not null,
  kind text not null check (kind in ('L','P','Q','T')),
  started_at timestamptz not null,
  secs int not null default 0 check (secs between 0 and 14400),
  attempted int,
  correct int,
  rushed int,
  body text check (char_length(body) <= 600),
  created_at timestamptz not null default now()
);
alter table public.devices enable row level security;
alter table public.activity enable row level security;
create function public.valid_device(c text) returns boolean
language sql security definer set search_path = public stable
as $$ select exists (select 1 from devices where code = c) $$;
grant insert on public.activity to anon, authenticated;
grant select on public.activity to authenticated;
create policy "device adds activity" on public.activity for insert to anon, authenticated with check (public.valid_device(device));
create policy "parent reads activity" on public.activity for select to authenticated using ((auth.jwt() ->> 'email') = 'PARENT_EMAIL');
insert into public.devices (code, label) values ('DEVICE_CODE', 'iPad');
