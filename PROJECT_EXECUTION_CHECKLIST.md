# Project execution checklist — Shehzad Auto Tuning Workshop

Status values: **NOT STARTED · IN PROGRESS · IMPLEMENTED · TESTED · BLOCKED**. “Implemented” does not imply tested. Browser/visual interaction is not marked tested without a real browser run.

## Phase 1 — Project audit
- [x] Root architecture, framework and runtime inventory — **TESTED**. Static Python HTML generator, no root SPA/Node manifest; details in `PROJECT_AUDIT.md`.
- [x] Existing routes, shared templates and components — **TESTED**. Seven original HTML pages plus separate untouched Veyra subproject.
- [x] Root dependencies/media inventory — **TESTED**. Pillow was the only dependency and has been removed from the root build; local workshop JPEGs/logo recorded in `ASSET_MANIFEST.md`.
- [x] Backend/schema/RLS inventory — **TESTED** from migrations and read-only live column metadata. Existing `site_content`, `site_bookings`, `site_messages`, `site_admin_roles`, media bucket preserved.
- [x] Existing admin, CMS, booking and contact code inventory — **TESTED** by source review; live form submission not written/tested.
- [x] Baseline branch/checkpoint recorded — **TESTED**. Work remains on `arena/b84fc858-shehzad-auto-tuning-workshop`; current baseline before this execution was `d126074`.

## Phase 2 — Reference research and assets
- [x] Three.js runtime selected and locally vendored — **IMPLEMENTED**. `three@0.180.0` from the official npm package, minified module, core dependency and MIT license in `site/vendor/`.
- [x] Original procedural 3D assets — **IMPLEMENTED** in `site/experience.js`; stylized generic car and engine parts are not specific to any manufacturer/vehicle.
- [x] Official docs verification for core Three.js APIs — **IMPLEMENTED**. Inspected upstream r180 API docs for `WebGLRenderer`, `Raycaster`, and `ExtrudeGeometry`; they match the renderer, mesh ray-picking and procedural bevel geometry used here. This is not an exhaustive audit of every API.
- [ ] Research Awwwards/SiteInspire/Godly/Spline/Codrops/GSAP/Framer Motion/Lenis references — **BLOCKED** (these external domains are outside this sandbox’s outbound allowlist; no claim that these sites were researched).
- [ ] License-verifiable downloaded detailed car or engine model — **BLOCKED**. Three.js repository sample Ferrari model was found but its original model license/source was not verified, so it was deliberately not shipped.
- [ ] Existing image/logo origin and license provenance — **BLOCKED** (not recorded in checkout). Retained without new claims; see asset manifest.
- [ ] Real customer project records, before/after pairs, genuine review-source links — **BLOCKED** (none found/verified; pages state this rather than fabricate content).

## Phase 3 — Foundation
- [x] Requested palette: `#07090C`, `#10141A`, `#168BFF`, `#F5F7FA`, `#929BA8`, `#252B34` — **IMPLEMENTED** in `site/style.css`.
- [x] Shared responsive navigation, active page styles, Services menu and full-screen mobile drawer — **IMPLEMENTED**.
- [x] Drawer scroll-lock, Escape close, focus return/trap, inert closed drawer — **IMPLEMENTED** in `site/common.js`; requires browser verification.
- [x] Responsive CSS and reduced-motion behavior — **IMPLEMENTED**; viewport behavior not browser-tested.
- [x] Shared design / static asset loading externalized from each page — **IMPLEMENTED**. HTML output now stays small and loads CSS, JS, Three.js and image files locally.
- [x] Supabase CMS storage/schema/RLS preserved — **TESTED** by schema/code review; admin UI is extended while using the existing content JSON. No schema changes or production customer-data writes.
- [x] Browser SDK is local and pinned — **IMPLEMENTED**. `@supabase/supabase-js` 2.120.1 UMD and MIT license are vendored in `site/vendor/`; avoids runtime dependence on jsDelivr. SDK factory/auth API smoke-tested in Node.
- [x] Unique document titles/descriptions/canonical/OG metadata; LocalBusiness schema; robots and sitemap — **IMPLEMENTED** and static route/metadata checks pass. Rich address/hours schema intentionally omitted because exact location/hours are not verified from an authoritative source.

