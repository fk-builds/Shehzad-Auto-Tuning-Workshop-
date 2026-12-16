# Shehzad Auto Tuning Workshop

Static multi-page workshop website with Supabase-backed CMS, bookings, messages, image storage, and an authenticated admin panel.

## Build

The generated HTML pages are already in the repository root. To rebuild them after editing source:

```bash
python -m pip install -r requirements.txt
python build.py
```

The output pages are self-contained except for the Supabase JavaScript SDK, which is loaded from jsDelivr in a visitor's browser.

## Supabase

The Supabase project is `shehzad-auto-tuning` (`ofbqnflccqqaskryytct`, Mumbai region). The browser uses only the project's **publishable** key; never put a `service_role` or `sb_secret_...` key in frontend code.

Migrations are stored in `supabase/migrations/`:

- `20260918_initial_workshop_schema.sql` — site content, bookings, messages, admin roles, and RLS.
- `20260918_workshop_media_storage.sql` — public-read image bucket with admin-only writes.

Public signups are disabled. To provision the first admin safely:

1. In Supabase Dashboard → Authentication → Users, create the owner's user with a strong password.
2. In SQL Editor, run the following after replacing the email with that account's email:

```sql
insert into public.site_admin_roles (user_id, role)
select id, 'admin'
from auth.users
where lower(email) = lower('REPLACE_WITH_ADMIN_EMAIL')
on conflict (user_id) do update set role = 'admin';
```

3. Sign in at `/admin.html` using that email and password. Staff accounts must be created in Supabase Auth and explicitly added to `site_admin_roles`; no passwords are stored in the website.

The website sends booking and contact form submissions to Supabase. The admin reads and manages those records after role verification. The client-side key is public by design; RLS is the security boundary.

## Deployment

The Vercel project `shehzad-auto-tuning-workshop` is linked to the GitHub repository `fk-builds/Shehzad-Auto-Tuning-Workshop-` on branch `main`. Once the project files are committed to that repository, Vercel can deploy the site automatically. Do not commit database passwords, private tokens, or Supabase secret/service-role keys.
