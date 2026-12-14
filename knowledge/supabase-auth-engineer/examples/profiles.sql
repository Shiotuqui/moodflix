-- Worked example: the exact pattern used in supabase/migrations/002_profiles.sql
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  role text not null default 'user' check (role in ('user', 'super_admin'))
);
alter table public.profiles enable row level security;
create policy "read own profile" on public.profiles for select to authenticated using ((select auth.uid()) = id);
-- No insert/update/delete policies: users can never change their role.
