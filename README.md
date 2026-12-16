# Shehzad Auto Tuning Workshop

Static multi-page business site built by a Python standard-library generator and progressive browser JavaScript. The 3D scenes use a locally vendored Three.js module and original procedural geometry; there is no third-party vehicle model.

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
- Our Work gallery is enhanced by a React + TypeScript + Three.js glass-gallery widget at `components/ui/hanging-glass-gallery.tsx`. It receives the workshop media list from the existing CMS and uses a non-WebGL scrolling fallback; it does not load stock-image URLs.
- The static site is assembled for Vercel by `npm run build`; see `WORKSHOP_WEBAPP_SETUP.md` for the React/shadcn-style component directory, Tailwind, TypeScript and build workflow.
- `site/experience.js`: lazy Three.js import; interactive original parametric inline-four engine assembly with coherent subsystem explosion, piston/crank/valve cycle, component isolation, generic scanner, throttle airflow and injector-cleaning concept; scroll story, reveal, marquee support and image dialog. Engine content is educational, not vehicle-specific CAD or live diagnostics.
- `site/vendor/gsap.min.js` and `ScrollTrigger.min.js`: locally vendored GSAP 3.15.1 and ScrollTrigger, used for scroll-scrubbed engine assembly (native scroll fallback and reduced-motion support remain available). See `site/vendor/GSAP-LICENSE.txt`.
- `site/vendor/three.module.min.js` and its `three.core.min.js` dependency: Three.js 0.180.0, licensed MIT.
- `site/vendor/supabase.umd.js`: locally hosted `@supabase/supabase-js` 2.120.1 UMD bundle, licensed MIT. Both vendors' adjacent license files and `ASSET_MANIFEST.md` contain provenance.
- `supabase/migrations/`: existing workshop database and media-storage migrations. No database schema or production data was changed by this work.

## Routes

- `/`, `/about/`, `/services/`, `/services/<service-slug>/`
- `/technology/`, `/projects/`, `/projects/<workshop-media-slug>/`, `/reviews/`
- `/contact/`, `/book/`, `/faq/`, `/privacy/`, `/terms/`
- Existing paths (`about.html`, `machinery.html`, `packages.html`, `gallery.html`, `contact.html`, `admin.html`) remain for compatibility.

The review and project pages are deliberately transparent: there are no verified customer reviews or individual job records currently wired into the repository. Workshop images are not labeled as actual customer case studies.

## Supabase

The current website uses the existing Supabase browser SDK and published key with existing RLS policies. Public forms write only to existing `site_bookings` and `site_messages` tables. The booking `preferred_time` field is now wired to the existing `preferred_time` column; vehicle details remain in the existing `notes` field to avoid a schema change. Admin role verification and the existing content table remain unchanged; the admin editor now manages the website content stored in the existing content JSON. Never put a service-role key or other secret in browser code.

Use the Supabase Dashboard and existing migrations to manage the service. This project does not add a table or mutate live customer data.

## Asset rights and limitations

See `ASSET_MANIFEST.md`. The owner/source/license provenance of the legacy JPEGs and logo is not available in the repository. The supplied visual reference guided layout only; its Tesla branding, car imagery, and product catalog were not copied. Do not publish claims about customer work or reviews without verification.

## Accessibility and runtime notes

- The car/engine scenes require WebGL; when WebGL or the local module is unavailable, the scene hides and the business information remains readable.
- Canvas supports drag-to-orbit, keyboard camera controls and wheel zoom; engine wheel zoom uses Ctrl+scroll so regular scroll can scrub the timeline. Mobile has on-screen zoom controls. Component buttons isolate technical 3D geometry.
- Animations honor `prefers-reduced-motion`; mobile horizontal storytelling switches to touch scroll-snap.
- Run `node tests/test_engine_assembly.mjs` to instantiate the 3D model and assert component groups/linkages. JSDOM-based accessibility and mocked admin/form checks are run, but browser rendering remains outstanding: the sandbox cannot launch its npm-fetched Chromium because Linux `libnspr4`/`libnss3`/`libnssutil3` shared libraries are absent. Real-device responsiveness, WebGL visual acceptance, touch gestures and rendered contrast need a full browser environment. See `PROJECT_EXECUTION_CHECKLIST.md`.
