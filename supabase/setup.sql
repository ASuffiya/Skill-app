create table if not exists public.suffinity_memory (id text primary key, state jsonb not null, updated_at timestamptz not null default now());
alter table public.suffinity_memory enable row level security;
revoke all on table public.suffinity_memory from anon, authenticated;
grant select, insert, update on table public.suffinity_memory to service_role;
