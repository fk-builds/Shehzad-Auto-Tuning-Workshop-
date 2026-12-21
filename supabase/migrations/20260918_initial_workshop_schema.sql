create extension if not exists pgcrypto;

create table if not exists public.site_admin_roles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'admin' check (role in ('admin','editor')),
  created_at timestamptz not null default now()
);
alter table public.site_admin_roles enable row level security;

create or replace function public.is_site_admin()
returns boolean
language sql
stable
security definer
set search_path = public, auth
as $$
  select exists (
    select 1 from public.site_admin_roles r
    where r.user_id = auth.uid() and r.role in ('admin','editor')
  );
$$;
revoke all on function public.is_site_admin() from public;
grant execute on function public.is_site_admin() to authenticated;

create policy "admins can read own role" on public.site_admin_roles
  for select to authenticated using (user_id = auth.uid());

create table if not exists public.site_content (
  id smallint primary key default 1 check (id = 1),
  content jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users(id) on delete set null
);
alter table public.site_content enable row level security;
insert into public.site_content (id, content) values (1, '{}'::jsonb)
on conflict (id) do nothing;
create policy "public can read site content" on public.site_content
  for select to anon, authenticated using (true);
create policy "admins can manage site content" on public.site_content
  for all to authenticated using (public.is_site_admin())
  with check (public.is_site_admin());

create table if not exists public.site_bookings (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null check (char_length(trim(customer_name)) between 2 and 120),
  phone text not null check (char_length(trim(phone)) between 7 and 32),
  package_name text not null check (char_length(trim(package_name)) between 1 and 120),
  preferred_date date,
  preferred_time text check (preferred_time is null or char_length(preferred_time) <= 80),
  notes text check (notes is null or char_length(notes) <= 2000),
  status text not null default 'new'
    check (status in ('new','confirmed','completed','cancelled')),
  created_at timestamptz not null default now()
);
alter table public.site_bookings enable row level security;
create policy "visitors can submit bookings" on public.site_bookings
  for insert to anon, authenticated with check (
    char_length(trim(customer_name)) between 2 and 120
    and char_length(trim(phone)) between 7 and 32
    and char_length(trim(package_name)) between 1 and 120
    and status = 'new'
  );
create policy "admins can manage bookings" on public.site_bookings
  for all to authenticated using (public.is_site_admin())
  with check (public.is_site_admin());

create table if not exists public.site_messages (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null check (char_length(trim(customer_name)) between 2 and 120),
  phone text check (phone is null or char_length(trim(phone)) <= 32),
  email text check (email is null or char_length(trim(email)) <= 254),
  subject text check (subject is null or char_length(trim(subject)) <= 160),
  message text not null check (char_length(trim(message)) between 1 and 5000),
  status text not null default 'new'
    check (status in ('new','read','replied','archived')),
  created_at timestamptz not null default now()
);
alter table public.site_messages enable row level security;
create policy "visitors can submit messages" on public.site_messages
  for insert to anon, authenticated with check (
    char_length(trim(customer_name)) between 2 and 120
    and char_length(trim(message)) between 1 and 5000
    and status = 'new'
  );
create policy "admins can manage messages" on public.site_messages
  for all to authenticated using (public.is_site_admin())
  with check (public.is_site_admin());

grant select on public.site_content to anon, authenticated;
grant insert on public.site_bookings, public.site_messages to anon, authenticated;
grant select, update, delete on public.site_bookings, public.site_messages to authenticated;
grant insert, update, delete on public.site_content to authenticated;
grant select on public.site_admin_roles to authenticated;
