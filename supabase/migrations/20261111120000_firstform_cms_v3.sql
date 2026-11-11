-- ===========================================================================
-- Firstform CMS v3 — clean rebuild of the content backend.
--
-- Design goals
--   * Every piece of copy on the site is owned by the database, in both
--     languages, so the owner can edit any string without a deploy.
--   * Every list (projects, pricing plans, FAQs) is a real table.
--   * Every image is a row in site_images + an object in the `site-images`
--     storage bucket.
--   * Public visitors can read published content and approved reviews only.
--     Form submissions and reviews are written by the `studio-submit` edge
--     function (service role), never directly by the browser.
--
-- This migration is destructive for *content* tables only. It never touches
-- auth.users and it never deletes public.admins, so the owner keeps their
-- login and admin rights across re-runs.
-- ===========================================================================

drop table if exists
  public.site_content,
  public.site_settings,
  public.site_docs,
  public.site_config,
  public.site_images,
  public.projects,
  public.packages,
  public.faqs,
  public.inquiries,
  public.reviews,
  public.feedback,
  public.admin_audit_log,
  public.submission_limits,
  public.migrations,
  public.contact_submissions
cascade;

drop function if exists public.consume_submission_limit(text, integer) cascade;

-- --------------------------------------------------------------- helpers ---

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- Owner allow-list. Rows are added by hand (or by the seed script); sign-up is
-- disabled on this project so an account can only exist if we create it.
create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text,
  created_at timestamptz not null default now()
);

alter table public.admins enable row level security;

drop policy if exists "Admins can read their own row" on public.admins;
create policy "Admins can read their own row"
  on public.admins for select to authenticated
  using (user_id = auth.uid());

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
grant execute on function public.is_admin() to authenticated;

-- ------------------------------------------------------------ site copy ---
-- One row per language. `doc` mirrors the shape of src/i18n.ts for that
-- language, so the editor can walk the same tree the site renders.

create table public.site_docs (
  lang text primary key check (lang in ('en', 'am')),
  doc jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  updated_by uuid
);

insert into public.site_docs (lang) values ('en'), ('am') on conflict do nothing;

create trigger site_docs_updated_at
  before update on public.site_docs
  for each row execute function public.set_updated_at();

