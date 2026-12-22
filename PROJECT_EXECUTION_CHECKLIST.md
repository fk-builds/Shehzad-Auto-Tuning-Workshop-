# Website architecture implementation checklist (2026-12-16)

## Superseding implementation note (2026-12-16)
The earlier 3D scene/gallery checklist entries below are historical and have been reversed at the user's request. Current source removes the public car/engine WebGL scenes and replaces the gallery with a flat 2D accessible image grid. Three.js/GSAP scene assets and runtime dependencies were removed. Verify current implementation with `npm test` and `node tests/test_engine_assembly.mjs`.

## Requested public architecture
- [x] Generator defines the eight primary routes: `/`, `/about/`, `/services/`, `/technology/`, `/pricing/`, `/work/`, `/contact/`, `/book-appointment`.
- [x] Seven-item ordinary navigation: Home, About, Services, Technology, Pricing, Our Work, Contact; appointment remains a separate CTA.
- [x] Appointment CTA in desktop navigation, mobile drawer, homepage hero/final CTA, contact page and footer.
- [x] One Services directory with the six confirmed service titles only; detail routes are not generated for active services.
- [x] Pricing page makes no unverified numeric price claims and directs visitors to request a current quote.
- [x] Work page describes available images as workshop media, not verified customer case studies.
- [x] Technology page includes the existing generic interactive engine illustration; its copy explicitly says it is educational and not live vehicle diagnostic data.
- [x] Appointment request asks name, phone, vehicle make/model, optional year, service, preferred date/time and message; requests do not confirm a slot.
- [x] Existing Supabase booking integration/schema retained; vehicle/year/message are carried into the existing notes field; duplicate submissions guarded client-side.
- [x] Existing contact details and owner-provided map pin retained; social profiles are not presented as verified links.
- [x] Privacy Policy and Terms links retained outside main navigation.
- [x] Existing admin content/gallery controls and Supabase configuration retained; no live database writes or schema changes made.

## Stability and installable web app follow-up
- [x] Added a web app manifest, square 192/512 PNG and SVG icons, standalone display metadata, and an install prompt where supported.
- [x] Added a service worker for same-origin static shell assets and an explicit offline page. It does not cache booking/contact POSTs, CMS data, or admin responses.
- [x] Added safe-area-aware install affordance, visible keyboard focus, touch-sized form controls, overflow-safe layouts, and a mobile override for inline two-column location layouts.
- [x] Added Vercel redirects from retired legacy URLs to their current routes to prevent stale pages/links from breaking.

## Our Work interactive gallery and frontend build
- [x] Historical gallery implementation was replaced at the user's request with the current flat, accessible React + TypeScript image gallery under `components/ui/workshop-gallery.tsx`; no glass-shard or WebGL effect remains.
- [x] Connected Our Work to the existing workshop media library. No stock portrait URLs are loaded, and captions avoid claiming customer case studies.
- [x] Added root Vite/React/Three, TypeScript, Tailwind/PostCSS and shadcn-compatible aliases/config; added a static-site assembly step for Vercel.
- [x] Added `WORKSHOP_WEBAPP_SETUP.md` with component/style paths and repeatable build instructions.

## Verification state
- [x] `npm run build` type-checks and bundles the gallery, regenerates site routes and assembles `dist/`.
- [x] Five static/PWA/gallery checks pass (`npm test`); Node bundle syntax, JSON validation and `git diff --check` pass.
- [ ] Actual browser installability, offline behavior, visual/responsive checks across physical devices: not verified here (Chromium/shared libraries unavailable).
- [ ] Live Supabase request: not tested (no test write performed).
- [ ] Public production deployment: not claimed or performed for this architecture change.
