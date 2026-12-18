-- ============================================================================
-- Redesign art refresh — park the stock stock artwork seeded by older builds.
--
-- The site was redesigned around a built-in sky-band hero and a night-navy
-- footer, and the social card moved from /hero-devices.png to /og-image.png.
-- Rows seeded by the previous build keep the *stock* URLs, so left alone they
-- would keep pinning the old artwork. This migration parks exactly those
-- stock values (nothing an owner uploaded by hand matches these paths) and
-- points the share card at the new asset. Idempotent; safe to re-run.
-- ==========================================================================

update public.site_images
   set url = ''
 where key = 'hero'
   and url in ('/hero-devices.webp', '/hero-devices.png', '/hero-devices-800.webp');

update public.site_images
   set url = ''
 where key = 'footer'
   and url = '/footer-watercolor.webp';

update public.site_config
   set config = jsonb_set(config, '{seo, ogImage}', '"/og-image.png"', true)
 where id = 1
   and config -> 'seo' ->> 'ogImage' in ('/hero-devices.png', '/hero-devices.webp', '/hero-devices-800.webp');
