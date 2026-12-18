import unittest
from pathlib import Path
from xml.etree import ElementTree

ROOT = Path(__file__).resolve().parents[1]

class GeneratedWebsiteTests(unittest.TestCase):
    def test_eight_primary_routes_and_sitemap(self):
        routes = ["index.html", "about/index.html", "services/index.html", "technology/index.html", "pricing/index.html", "work/index.html", "contact/index.html", "book-appointment/index.html"]
        for route in routes:
            with self.subTest(route=route): self.assertTrue((ROOT / route).is_file())
        xml = ElementTree.parse(ROOT / "sitemap.xml")
        locs = [x.text for x in xml.iter() if x.tag.endswith("}loc")]
        self.assertTrue(any("/pricing/" in x for x in locs))
        self.assertTrue(any("/book-appointment" in x for x in locs))

    def test_navigation_and_appointment_fields(self):
        html = (ROOT / "index.html").read_text()
        for label in ["Home", "About", "Services", "Technology", "Pricing", "Our Work", "Contact"]:
            self.assertIn(f">{label}<", html)
        self.assertIn('href="/book-appointment"', html)
        self.assertIn('aria-label="Primary navigation"', html)
        self.assertIn('aria-current="page"', html)
        self.assertNotIn('Shahzad Ustaad', html)
        self.assertNotIn('Asif Ustaad', html)
        self.assertIn('aria-haspopup="dialog"', html)
        self.assertIn('nav.is-scrolled', (ROOT / "site/style.css").read_text())
        self.assertIn('data-open-drawer', html)
        nav_start = html.index('<nav class="nav"')
        nav_end = html.index('</nav>', nav_start)
        nav_markup = html[nav_start:nav_end]
        ordered_labels = ['Home', 'About', 'Technology', 'Services', 'Pricing', 'Gallery', 'Contact']
        positions = [nav_markup.index(f'>{label}</a>') for label in ordered_labels]
        self.assertEqual(positions, sorted(positions))
        self.assertIn('class="btn btn-red nav-appointment" href="/book-appointment"', nav_markup)
        self.assertIn('class="site-theme-wrap nav-theme"', nav_markup)
        self.assertIn('id="site-theme-control-desktop" data-pull-theme="site"', nav_markup)
        self.assertIn('id="site-theme-control-mobile" data-pull-theme="site"', html)
        self.assertIn('class="drawer-theme"', html)
        css = (ROOT / "site/style.css").read_text()
        self.assertIn('--nav-accent:#aff33e', css)
        self.assertIn('grid-template-columns:minmax(190px,1fr) auto minmax(190px,1fr)', css)
        self.assertIn('body #drawer.show{transform:translateX(0)}', css)
        self.assertIn('body #drawer .d-admin svg{display:block;width:14px;height:14px;flex:0 0 14px;color:currentColor}', css)
        self.assertIn('body>.topbar{display:none!important}', css)
        self.assertNotIn('site-banner', css)
        self.assertNotIn('initSiteBanner', (ROOT / "site/common.js").read_text())
        self.assertNotIn("+ topbar() +", (ROOT / "build.py").read_text())
        self.assertIn('min-height:64px', css)
        self.assertIn('border-radius:999px!important', css)
        self.assertNotIn('@keyframes drawer-link-in', css)
        self.assertIn("grid-template-rows:46px minmax(230px,1fr) 136px", css)
        self.assertIn("min-height:auto;padding:44px 14px 30px", css)
        self.assertIn("overflow-x:auto;overflow-y:hidden", css)
        self.assertIn("touch-action:pan-y", css)
        self.assertIn("engine-hotspot:not(.is-active)", css)
        self.assertIn("prefers-reduced-motion:reduce", css)
        scene = (ROOT / "site/experience.js").read_text()
        self.assertIn("getPropertyValue('--primary')", scene)
        self.assertIn("accentColor()", scene)
        booking = (ROOT / "book-appointment/index.html").read_text()
        for field in ['name="name"', 'name="phone"', 'name="car"', 'name="year"', 'name="service"', 'name="date"', 'name="time"', 'name="notes"']:
            self.assertIn(field, booking)
        self.assertIn('not confirm an appointment', booking)

    def test_editorial_design_is_loaded_on_public_routes(self):
        routes = ["index.html", "about/index.html", "services/index.html", "technology/index.html", "work/index.html", "pricing/index.html", "contact/index.html", "book-appointment/index.html", "faq/index.html", "privacy/index.html", "terms/index.html"]
        for route in routes:
            html = (ROOT / route).read_text()
            with self.subTest(route=route):
                self.assertIn('/site/design-system.css', html)
                self.assertIn('/site/page-compositions.css', html)
        design = (ROOT / "site/design-system.css").read_text()
        compositions = (ROOT / "site/page-compositions.css").read_text()
        self.assertIn("--paper:#fff", design)
        self.assertIn("--lime:#6fdb6f", design)
        self.assertIn("@media(min-width:1121px)", design)
        self.assertIn("@media(max-width:1120px)", design)
        self.assertIn(".about-story-grid", compositions)
        self.assertIn(".technology-panels", compositions)
        self.assertIn(".booking-route", compositions)
        self.assertIn(".gallery>*:nth-child", compositions)
        self.assertIn("prefers-reduced-motion:reduce", compositions)
        motion = (ROOT / "site/experience.js").read_text()
        self.assertIn("main .booking-route", motion)
        self.assertIn(".editorial-reveal", motion)
        self.assertIn("data-engine-explode", (ROOT / "technology/index.html").read_text())

    def test_homepage_has_four_accessible_banners(self):
        html = (ROOT / "index.html").read_text()
        self.assertIn('data-banner-viewport', html)
        self.assertIn('data-banner-controls', html)
        self.assertIn('aria-label="Featured workshop banners"', html)
        self.assertIn('data-banner-prev', html)
        self.assertIn('data-banner-next', html)
        script = (ROOT / "site/common.js").read_text()
        self.assertIn('function initHomeBanners()', script)
        self.assertIn("prefers-reduced-motion: reduce", script)
        self.assertIn('bannerSlides: [', script)
        self.assertIn('function renderHomeBanners()', script)
        self.assertIn('item.type===\'video\'', script)
        css = (ROOT / "site/style.css").read_text()
        self.assertIn("height:calc(100svh - 112px)", css)
        self.assertIn("height:calc(100svh - 92px)", css)

    def test_pwa_shell_and_device_fallbacks(self):
        import json
        manifest = json.loads((ROOT / "manifest.webmanifest").read_text())
        self.assertEqual(manifest["display"], "standalone")
        self.assertTrue((ROOT / "service-worker.js").is_file())
        worker = (ROOT / "service-worker.js").read_text()
        self.assertIn("request.method !== 'GET'", worker)
        self.assertIn("offline.html", worker)
        css = (ROOT / "site/style.css").read_text()
        self.assertIn("@media(max-width:760px)", css)
        self.assertIn("grid-template-columns:minmax(0,1fr)!important", css)
        self.assertIn('id="site-theme-control-desktop"', (ROOT / "index.html").read_text())
        self.assertIn('id="site-theme-control-mobile"', (ROOT / "index.html").read_text())
        self.assertIn('data-pull-theme="site"', (ROOT / "work/index.html").read_text())
        self.assertIn('html[data-site-theme="light"]', css)
        for route in ["index.html", "about/index.html", "services/index.html", "technology/index.html", "pricing/index.html", "work/index.html", "contact/index.html", "book-appointment/index.html"]:
            self.assertIn('rel="manifest" href="/manifest.webmanifest"', (ROOT / route).read_text())
        redirects = json.loads((ROOT / "vercel.json").read_text())["redirects"]
        self.assertTrue(any(item["source"] == "/packages/" and item["destination"] == "/pricing/" for item in redirects))

    def test_workshop_media_glass_gallery_bundle(self):
        component = (ROOT / "components/ui/hanging-glass-gallery.tsx").read_text()
        self.assertIn("export function shatter", component)
        self.assertIn("RoomEnvironment", component)
        self.assertIn("prefers-reduced-motion", component)
        self.assertIn("hgg-fallback", component)
        self.assertNotIn("kedhar-components.pages.dev", component)
        work = (ROOT / "work/index.html").read_text()
        self.assertIn('data-hanging-glass-gallery', work)
        self.assertIn('/site/generated/hanging-glass-gallery.js', work)
        self.assertTrue((ROOT / "site/generated/hanging-glass-gallery.js").is_file())
        mount = (ROOT / "src/gallery-widget.tsx").read_text()
        self.assertIn("document.readyState !== 'complete'", mount)
        self.assertIn("await window.SA_READY", mount)
        self.assertIn("/imgs/car.jpg", mount)
        self.assertIn("/imgs/tech2.jpg", mount)
        self.assertTrue((ROOT / "dist/work/index.html").is_file())
        self.assertTrue((ROOT / "dist/site/generated/hanging-glass-gallery.js").is_file())

    def test_simple_brand_palette_is_consistent(self):
        css = (ROOT / "site/style.css").read_text()
        self.assertIn("--background: #fbfcf8", css)
        self.assertIn("--primary: #e51d2a", css)
        self.assertIn("--sidebar: #ffffff", css)
        self.assertIn("--background: #020617", css)
        self.assertIn("--chart-2: #3b82f6", css)
        self.assertIn("--color-chart-5: var(--chart-5)", css)
        self.assertIn("--bg:var(--background)", css)
        self.assertIn("--red:var(--primary)", css)
        self.assertIn("--red:#e51d2a", css)
        self.assertNotIn("#b99a6b", css)
        self.assertNotIn("#d0b78e", css)
        self.assertIn("--nav-accent:#aff33e", css)
        self.assertIn("#e51d2a", css)
        self.assertIn("backdrop-filter:blur(22px) saturate(118%)", css)
        self.assertIn(".experience-gallery .g-item", css)
        self.assertIn("html[data-site-theme=\"dark\"] body", css)
        self.assertIn("body #drawer.show{transform:translateX(0)}", css)
        self.assertIn("@media(prefers-reduced-motion:reduce){body nav.nav", css)
        self.assertIn("@keyframes liquid-metal-rotate", css)
        self.assertIn("conic-gradient(from var(--liquid-metal-angle)", css)
        self.assertIn("#app-view.admin-app .admin-shortcuts button", css)
        self.assertNotIn("#edff39", css)
        self.assertNotIn("#edff39", css)

    def test_admin_dashboard_workflows_and_responsive_controls(self):
        admin = (ROOT / "admin.html").read_text()
        script = (ROOT / "site/admin.js").read_text()
        css = (ROOT / "site/style.css").read_text()
        self.assertIn('data-go-tab="book"', admin)
        self.assertIn('data-export="bookings"', admin)
        self.assertIn('id="book-search"', admin)
        self.assertIn('id="msg-search"', admin)
        self.assertIn('/site/generated/admin-theme.js', admin)
        self.assertIn('id="admin-theme-control"', admin)
        self.assertTrue((ROOT / "components/ui/pull-cord.tsx").is_file())
        theme_widget = (ROOT / "src/admin-theme-widget.tsx").read_text()
        self.assertIn("sa_admin_theme", theme_widget)
        self.assertIn("setLight", theme_widget)
        self.assertTrue((ROOT / "site/generated/admin-theme.js").is_file())
        self.assertIn('data-admin-theme="light"', css)
        self.assertIn('data-status-book', script)
        self.assertIn('data-status-msg', script)
        self.assertIn('function exportCsv', script)
        self.assertIn('Advanced content fields', script)
        self.assertIn('.admin-shortcuts', css)
        self.assertIn('@media(max-width:600px)', css)

    def test_confirmed_services_and_engine_disclaimer(self):
        common = (ROOT / "site/common.js").read_text()
        for service in ["Computerized Vehicle Diagnostics", "Engine Tune-Up", "Fuel Injector Cleaning", "Spark Plug Cleaning/Inspection", "Throttle Body Cleaning", "Silencer Cleaning"]:
            self.assertIn(service, common)
        tech = (ROOT / "technology/index.html").read_text()
        self.assertIn('id="engine-scene"', tech)
        self.assertIn('not vehicle-specific', tech)
        pricing = (ROOT / "pricing/index.html").read_text()
        self.assertIn('Price not published', pricing)

if __name__ == "__main__": unittest.main()
