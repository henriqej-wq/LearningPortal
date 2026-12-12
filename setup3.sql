-- Third setup script: warm-ups and test reviews, routine and rewards, tests, school grades.
-- Replace PARENT_EMAIL with your own value before running.
alter table public.activity drop constraint if exists activity_kind_check;
alter table public.activity add constraint activity_kind_check check (kind in ('L','P','Q','T','W','R'));
create table public.settings (key text primary key, value jsonb not null default '{}'::jsonb, updated_at timestamptz not null default now());
create table public.tests (id uuid primary key default gen_random_uuid(), title text not null check (char_length(title) <= 80), test_date date not null, topics jsonb not null default '[]'::jsonb, created_at timestamptz not null default now());
create table public.grades (id uuid primary key default gen_random_uuid(), subject text not null check (char_length(subject) <= 60), label text check (char_length(label) <= 80), grade numeric not null check (grade between 0 and 100), graded_on date not null, created_at timestamptz not null default now());
alter table public.settings enable row level security;
alter table public.tests enable row level security;
alter table public.grades enable row level security;
grant select on public.settings, public.tests to anon, authenticated;
grant insert, update, delete on public.settings, public.tests to authenticated;
grant select, insert, update, delete on public.grades to authenticated;
create policy "anyone reads settings" on public.settings for select to anon, authenticated using (true);
create policy "parent edits settings" on public.settings for all to authenticated using ((auth.jwt() ->> 'email') = 'PARENT_EMAIL') with check ((auth.jwt() ->> 'email') = 'PARENT_EMAIL');
create policy "anyone reads tests" on public.tests for select to anon, authenticated using (true);
create policy "parent edits tests" on public.tests for all to authenticated using ((auth.jwt() ->> 'email') = 'PARENT_EMAIL') with check ((auth.jwt() ->> 'email') = 'PARENT_EMAIL');
create policy "parent manages grades" on public.grades for all to authenticated using ((auth.jwt() ->> 'email') = 'PARENT_EMAIL') with check ((auth.jwt() ->> 'email') = 'PARENT_EMAIL');
