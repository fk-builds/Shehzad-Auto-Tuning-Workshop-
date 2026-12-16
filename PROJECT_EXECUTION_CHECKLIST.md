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

## Verification state
- [x] Fresh route/navigation and generated-output tests pass after architecture migration (`python -m unittest discover -s tests -v`, 3 tests). `python build.py`, `python -m py_compile build.py`, Node syntax checks and `git diff --check` also pass.
- [ ] Browser responsive/accessibility/visual review: not verified (Chromium shared libraries unavailable in the prior environment).
- [ ] Live Supabase request: not tested (no test write performed).
- [ ] Public production deployment: not claimed or performed for this architecture change.
