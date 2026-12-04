create table public.smart_objects_leads (
  id uuid primary key,
  created_at timestamptz not null default now(),
  source text not null check (source in ('cartagena', 'smart-objects')),
  archetype text not null check (archetype in ('guest', 'menu', 'store')),
  establishment text not null,
  status text not null default 'Nuevo',
  details jsonb not null check (jsonb_typeof(details) = 'object' and details @> '{"consent":true}'::jsonb)
);

alter table public.smart_objects_leads enable row level security;
revoke all on table public.smart_objects_leads from public, anon, authenticated;
grant select, insert on table public.smart_objects_leads to service_role;