## Phase 4 — Homepage (13 requested sections)
- [x] 01 Immersive 3D hero, pointer/keyboard rotation, wheel zoom, scroll-driven camera/model, WebGL fallback — **IMPLEMENTED**, visual/interactions not browser-tested.
- [x] 02 Two-track continuous marquee with pause-on-hover and reduced-motion support — **IMPLEMENTED**, loop not browser-tested.
- [x] 03 Signature educational 3D engine experience — **IMPLEMENTED** as an original authored Three.js inline-four component assembly; no sourced third-party CAD model or vehicle fitment is claimed. Component groups use defined assembly-axis offsets, not random mesh separation.
- [x] 04 Scroll-scrubbed eight-phase engine sequence using local GSAP ScrollTrigger; native scroll mapping for reduced-motion/unavailable GSAP, with engine reassembly as the scroll range ends.
- [x] 05 Interactive component anatomy and isolated 3D displays — **IMPLEMENTED** for pistons, head, crankshaft/rods, valves/cams, spark plugs, injectors, throttle body, diagnostic scanner and cleaning concept; drag/orbit, zoom controls, part labels and inspection copy.
- [x] 06 Engine working-cycle animation — **IMPLEMENTED** with slider-crank piston displacement, corresponding rod/crank movement and four-stroke phase labels; educational animation only.
- [x] 07 Throttle butterfly airflow and injector-cleaning concept animations — **IMPLEMENTED**; explicitly illustrative and does not claim live scanner data or an exact proprietary cleaning method.
- [x] 08 Workshop introduction and service list follow the engine sequence. Homepage and generated detail routes now advertise only engine tune-up, computerized diagnostics and throttle-body/injector cleaning; existing CMS service items outside these approved titles are not rendered.
- [x] 09 Diagnostic technology/equipment story uses existing workshop media; asset provenance remains unresolved.
- [x] 07 Pinned vertical-to-horizontal five-panel story with mobile horizontal snap fallback — **IMPLEMENTED** in native scroll code/CSS; clipping and touch behavior not browser-tested.
- [x] 08 CMS media gallery with lightbox and media-detail routes — **IMPLEMENTED**. Images are explicitly not presented as verified customer cases.
- [x] 09 Why-choose section without invented metrics — **IMPLEMENTED**. Existing unverified stat widget removed from the homepage.
- [x] 10 Reviews section — **IMPLEMENTED** as source-linked entries managed in the admin; if none are added, it shows an honest no-reviews-yet state. Genuine review content remains **BLOCKED** until supplied/verified.
- [x] 11 Contact/location section with current CMS address/phone/hours, WhatsApp, and user-provided Google Maps pin — **IMPLEMENTED**. The owner supplied a short Maps URL; the sandbox cannot resolve it, so external pin correctness remains unverified.
- [x] 12 Final cinematic CTA — **IMPLEMENTED**.
- [x] 13 Shared footer with navigation/contact/legal links — **IMPLEMENTED**.

## Phase 5 — 3D / motion
- [x] WebGL Three.js car-like scene and authored parametric inline-four assembly — **IMPLEMENTED** with original mesh geometry; no external unlicensed model asset. Proportions are schematic and do not represent a specific engine.
- [x] Lazy-load Three.js only on pages with 3D canvases, cap DPR, pause offscreen render loop — **IMPLEMENTED**.
- [x] Pointer drag/orbit, zoom, keyboard controls and engine selection — **IMPLEMENTED**, not visually/browser-tested.
- [x] Scroll reveal, marquee, progress indicator, native cross-page view transitions, magnetic CTAs — **IMPLEMENTED** (native navigation view-transition support is browser-dependent).
- [x] Horizontal storytelling pinned on desktop / touch-scroll snap on mobile — **IMPLEMENTED**, browser verification pending.
- [x] Component labels as projected hotspots, component isolation, exploded-view toggle, reset, zoom, cycle, airflow and cleaning controls — **IMPLEMENTED**; browser visual acceptance remains pending.
- [x] Subtle custom desktop cursor and text-mask hero reveal — **IMPLEMENTED** with reduced-motion and coarse-pointer guards; browser visual QA still pending.

## Phase 6 — Inner pages/routes
- [x] `/` — **TESTED** by build and local HTTP 200.
- [x] `/about/` — **TESTED** by static route test and local HTTP 200.
- [x] `/services/` — **TESTED** by static route test and local HTTP 200.
- [x] `/services/computer-engine-tuning/`, `/services/obd-diagnostics/`, `/services/efi-repair/`, `/services/fuel-average-boost/`, `/services/throttle-injector-cleaning/`, `/services/engine-missing-solutions/` — **IMPLEMENTED**; static outputs tested; one nested service URL returned HTTP 200.
- [x] `/technology/` — **TESTED** by static route test and local HTTP 200.
- [x] `/projects/` and `/projects/workshop-media-01/`…`04/` — **IMPLEMENTED**; static outputs tested; sample nested page HTTP 200.
- [x] `/reviews/` — **IMPLEMENTED** with shared source-linked review rendering and an honest empty state; runtime admin editing still requires browser verification.
- [x] `/contact/` — **TESTED** by static route test and local HTTP 200.
- [x] `/book/` — **TESTED** by static route test and local HTTP 200.
- [x] `/faq/`, `/privacy/`, `/terms/` — **TESTED** by static route test and local HTTP 200. Privacy/terms content is plainly identified as a concise draft requiring business/legal review.
- [x] Existing `.html` routes retained for compatibility — **IMPLEMENTED**.
- [ ] Real-browser navigation/back-forward, every direct path at mobile/tablet/desktop — **BLOCKED**. A Chromium package was fetched from npm, but this runtime lacks required system libraries (`libnspr4.so`, `libnss3.so`, `libnssutil3.so`), and outbound access to Debian package mirrors is unavailable, so it cannot launch here.
- [x] Latest engine-lab branch deployment — **PREVIEW READY**. Commit `b7ae29c` is deployed by Vercel as preview `https://shehzad-auto-tuning-workshop-gbv98la7z-fk-builds-projects.vercel.app/` (`READY`, `STAGED`). Production was not promoted or replaced.

