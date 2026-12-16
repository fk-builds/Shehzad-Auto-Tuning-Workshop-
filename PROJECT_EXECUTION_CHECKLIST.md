# Website architecture implementation checklist (2026-12-16)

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

## Verification state
- [x] Fresh route/navigation, PWA/offline contract, and generated-output tests pass (`python -m unittest discover -s tests -v`, 4 tests). `python build.py`, Python compilation, Node syntax checks, JSON validation, PNG dimension checks and `git diff --check` also pass.
- [ ] Actual browser installability, offline behavior, visual/responsive checks across physical devices: not verified here (Chromium/shared libraries unavailable).
- [ ] Browser responsive/accessibility/visual review: not verified (Chromium shared libraries unavailable in the prior environment).
- [ ] Live Supabase request: not tested (no test write performed).
- [ ] Public production deployment: not claimed or performed for this architecture change.
