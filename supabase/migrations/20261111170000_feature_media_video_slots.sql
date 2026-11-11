-- Feature cards can hold an uploaded still *or* a short looping video.
alter table public.site_images add column if not exists kind text not null default 'image';

do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'site_images_kind_check') then
    alter table public.site_images
      add constraint site_images_kind_check check (kind in ('image', 'video'));
  end if;
end $$;

-- The public bucket accepts short videos too (15 MB ceiling).
update storage.buckets
set file_size_limit = 15728640,
    allowed_mime_types = array[
      'image/png', 'image/jpeg', 'image/webp', 'image/avif', 'image/svg+xml',
      'video/mp4', 'video/webm', 'video/quicktime'
    ]
where id = 'site-images';
