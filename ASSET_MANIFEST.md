# Asset manifest

| Asset | Source / license | Local location | Intended use |
|---|---|---|---|
| Three.js 0.180.0 (minified ES module + core module) | Official Three.js npm package (`three@0.180.0`), MIT; license text included | `site/vendor/three.module.min.js`, `site/vendor/three.core.min.js`, `site/vendor/THREE-LICENSE.txt` | WebGL renderer for the original procedural car and generic engine scenes |
| Supabase JS 2.120.1 UMD | Official `@supabase/supabase-js` npm package; MIT; license text included | `site/vendor/supabase.umd.js`, `site/vendor/SUPABASE-LICENSE.txt` | Locally hosted SDK for existing Supabase CMS, admin and form requests |
| Procedural generic vehicle geometry | Authored in this project; no make/model representation claimed | `site/experience.js` | Interactive 3D hero, orbit/drag, scroll-responsive model orientation |
| Parametric educational inline-four engine assembly | Authored as Three.js mesh geometry in this project; schematic dimensions and component relationships, not a sourced CAD scan or vehicle-specific fitment | `site/experience.js` | Scroll-scrubbed exploded assembly; piston/crank/valve animation; selectable and isolatable component inspection, scanner, throttle airflow, injector-cleaning concept |
| GSAP 3.15.1 and ScrollTrigger 3.15.1 | npm package `gsap@3.15.1`; Standard 'no charge' license as identified by package metadata; local license reference included | `site/vendor/gsap.min.js`, `site/vendor/ScrollTrigger.min.js`, `site/vendor/GSAP-LICENSE.txt` | ScrollTrigger progression for the educational engine timeline; native scroll fallback when reduced motion is preferred |
| Existing workshop media | Existing repository files; source/photographer/license provenance not included in repository | `imgs/car.jpg`, `imgs/hero.jpg`, `imgs/tech1.jpg`, `imgs/tech2.jpg` | Existing CMS imagery/gallery. Not labeled as verified client work |
| Existing business mark | Existing repository file; provenance/license not recorded | `logo2.png` | Brand mark |
| Google font import | Removed; no remote font dependency in the revised stylesheet | — | System font fallbacks only |
| User reference screenshot | Supplied in this conversation; not copied or used as an asset | Not stored | Layout and visual interaction inspiration only |

## Outstanding provenance

The original owner/source and reuse rights for the four pre-existing JPEGs and logo are not documented in the checkout. They are retained as existing project assets rather than newly sourced stock. Replace them with owner-confirmed material if rights cannot be established. No third-party vehicle model, logos, review data, or customer project imagery has been added.
