-- Firstform CMS v2 reset: drop legacy CMS tables and recreate a clean, editable schema.
drop table if exists public.admin_audit_log, public.admins, public.faqs, public.feedback, public.inquiries, public.packages, public.projects, public.reviews, public.site_content, public.site_settings, public.submission_limits, public.migrations cascade;
drop function if exists public.is_admin() cascade;
drop function if exists public.consume_submission_limit(text, integer) cascade;
drop function if exists public.set_updated_at() cascade;

create table public.migrations (
  version text primary key,
  name text not null,
  applied_at timestamptz not null default now()
);

insert into public.migrations(version, name) values ('20261108000000', 'firstform_cms_v2_reset');

create table public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text,
  created_at timestamptz not null default now()
);

create table public.site_settings (
  id integer primary key default 1 check (id = 1),
  brand text not null default 'Firstform',
  tagline_en text not null default '',
  tagline_am text not null default '',
  email text not null default '',
  phone text not null default '',
  whatsapp text not null default '',
  telegram text not null default '',
  city text not null default '',
  address_en text not null default '',
  address_am text not null default '',
  renewal_note_en text not null default '',
  renewal_note_am text not null default '',
  payment_terms_en text not null default '',
  payment_terms_am text not null default '',
  announcement_en text not null default '',
  announcement_am text not null default '',
  theme jsonb not null default '{}'::jsonb,
  layout jsonb not null default '{}'::jsonb,
  numbers jsonb not null default '{}'::jsonb,
  links jsonb not null default '{}'::jsonb,
  copy jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table public.site_content (
  key text not null,
  lang text not null check (lang in ('en', 'am')),
  value text not null default '',
  group_label text not null default '',
  field_type text not null default 'text',
  sort_order integer not null default 0,
  updated_at timestamptz not null default now(),
  primary key (key, lang)
);

create table public.projects (
  id text primary key,
  title text not null default '',
  category_en text not null default '',
  category_am text not null default '',
  description_en text not null default '',
  description_am text not null default '',
  url text not null default '',
  image_url text,
  palette text not null default 'cobalt',
  accent text not null default '',
  featured boolean not null default false,
  visible boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.packages (
  id text primary key,
  slug text not null unique,
  name_en text not null default '',
  name_am text not null default '',
  price_etb integer,
  price_note_en text not null default '',
  price_note_am text not null default '',
  summary_en text not null default '',
  summary_am text not null default '',
  features jsonb not null default '[]'::jsonb,
  featured boolean not null default false,
  visible boolean not null default true,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

create table public.faqs (
  id text primary key,
  question_en text not null default '',
  question_am text not null default '',
  answer_en text not null default '',
  answer_am text not null default '',
  visible boolean not null default true,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  business text not null default '',
  rating smallint not null default 5 check (rating between 1 and 5),
  body text not null,
  lang text not null default 'en' check (lang in ('en', 'am')),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  business text not null,
  business_type text not null default '',
  existing_site text not null default '',
  contact_method text not null default 'phone' check (contact_method in ('phone', 'email', 'whatsapp', 'telegram')),
  contact_value text not null,
  package_slug text,
  city text not null default '',
  message text not null default '',
  status text not null default 'new' check (status in ('new', 'read', 'replied', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.feedback (
  id uuid primary key default gen_random_uuid(),
  name text not null default 'Anonymous',
  email text,
  category text not null default 'site' check (category in ('site', 'bug', 'idea', 'other')),
  message text not null,
  status text not null default 'new' check (status in ('new', 'read', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.submission_limits (
  bucket_key text primary key,
  window_start timestamptz not null,
  hits integer not null default 1
);

create table public.admin_audit_log (
  id uuid primary key default gen_random_uuid(),
  admin_email text,
  action text not null,
  table_name text,
  record_id text,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path to 'public'
as $$
  select exists (select 1 from public.admins a where a.user_id = auth.uid());
$$;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create or replace function public.consume_submission_limit(p_key text, p_limit integer default 5)
returns boolean
language plpgsql
security definer
set search_path to 'public', 'pg_temp'
as $$
declare n integer;
begin
  delete from public.submission_limits where window_start < now() - interval '1 day';
  insert into public.submission_limits as lim(bucket_key, window_start, hits)
  values (p_key, date_bin(interval '15 minutes', now(), timestamptz '2026-01-01'), 1)
  on conflict(bucket_key) do update set
    hits = case when lim.window_start = excluded.window_start then lim.hits + 1 else 1 end,
    window_start = excluded.window_start
  returning hits into n;
  return n <= p_limit;
end;
$$;

create trigger trg_site_settings_updated_at before update on public.site_settings for each row execute function public.set_updated_at();
create trigger trg_site_content_updated_at before update on public.site_content for each row execute function public.set_updated_at();
create trigger trg_projects_updated_at before update on public.projects for each row execute function public.set_updated_at();
create trigger trg_packages_updated_at before update on public.packages for each row execute function public.set_updated_at();
create trigger trg_faqs_updated_at before update on public.faqs for each row execute function public.set_updated_at();
create trigger trg_reviews_updated_at before update on public.reviews for each row execute function public.set_updated_at();
create trigger trg_inquiries_updated_at before update on public.inquiries for each row execute function public.set_updated_at();
create trigger trg_feedback_updated_at before update on public.feedback for each row execute function public.set_updated_at();

alter table public.migrations enable row level security;
alter table public.admins enable row level security;
alter table public.site_settings enable row level security;
alter table public.site_content enable row level security;
alter table public.projects enable row level security;
alter table public.packages enable row level security;
alter table public.faqs enable row level security;
alter table public.reviews enable row level security;
alter table public.inquiries enable row level security;
alter table public.feedback enable row level security;
alter table public.submission_limits enable row level security;
alter table public.admin_audit_log enable row level security;

grant usage on schema public to anon, authenticated, service_role;
grant select on all tables in schema public to anon, authenticated, service_role;
grant insert, update, delete on all tables in schema public to authenticated, service_role;
grant insert on public.inquiries, public.reviews, public.feedback to anon;
grant execute on function public.is_admin() to anon, authenticated, service_role;
grant execute on function public.consume_submission_limit(text, integer) to service_role;

create policy migrations_public_read on public.migrations for select to anon, authenticated using (true);
create policy migrations_admin_all on public.migrations for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy admins_admin_read on public.admins for select to authenticated using (public.is_admin());
create policy site_settings_public_read on public.site_settings for select to anon, authenticated using (true);
create policy site_settings_admin_all on public.site_settings for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy site_content_public_read on public.site_content for select to anon, authenticated using (true);
create policy site_content_admin_all on public.site_content for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy projects_public_read on public.projects for select to anon, authenticated using (visible or public.is_admin());
create policy projects_admin_all on public.projects for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy packages_public_read on public.packages for select to anon, authenticated using (visible or public.is_admin());
create policy packages_admin_all on public.packages for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy faqs_public_read on public.faqs for select to anon, authenticated using (visible or public.is_admin());
create policy faqs_admin_all on public.faqs for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy reviews_public_read on public.reviews for select to anon, authenticated using (status = 'approved' or public.is_admin());
create policy reviews_public_insert on public.reviews for insert to anon, authenticated with check (char_length(trim(both from body)) >= 4 and char_length(trim(both from body)) <= 2000 and rating between 1 and 5);
create policy reviews_admin_all on public.reviews for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy inquiries_public_insert on public.inquiries for insert to anon, authenticated with check (char_length(trim(both from name)) >= 1 and char_length(trim(both from business)) >= 1 and char_length(trim(both from contact_value)) >= 3);
create policy inquiries_admin_all on public.inquiries for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy feedback_public_insert on public.feedback for insert to anon, authenticated with check (char_length(trim(both from message)) >= 2 and char_length(trim(both from message)) <= 4000);
create policy feedback_admin_all on public.feedback for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy audit_log_admin_read on public.admin_audit_log for select to authenticated using (public.is_admin());
create policy audit_log_admin_insert on public.admin_audit_log for insert to authenticated with check (public.is_admin());

insert into public.admins(user_id, email)
values ('803add25-b784-4d23-89c0-45c2799b878d', 'imadmohammed7219@gmail.com')
on conflict (user_id) do nothing;

insert into public.site_settings (
  id, brand, tagline_en, tagline_am, email, phone, whatsapp, telegram, city,
  address_en, address_am, renewal_note_en, renewal_note_am, payment_terms_en, payment_terms_am,
  announcement_en, announcement_am, theme, layout, numbers, links, copy
) values (
  1,
  'Firstform',
  'Websites for Ethiopian businesses.',
  'ለኢትዮጵያ ንግዶች ድረ-ገጾች።',
  '',
  '+251953850002',
  'https://wa.me/251953850002',
  'https://t.me/mahir_7219',
  'Addis Ababa, Ethiopia',
  'Addis Ababa, Ethiopia',
  'አዲስ አበባ፣ ኢትዮጵያ',
  'Domain & hosting renew each year — quoted before launch.',
  'ዶሜንና ሆስቲንግ በየዓመቱ ይታደሳሉ — ከመጀመራችን በፊት ዋጋውን እንነግርዎታለን።',
  '50% after prototype approval, 50% when the site goes live.',
  'ናሙናውን ካጸደቁ በኋላ 50%፣ ድረ-ገጹ በሥራ ላይ ሲውል 50%።',
  '',
  '',
  jsonb_build_object('primary', '#2f56d6', 'accent', '#f59e0b', 'background', '#f8f7f1', 'ink', '#0a0a0b', 'font', 'Inter', 'radius', '24px'),
  jsonb_build_object('sections', jsonb_build_array('hero', 'proof', 'showcase', 'features', 'process', 'trust', 'pricing', 'compare', 'why', 'faq', 'prototype', 'cta'), 'featuresStyle', 'cards', 'processStyle', 'centered_timeline', 'footerArt', 'watercolor', 'showOfferBar', true),
  jsonb_build_object('launchPriceEtb', 60000, 'businessPriceEtb', 120000, 'deliveryDays', 3, 'replyHours', 24, 'supportDays', 30),
  jsonb_build_object('whatsapp', 'https://wa.me/251953850002', 'telegram', 'https://t.me/mahir_7219', 'phone', 'tel:+251953850002', 'email', '', 'map', 'https://maps.google.com/?q=Addis+Ababa'),
  '{}'::jsonb
);
