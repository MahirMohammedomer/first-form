-- Firstform CMS — repair and hardening pass.
--
-- Context: a second agent was pointed at this project by mistake and added its
-- own StudyHub tables (sh3_*, studyhub_*) on 2026-11-24. Those are additive and
-- untouched here — this migration only re-asserts the objects the website and
-- its dashboard depend on, and adds an audit trail so that any write to the
-- content tables can be traced to a person or to a service key.
--
-- Everything below is idempotent: safe to run on the current database, and safe
-- to run again later.

/* ------------------------------------------------------------------ helper */

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select exists (select 1 from public.admins a where a.user_id = auth.uid());
$$;

revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated, service_role;

/* ------------------------------------------------------------------ grants */
-- Public site: read only, and only what it renders.
-- Dashboard: full rows for the owner, nothing more.

grant select on table
  public.site_docs, public.site_config, public.site_images,
  public.projects, public.packages, public.faqs, public.reviews
to anon;

revoke insert, update, delete, truncate, references, trigger on table
  public.site_docs, public.site_config, public.site_images,
  public.projects, public.packages, public.faqs
from anon;

revoke all on table public.admins, public.inquiries from anon;

grant select, insert, update, delete on table
  public.site_docs, public.site_config, public.site_images,
  public.projects, public.packages, public.faqs
to authenticated;

grant select, update, delete on table public.inquiries, public.reviews to authenticated;
grant select on table public.admins to authenticated;

revoke truncate, references, trigger on table
  public.site_docs, public.site_config, public.site_images,
  public.projects, public.packages, public.faqs,
  public.inquiries, public.reviews, public.admins
from authenticated;

/* ---------------------------------------------------------------- policies */
-- Dropped and recreated from our own definitions so a half-applied edit from
-- another session cannot leave a table readable but not writable (or worse).

drop policy if exists "Public read site docs" on public.site_docs;
create policy "Public read site docs" on public.site_docs
  for select to anon, authenticated using (true);
drop policy if exists "Admins manage site docs" on public.site_docs;
create policy "Admins manage site docs" on public.site_docs
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Public read site config" on public.site_config;
create policy "Public read site config" on public.site_config
  for select to anon, authenticated using (true);
drop policy if exists "Admins manage site config" on public.site_config;
create policy "Admins manage site config" on public.site_config
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Public read site images" on public.site_images;
create policy "Public read site images" on public.site_images
  for select to anon, authenticated using (true);
drop policy if exists "Admins manage site images" on public.site_images;
create policy "Admins manage site images" on public.site_images
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Public read visible projects" on public.projects;
create policy "Public read visible projects" on public.projects
  for select to anon using (visible = true);
drop policy if exists "Admins read all projects" on public.projects;
create policy "Admins read all projects" on public.projects
  for select to authenticated using (public.is_admin());
drop policy if exists "Admins write projects" on public.projects;
create policy "Admins write projects" on public.projects
  for insert to authenticated with check (public.is_admin());
drop policy if exists "Admins update projects" on public.projects;
create policy "Admins update projects" on public.projects
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "Admins delete projects" on public.projects;
create policy "Admins delete projects" on public.projects
  for delete to authenticated using (public.is_admin());

drop policy if exists "Public read visible packages" on public.packages;
create policy "Public read visible packages" on public.packages
  for select to anon using (visible = true);
drop policy if exists "Admins read all packages" on public.packages;
create policy "Admins read all packages" on public.packages
  for select to authenticated using (public.is_admin());
drop policy if exists "Admins write packages" on public.packages;
create policy "Admins write packages" on public.packages
  for insert to authenticated with check (public.is_admin());
drop policy if exists "Admins update packages" on public.packages;
create policy "Admins update packages" on public.packages
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "Admins delete packages" on public.packages;
create policy "Admins delete packages" on public.packages
  for delete to authenticated using (public.is_admin());

drop policy if exists "Public read visible faqs" on public.faqs;
create policy "Public read visible faqs" on public.faqs
  for select to anon using (visible = true);
drop policy if exists "Admins read all faqs" on public.faqs;
create policy "Admins read all faqs" on public.faqs
  for select to authenticated using (public.is_admin());
drop policy if exists "Admins write faqs" on public.faqs;
create policy "Admins write faqs" on public.faqs
  for insert to authenticated with check (public.is_admin());
drop policy if exists "Admins update faqs" on public.faqs;
create policy "Admins update faqs" on public.faqs
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "Admins delete faqs" on public.faqs;
create policy "Admins delete faqs" on public.faqs
  for delete to authenticated using (public.is_admin());

drop policy if exists "Public read approved reviews" on public.reviews;
create policy "Public read approved reviews" on public.reviews
  for select to anon using (status = 'approved');
