-- Align the imported owner admin app with its Supabase schema and lock down writes.
-- Public visitors may read published website content and submit validated requests;
-- only the authorized, verified owner can manage private records and media.

create or replace function public.satw_is_owner()
returns boolean
language sql
stable
security definer
set search_path = public, auth
as $$
  select
    auth.uid() is not null
    and (
      (
        lower(coalesce(auth.jwt() ->> 'email', '')) = 'h8426479@gmail.com'
        and (
          coalesce((auth.jwt() -> 'user_metadata' ->> 'email_verified')::boolean, false)
          or coalesce(auth.jwt() ->> 'email_confirmed_at', '') <> ''
        )
      )
      or exists (
        select 1 from public.site_admin_roles r
        where r.user_id = auth.uid() and r.role = 'admin'
      )
    );
$$;

alter table public.site_content enable row level security;
alter table public.site_bookings enable row level security;
alter table public.site_messages enable row level security;
alter table public.site_admin_roles enable row level security;

-- Remove the previous role-only policy set so permissive policies cannot bypass
-- the new owner check (Postgres combines permissive policies with OR).
drop policy if exists "public can read site content" on public.site_content;
drop policy if exists "admins can manage site content" on public.site_content;
drop policy if exists "public_read_site_content" on public.site_content;
drop policy if exists "owner_write_site_content" on public.site_content;

create policy "public_read_site_content"
  on public.site_content for select to anon, authenticated using (true);
create policy "owner_write_site_content"
  on public.site_content for all to authenticated
  using (public.satw_is_owner()) with check (public.satw_is_owner());

drop policy if exists "visitors can submit bookings" on public.site_bookings;
drop policy if exists "admins can manage bookings" on public.site_bookings;
drop policy if exists "public_insert_bookings" on public.site_bookings;
drop policy if exists "owner_manage_bookings" on public.site_bookings;
drop policy if exists "owner_update_bookings" on public.site_bookings;
drop policy if exists "owner_delete_bookings" on public.site_bookings;

create policy "public_insert_bookings"
  on public.site_bookings for insert to anon, authenticated
  with check (
    status = 'new'
    and char_length(trim(coalesce(customer_name, ''))) between 2 and 120
    and char_length(trim(coalesce(phone, ''))) between 7 and 32
    and char_length(trim(coalesce(package_name, ''))) between 1 and 120
  );
create policy "owner_manage_bookings"
  on public.site_bookings for select to authenticated
  using (public.satw_is_owner());
create policy "owner_update_bookings"
  on public.site_bookings for update to authenticated
  using (public.satw_is_owner()) with check (public.satw_is_owner());
create policy "owner_delete_bookings"
  on public.site_bookings for delete to authenticated
  using (public.satw_is_owner());

drop policy if exists "visitors can submit messages" on public.site_messages;
drop policy if exists "admins can manage messages" on public.site_messages;
drop policy if exists "public_insert_messages" on public.site_messages;
drop policy if exists "owner_manage_messages" on public.site_messages;
drop policy if exists "owner_update_messages" on public.site_messages;
drop policy if exists "owner_delete_messages" on public.site_messages;

create policy "public_insert_messages"
  on public.site_messages for insert to anon, authenticated
  with check (
    status = 'new'
    and char_length(trim(coalesce(customer_name, ''))) between 2 and 120
    and char_length(trim(coalesce(message, ''))) between 1 and 5000
  );
create policy "owner_manage_messages"
  on public.site_messages for select to authenticated
  using (public.satw_is_owner());
create policy "owner_update_messages"
  on public.site_messages for update to authenticated
  using (public.satw_is_owner()) with check (public.satw_is_owner());
create policy "owner_delete_messages"
  on public.site_messages for delete to authenticated
  using (public.satw_is_owner());

drop policy if exists "admins can read own role" on public.site_admin_roles;
drop policy if exists "owner_read_roles" on public.site_admin_roles;
drop policy if exists "owner_write_roles" on public.site_admin_roles;
create policy "owner_read_roles"
  on public.site_admin_roles for select to authenticated
  using (public.satw_is_owner() or auth.uid() = user_id);
create policy "owner_write_roles"
  on public.site_admin_roles for all to authenticated
  using (public.satw_is_owner()) with check (public.satw_is_owner());

-- Keep the existing public workshop-media bucket and replace its admin policies.
drop policy if exists "public can view workshop media" on storage.objects;
drop policy if exists "admins can upload workshop media" on storage.objects;
drop policy if exists "admins can update workshop media" on storage.objects;
drop policy if exists "admins can delete workshop media" on storage.objects;
drop policy if exists "public_read_workshop_media" on storage.objects;
drop policy if exists "owner_write_workshop_media" on storage.objects;
drop policy if exists "owner_update_workshop_media" on storage.objects;
drop policy if exists "owner_delete_workshop_media" on storage.objects;

create policy "public_read_workshop_media"
  on storage.objects for select to anon, authenticated
  using (bucket_id = 'workshop-media');
create policy "owner_write_workshop_media"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'workshop-media' and public.satw_is_owner());
create policy "owner_update_workshop_media"
  on storage.objects for update to authenticated
  using (bucket_id = 'workshop-media' and public.satw_is_owner())
  with check (bucket_id = 'workshop-media' and public.satw_is_owner());
create policy "owner_delete_workshop_media"
  on storage.objects for delete to authenticated
  using (bucket_id = 'workshop-media' and public.satw_is_owner());
