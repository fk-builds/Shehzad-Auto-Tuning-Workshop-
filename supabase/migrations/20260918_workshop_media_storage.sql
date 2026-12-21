insert into storage.buckets (id, name, public)
values ('workshop-media', 'workshop-media', true)
on conflict (id) do update set public = excluded.public;

create policy "public can view workshop media" on storage.objects
  for select to public using (bucket_id = 'workshop-media');
create policy "admins can upload workshop media" on storage.objects
  for insert to authenticated with check (
    bucket_id = 'workshop-media' and public.is_site_admin()
  );
create policy "admins can update workshop media" on storage.objects
  for update to authenticated using (
    bucket_id = 'workshop-media' and public.is_site_admin()
  ) with check (
    bucket_id = 'workshop-media' and public.is_site_admin()
  );
create policy "admins can delete workshop media" on storage.objects
  for delete to authenticated using (
    bucket_id = 'workshop-media' and public.is_site_admin()
  );