drop policy if exists "Admins read all reviews" on public.reviews;
create policy "Admins read all reviews" on public.reviews
  for select to authenticated using (public.is_admin());
drop policy if exists "Admins update reviews" on public.reviews;
create policy "Admins update reviews" on public.reviews
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "Admins delete reviews" on public.reviews;
create policy "Admins delete reviews" on public.reviews
  for delete to authenticated using (public.is_admin());

drop policy if exists "Admins read inquiries" on public.inquiries;
create policy "Admins read inquiries" on public.inquiries
  for select to authenticated using (public.is_admin());
drop policy if exists "Admins update inquiries" on public.inquiries;
create policy "Admins update inquiries" on public.inquiries
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "Admins delete inquiries" on public.inquiries;
create policy "Admins delete inquiries" on public.inquiries
  for delete to authenticated using (public.is_admin());

drop policy if exists "cms_drafts_admin_all" on public.cms_drafts;
create policy "cms_drafts_admin_all" on public.cms_drafts
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admins can read their own row" on public.admins;
create policy "Admins can read their own row" on public.admins
  for select to authenticated using (user_id = auth.uid());

/* ------------------------------------------------------- storage (uploads) */

drop policy if exists "Public read site images" on storage.objects;
create policy "Public read site images" on storage.objects
  for select to anon, authenticated using (bucket_id = 'site-images');
drop policy if exists "Admins upload site images" on storage.objects;
create policy "Admins upload site images" on storage.objects
  for insert to authenticated with check (bucket_id = 'site-images' and public.is_admin());
drop policy if exists "Admins update site images" on storage.objects;
create policy "Admins update site images" on storage.objects
  for update to authenticated
  using (bucket_id = 'site-images' and public.is_admin())
  with check (bucket_id = 'site-images' and public.is_admin());
drop policy if exists "Admins delete site images" on storage.objects;
create policy "Admins delete site images" on storage.objects
  for delete to authenticated using (bucket_id = 'site-images' and public.is_admin());

/* ---------------------------------------------------------------- indexes */

create index if not exists projects_public_idx on public.projects (visible, featured desc, sort_order);
create index if not exists packages_public_idx on public.packages (visible, sort_order);
create index if not exists faqs_public_idx on public.faqs (visible, sort_order);
create index if not exists inquiries_created_idx on public.inquiries (created_at desc);
create index if not exists inquiries_status_idx on public.inquiries (status);
create index if not exists reviews_status_idx on public.reviews (status, created_at desc);
create index if not exists cms_drafts_entity_idx on public.cms_drafts (entity, record_key);

/* ------------------------------------------------------------- audit trail */
-- Who wrote to the content, and when. Rows written with a user's session carry
-- that user's id; rows written with a service key are anonymous on purpose, and
-- those are exactly the ones worth seeing.

create table if not exists public.cms_audit (
  id bigserial primary key,
  at timestamptz not null default now(),
  tbl text not null,
  row_key text,
  op text not null,
  actor uuid,
  role_name text
);

create index if not exists cms_audit_at_idx on public.cms_audit (at desc);
create index if not exists cms_audit_tbl_idx on public.cms_audit (tbl, at desc);

alter table public.cms_audit enable row level security;

revoke all on table public.cms_audit from anon, authenticated;
grant select on table public.cms_audit to authenticated;

drop policy if exists "Admins read cms audit" on public.cms_audit;
create policy "Admins read cms audit" on public.cms_audit
  for select to authenticated using (public.is_admin());

create or replace function public.log_cms_change()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  key_value text;
begin
  -- A log that can break a save is worse than no log at all.
  begin
    if tg_table_name = 'site_docs' then
      key_value := coalesce(new.lang, old.lang);
    elsif tg_table_name = 'site_config' then
      key_value := '1';
    elsif tg_table_name = 'site_images' then
      key_value := coalesce(new.key, old.key);
    elsif tg_table_name in ('projects', 'packages') then
      key_value := coalesce(new.id, old.id);
    elsif tg_table_name = 'faqs' then
      key_value := coalesce(new.id::text, old.id::text);
    end if;

    insert into public.cms_audit (tbl, row_key, op, actor, role_name)
    values (tg_table_name, key_value, tg_op, auth.uid(), current_user);
  exception when others then
    null;
  end;
  return null;
end;
$$;

revoke all on function public.log_cms_change() from public, anon, authenticated;
grant execute on function public.log_cms_change() to service_role;

do $$
declare
  t text;
begin
  foreach t in array array['site_docs', 'site_config', 'site_images', 'projects', 'packages', 'faqs']
  loop
    execute format('drop trigger if exists %I on public.%I', t || '_cms_audit', t);
    execute format(
      'create trigger %I after insert or update or delete on public.%I for each row execute function public.log_cms_change()',
      t || '_cms_audit', t
    );
  end loop;
end $$;
