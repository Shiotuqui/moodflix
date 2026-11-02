-- Run this once in Supabase: SQL Editor > New query > paste > Run
create table if not exists public.watchlist (
  id bigint generated always as identity primary key,
  device_id text not null,
  tmdb_id integer not null,
  media_type text not null,
  title text not null,
  year text,
  poster text,
  why text,
  watched boolean not null default false,
  created_at timestamptz not null default now(),
  unique (device_id, tmdb_id, media_type)
);

alter table public.watchlist enable row level security;

-- Class project without login: each browser uses its own random device_id.
create policy "anon read"   on public.watchlist for select using (true);
create policy "anon insert" on public.watchlist for insert with check (true);
create policy "anon update" on public.watchlist for update using (true);
create policy "anon delete" on public.watchlist for delete using (true);
