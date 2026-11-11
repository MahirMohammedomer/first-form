-- Supabase grants every table in `public` to `anon` by default. Row level
-- security still blocks the writes, but TRUNCATE bypasses RLS entirely and the
-- anon role has no business holding DDL-ish privileges at all.
--
-- After this migration the public role can only read what it is supposed to
-- read: published content, approved reviews and the site copy.

revoke all on table public.admins from anon;
revoke all on table public.inquiries from anon;
revoke all on table public.reviews from anon;
grant select on table public.reviews to anon;

revoke insert, update, delete, truncate, references, trigger
  on table public.projects, public.packages, public.faqs,
           public.site_docs, public.site_config, public.site_images
  from anon;

-- Signed-in owners keep their DML rights (RLS decides who is an owner), but the
-- bulk/DDL-flavoured privileges are not needed by the dashboard.
revoke truncate, references, trigger
  on table public.projects, public.packages, public.faqs,
           public.site_docs, public.site_config, public.site_images,
           public.inquiries, public.reviews, public.admins
  from authenticated;

grant select on table public.admins to authenticated;
