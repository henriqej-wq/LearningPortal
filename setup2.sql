-- Second setup script: assigned chapters, topic requests and syllabus screenshots.
-- Replace PARENT_EMAIL with your own value before running.
create table public.assignments (
  topic text primary key,
  assigned boolean not null default true,
  due date,
  updated_at timestamptz not null default now()
);
create table public.topic_requests (
  id uuid primary key default gen_random_uuid(),
  subject text not null check (char_length(subject) <= 60),
  topic text not null check (char_length(topic) <= 300),
  notes text check (char_length(notes) <= 1000),
  files jsonb not null default '[]'::jsonb,
  status text not null default 'requested',
  created_at timestamptz not null default now()
);
alter table public.assignments enable row level security;
alter table public.topic_requests enable row level security;
grant select on public.assignments to anon, authenticated;
grant insert, update, delete on public.assignments to authenticated;
grant select, insert, update, delete on public.topic_requests to authenticated;
create policy "anyone reads assignments" on public.assignments for select to anon, authenticated using (true);
create policy "parent edits assignments" on public.assignments for all to authenticated
  using ((auth.jwt() ->> 'email') = 'PARENT_EMAIL') with check ((auth.jwt() ->> 'email') = 'PARENT_EMAIL');
create policy "parent manages requests" on public.topic_requests for all to authenticated
  using ((auth.jwt() ->> 'email') = 'PARENT_EMAIL') with check ((auth.jwt() ->> 'email') = 'PARENT_EMAIL');
insert into storage.buckets (id, name, public) values ('syllabus', 'syllabus', false);
create policy "parent manages syllabus files" on storage.objects for all to authenticated
  using (bucket_id = 'syllabus' and (auth.jwt() ->> 'email') = 'PARENT_EMAIL')
  with check (bucket_id = 'syllabus' and (auth.jwt() ->> 'email') = 'PARENT_EMAIL');
