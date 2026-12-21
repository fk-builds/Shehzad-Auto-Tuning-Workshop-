# Shehzad Auto Tuning Workshop

Static multi-page business site built by a Python standard-library generator and progressive browser JavaScript. Workshop imagery uses existing project assets; the public experience has no WebGL scenes or 3D engine/car models.

## Build and test

```bash
python build.py
python -m unittest discover -s tests -v
node --check site/common.js
node --check site/admin.js
node --check site/experience.js
```

`build.py` emits the existing `.html` documents plus extensionless route directories for the requested public pages, service details and workshop-media details. Serve the repository root as the static document root for local verification:

```bash
python -m http.server 8000
```

The root Python build has no third-party dependency. `requirements.txt` remains for conventional setup and documents that fact.

## Current architecture

- `build.py`: static HTML, metadata, route output, navigation, booking/contact/FAQ/legal page markup.
- `site/style.css`: shared responsive design system and motion/accessibility rules.
- `site/common.js`: CMS rendering, locally vendored Supabase SDK integration, drawer, route data binding, and source-linked review rendering.
- `site/admin.js`: secure staff sign-in; edit homepage section copy, contact/location/legal-draft fields; add/edit/remove services, process steps, verified-source reviews and gallery media; manage booking/message inbox. Content stays in the existing Supabase `site_content` JSON; no schema migration.
- Our Work gallery is a responsive, accessible 2D image grid at `components/ui/workshop-gallery.tsx`. It receives the workshop media list from the existing CMS and opens images in a simple viewer; no WebGL or 3D renderer is used.
- The static site is assembled for Vercel by `npm run build`; see `WORKSHOP_WEBAPP_SETUP.md` for the React/shadcn-style component directory, Tailwind, TypeScript and build workflow.
- `site/experience.js`: lightweight scroll story, reveal, navigation progress, reduced-motion-aware button movement, image dialog and page-entry helpers. No scene renderer or 3D model code.
- `site/vendor/supabase.umd.js`: locally hosted `@supabase/supabase-js` 2.120.1 UMD bundle, licensed MIT. Both vendors' adjacent license files and `ASSET_MANIFEST.md` contain provenance.
- `supabase/migrations/`: existing workshop database and media-storage migrations. No database schema or production data was changed by this work.

## Routes

- `/`, `/about/`, `/services/`, `/services/<service-slug>/`
- `/technology/`, `/projects/`, `/projects/<workshop-media-slug>/`, `/reviews/`
- `/contact/`, `/book/`, `/faq/`, `/privacy/`, `/terms/`
- Existing paths (`about.html`, `machinery.html`, `packages.html`, `gallery.html`, `contact.html`, `admin.html`) remain for compatibility.

The review and project pages are deliberately transparent: there are no verified customer reviews or individual job records currently wired into the repository. Workshop images are not labeled as actual customer case studies.

## Google Maps location and review sync

The public location links point to the workshop pin supplied by the owner. Homepage and reviews-page Google review cards are fetched automatically through `/api/google-reviews`; the endpoint uses Google Places API (New) and caches results for 15 minutes. Reviews retain their Google Maps author/source attribution. No customer reviews are fabricated.

To enable the live feed, enable **Places API (New)** in the Google Cloud project and add a server-side Vercel Production environment variable named `GOOGLE_PLACES_API_KEY`. Restrict the key to Places API (New); do not expose it in browser code or commit it. `GOOGLE_PLACE_ID` is optional; if omitted, the API resolves the exact workshop listing using its name and supplied Peshawar address. Redeploy after adding the variable. Without the key, existing verified reviews remain in use and the page shows its no-reviews-yet fallback.

## Supabase

The current website uses the existing Supabase browser SDK and published key with existing RLS policies. Public forms write only to existing `site_bookings` and `site_messages` tables. The booking `preferred_time` field is now wired to the existing `preferred_time` column; vehicle details remain in the existing `notes` field to avoid a schema change. Admin role verification and the existing content table remain unchanged; the admin editor now manages the website content stored in the existing content JSON. Never put a service-role key or other secret in browser code.

Use the Supabase Dashboard and existing migrations to manage the service. This project does not add a table or mutate live customer data.

## Asset rights and limitations

See `ASSET_MANIFEST.md`. The owner/source/license provenance of the legacy JPEGs and logo is not available in the repository. The supplied visual reference guided layout only; its Tesla branding, car imagery, and product catalog were not copied. Do not publish claims about customer work or reviews without verification.

## Accessibility and runtime notes

- Public pages contain no WebGL canvases or 3D car/engine models. The hero uses a static workshop photo and Our Work uses a responsive 2D media grid.
- Animations honor `prefers-reduced-motion`; mobile horizontal storytelling switches to touch scroll-snap.
- Run `node tests/test_engine_assembly.mjs` to assert that former model/canvas markup is absent and the gallery remains 2D. Build and route checks pass; desktop/mobile browser rendering remains unverified because the available Chromium runtime lacks required Linux shared libraries. See `PROJECT_EXECUTION_CHECKLIST.md`.
