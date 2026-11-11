-- Drafts: a private staging area for the dashboard.
--
-- Everything the owner writes in "Text", "Images" and "Settings" lands here
-- first. The public site only ever reads site_docs / site_images / site_config,
-- so a draft can sit in this table for weeks and nothing leaks to visitors.
-- "Publish" copies the payloads across to the live tables and clears the row.

create table if not exists public.cms_drafts (
  id text primary key,
  entity text not null check (entity in ('copy', 'image', 'config')),
  record_key text not null,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  updated_by uuid default auth.uid()
);

create index if not exists cms_drafts_entity_idx on public.cms_drafts (entity, record_key);

alter table public.cms_drafts enable row level security;

revoke all on table public.cms_drafts from anon;

grant select, insert, update, delete on table public.cms_drafts to authenticated;
revoke truncate, references, trigger on table public.cms_drafts from authenticated;

drop policy if exists cms_drafts_admin_all on public.cms_drafts;
create policy cms_drafts_admin_all on public.cms_drafts
  for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());