-- Language-neutral settings: contact details, social links, offer toggles,
-- analytics ids… One row, so the shape stays free-form jsonb.
create table public.site_config (
  id integer primary key default 1 check (id = 1),
  config jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

insert into public.site_config (id) values (1) on conflict do nothing;

create trigger site_config_updated_at
  before update on public.site_config
  for each row execute function public.set_updated_at();

-- Editable images. `key` is the slot the site reads, e.g. hero / footer / logo.
create table public.site_images (
  key text primary key,
  url text not null default '',
  alt_en text not null default '',
  alt_am text not null default '',
  updated_at timestamptz not null default now()
);

create trigger site_images_updated_at
  before update on public.site_images
  for each row execute function public.set_updated_at();

-- ------------------------------------------------------------- records ----

create table public.projects (
  id text primary key,
  name_en text not null default '',
  name_am text not null default '',
  category_en text not null default '',
  category_am text not null default '',
  description_en text not null default '',
  description_am text not null default '',
  tags_en text[] not null default '{}',
  tags_am text[] not null default '{}',
  url text not null default '',
  image_url text not null default '',
  accent text not null default 'cobalt',
  featured boolean not null default false,
  visible boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger projects_updated_at
  before update on public.projects
  for each row execute function public.set_updated_at();

create table public.packages (
  id text primary key,
  name_en text not null default '',
  name_am text not null default '',
  amount integer,
  price_en text not null default '',
  price_am text not null default '',
  currency_en text not null default 'ETB',
  currency_am text not null default 'ብር',
  description_en text not null default '',
  description_am text not null default '',
  cta_en text not null default '',
  cta_am text not null default '',
  features_en text[] not null default '{}',
  features_am text[] not null default '{}',
  featured boolean not null default false,
  visible boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger packages_updated_at
  before update on public.packages
  for each row execute function public.set_updated_at();

create table public.faqs (
  id uuid primary key default gen_random_uuid(),
  question_en text not null default '',
  question_am text not null default '',
  answer_en text not null default '',
  answer_am text not null default '',
  visible boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger faqs_updated_at
  before update on public.faqs
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------- submissions ---

create table public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  business text not null default '',
  business_type text not null default '',
  existing_site text not null default ''
    check (existing_site in ('', 'none', 'needs_update')),
  contact_method text not null default 'phone'
    check (contact_method in ('phone', 'email', 'whatsapp', 'telegram')),
  contact_value text not null,
  package_slug text,
  city text not null default '',
  message text not null default '',
  lang text not null default 'en',
  status text not null default 'new'
    check (status in ('new', 'read', 'replied', 'archived')),
  admin_note text not null default '',
  source text not null default 'form',
  user_agent text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger inquiries_updated_at
  before update on public.inquiries
  for each row execute function public.set_updated_at();

create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  business text not null default '',
  rating integer not null check (rating between 1 and 5),
  body text not null,
  lang text not null default 'en' check (lang in ('en', 'am')),
  status text not null default 'pending'
    check (status in ('pending', 'approved', 'rejected')),
  admin_note text not null default '',
  approved_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger reviews_updated_at
  before update on public.reviews
  for each row execute function public.set_updated_at();

-- Salted hashes of recent submitters, never raw IPs. Service role only.
create table public.submission_limits (
  bucket_key text primary key,
  window_start timestamptz not null,
  hits integer not null default 1
);

create or replace function public.consume_submission_limit(p_key text, p_limit integer default 5)
returns boolean
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  n integer;
begin
  delete from public.submission_limits where window_start < now() - interval '1 day';

  insert into public.submission_limits as lim (bucket_key, window_start, hits)
  values (p_key, date_bin(interval '15 minutes', now(), timestamptz '2026-01-01'), 1)
  on conflict (bucket_key) do update
    set hits = case when lim.window_start = excluded.window_start then lim.hits + 1 else 1 end,
        window_start = excluded.window_start
  returning hits into n;

  return n <= p_limit;
end;
$$;

-- --------------------------------------------------------------- indexes --

create index projects_public_idx on public.projects (visible, featured desc, sort_order);
create index packages_public_idx on public.packages (visible, sort_order);
create index faqs_public_idx on public.faqs (visible, sort_order);
create index inquiries_created_idx on public.inquiries (created_at desc);
create index inquiries_status_idx on public.inquiries (status);
create index reviews_status_idx on public.reviews (status, created_at desc);

-- ------------------------------------------------------------------ RLS ---

alter table public.site_docs enable row level security;
alter table public.site_config enable row level security;
alter table public.site_images enable row level security;
alter table public.projects enable row level security;
alter table public.packages enable row level security;
alter table public.faqs enable row level security;
alter table public.inquiries enable row level security;
alter table public.reviews enable row level security;
alter table public.submission_limits enable row level security;

-- Public copy: readable by everyone, writable by admins only.
create policy "Public read site docs" on public.site_docs
  for select to anon, authenticated using (true);
create policy "Admins manage site docs" on public.site_docs
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Public read site config" on public.site_config
  for select to anon, authenticated using (true);
create policy "Admins manage site config" on public.site_config
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Public read site images" on public.site_images
  for select to anon, authenticated using (true);
create policy "Admins manage site images" on public.site_images
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Projects: visitors see published rows, admins see everything.
create policy "Public read visible projects" on public.projects
  for select to anon using (visible = true);
create policy "Admins read all projects" on public.projects
  for select to authenticated using (public.is_admin());
create policy "Admins write projects" on public.projects
  for insert to authenticated with check (public.is_admin());
create policy "Admins update projects" on public.projects
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "Admins delete projects" on public.projects
  for delete to authenticated using (public.is_admin());

create policy "Public read visible packages" on public.packages
  for select to anon using (visible = true);
create policy "Admins read all packages" on public.packages
  for select to authenticated using (public.is_admin());
create policy "Admins write packages" on public.packages
  for insert to authenticated with check (public.is_admin());
create policy "Admins update packages" on public.packages
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "Admins delete packages" on public.packages
  for delete to authenticated using (public.is_admin());

create policy "Public read visible faqs" on public.faqs
  for select to anon using (visible = true);
create policy "Admins read all faqs" on public.faqs
  for select to authenticated using (public.is_admin());
create policy "Admins write faqs" on public.faqs
  for insert to authenticated with check (public.is_admin());
create policy "Admins update faqs" on public.faqs
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "Admins delete faqs" on public.faqs
  for delete to authenticated using (public.is_admin());

-- Inquiries: nobody browses these from the browser. The edge function writes
-- them with the service role; the owner reads and triages them in /admin.
create policy "Admins read inquiries" on public.inquiries
  for select to authenticated using (public.is_admin());
create policy "Admins update inquiries" on public.inquiries
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "Admins delete inquiries" on public.inquiries
  for delete to authenticated using (public.is_admin());

-- Reviews: the world sees approved ones; the owner moderates the rest.
create policy "Public read approved reviews" on public.reviews
  for select to anon using (status = 'approved');
create policy "Admins read all reviews" on public.reviews
  for select to authenticated using (public.is_admin());
create policy "Admins update reviews" on public.reviews
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "Admins delete reviews" on public.reviews
  for delete to authenticated using (public.is_admin());

-- Table privileges: reads through RLS, writes only where a policy allows.
revoke all on public.inquiries from anon, authenticated;
revoke all on public.reviews from anon, authenticated;

grant select on public.site_docs, public.site_config, public.site_images,
  public.projects, public.packages, public.faqs to anon, authenticated;
grant select on public.reviews to anon, authenticated;
grant select, update, delete on public.inquiries to authenticated;
grant select, update, delete on public.reviews to authenticated;
grant insert, update, delete on public.projects, public.packages, public.faqs to authenticated;
grant insert, update on public.site_docs, public.site_config, public.site_images to authenticated;

revoke all on public.submission_limits from anon, authenticated;
grant all on public.submission_limits to service_role;

revoke all on function public.consume_submission_limit(text, integer) from public, anon, authenticated;
grant execute on function public.consume_submission_limit(text, integer) to service_role;

-- ---------------------------------------------------------------- storage --

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'site-images',
  'site-images',
  true,
  5242880,
  array['image/png', 'image/jpeg', 'image/webp', 'image/avif', 'image/svg+xml']
)
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public read site images" on storage.objects;
drop policy if exists "Admins upload site images" on storage.objects;
drop policy if exists "Admins update site images" on storage.objects;
drop policy if exists "Admins delete site images" on storage.objects;

create policy "Public read site images" on storage.objects
  for select to anon, authenticated using (bucket_id = 'site-images');
create policy "Admins upload site images" on storage.objects
  for insert to authenticated with check (bucket_id = 'site-images' and public.is_admin());
create policy "Admins update site images" on storage.objects
  for update to authenticated using (bucket_id = 'site-images' and public.is_admin())
  with check (bucket_id = 'site-images' and public.is_admin());
create policy "Admins delete site images" on storage.objects
  for delete to authenticated using (bucket_id = 'site-images' and public.is_admin());

-- -------------------------------------------------------------- defaults --
-- Sensible rows so the dashboard never renders an empty screen. The seed
-- script (`npm run db:seed`) overwrites these with the real site content.

insert into public.site_images (key, url, alt_en, alt_am) values
  ('hero', '/hero-devices.png', 'The Firstform prototype on a phone and laptop', 'የፈርስትፎርም ናሙና በስልክና በላፕቶፕ ላይ'),
  ('footer', '/footer-watercolor.jpg', '', ''),
  ('logo', '', 'Firstform', 'ፈርስትፎርም'),
  ('favicon', '/icon.svg', '', '')
on conflict (key) do nothing;