## Phase 7 — Functional business system
- [x] Admin-managed content for the current site features — **IMPLEMENTED**. Existing secure admin now edits the homepage's section copy, hero labels, package pricing, contact/map/legal draft fields, services, workflow steps, gallery entries and source-linked reviews via existing `site_content`; admin runtime/auth edits still require browser verification.
- [x] Booking fields: name, phone, vehicle make/model, service, preferred date, preferred time, notes — **IMPLEMENTED**. Vehicle info maps to existing `notes`; preferred time maps to existing `preferred_time`.
- [x] Form validation, pending/disabled state, error/success feedback — **IMPLEMENTED**; no production test insert was performed.
- [x] Contact form remains wired to existing `site_messages` — **IMPLEMENTED**.
- [x] Booking remains wired to existing `site_bookings` and existing RLS — **IMPLEMENTED**; no schema changes.
- [x] WhatsApp business links use the existing CMS phone and fixed prefilled intent text — **IMPLEMENTED**.
- [x] Google Maps links use the owner-provided Maps pin URL — **IMPLEMENTED**. URL was supplied in chat and deployed into homepage/FAQ output; it could not be independently resolved in this sandbox.
- [ ] Actual booking/contact insert and admin inbox round-trip test — **BLOCKED**. User approved an isolated branch, but the created branch metadata reports `is_default: true` and resolves to the production project ref; no write was attempted because isolation could not be confirmed. Do not test-insert into production.

## Phase 8 — Accessibility / mobile / performance
- [x] Responsive layouts and mobile drawer alternative — **IMPLEMENTED**, visual checks blocked.
- [x] Reduced-motion preference support — **IMPLEMENTED**, device/browser test pending.
- [x] Semantics, alt text, keyboardable canvases, labelled component controls, focus trap and live form feedback — **IMPLEMENTED**; full audit not run.
- [x] Three.js local module, delayed import on non-3D pages, lazy gallery images, capped pixel ratio and offscreen rendering pause — **IMPLEMENTED**.
- [ ] Actual WebGL FPS/memory/device testing and mobile GPU fallback verification — **BLOCKED** (no browser/device GPU available). Vercel preview deployment is available for owner-side browser review.
- [x] Static axe-core DOM accessibility scan — **TESTED** on 12 generated routes for WCAG 2/2.1 A/AA (zero violations; contrast rule disabled because JSDOM has no rendered layout).
- [ ] Real screen-reader and rendered color-contrast audit — **BLOCKED** pending a browser/accessibility environment.
- [ ] Legacy media origin/licensing confirmation and image re-encoding — **BLOCKED** pending owner asset provenance.

## Phase 9 — Tests and repair
- [x] Python generator compile and static build — **TESTED** (`BUILD OK`).
- [x] Ten static route/accessibility/metadata/backend/admin contract tests — **TESTED** (`python -m unittest discover -s tests -v`, all passed).
- [x] JavaScript syntax — **TESTED** (`node --check` for common, admin and experience scripts).
- [x] Admin CMS and form behavior — **TESTED WITH MOCKS** using JSDOM: authenticated admin editor persisted map/service/source-linked review/gallery edits to mocked existing `site_content`; booking/contact payloads mapped correctly to existing tables. These are not live Supabase insert/inbox tests.
- [x] Required routes/assets served by local static server — **TESTED**. Local HTTP 200 checked for all top-level routes, sample nested service/project routes, CSS, JS, vendored Three.js, sitemap and robots.
- [x] `git diff --check` — **TESTED**.
- [ ] Browser console, rendered 3D visuals, touch gestures and scroll geometry — **BLOCKED** by missing Chromium system libraries. Live Supabase form insert also intentionally avoided; mocked form behavior passed.

## Phase 10 — Final audit / release
- [x] Architecture, limitations, assets and schema facts documented — **IMPLEMENTED** in `PROJECT_AUDIT.md`, `ASSET_MANIFEST.md`, `README.md`.
- [ ] Full prompt acceptance at actual mobile/tablet/desktop browser widths — **BLOCKED** pending browser environment.
- [ ] Claim of fully complete/production QA — **NOT STARTED**. Do not report 100% completion while the blocked checks/data provenance remain.

## Integrity controls
- Existing workshop business data, CMS, logo, legacy pages and database structures are preserved.
- No actual customer review, repair job, before/after result, exact map pin, or new workshop statistic is invented.
- No Supabase production data was written; no secret/service-role key was introduced.
- The user-provided screenshot informed layout only; no Tesla brand/product content or image was copied.
