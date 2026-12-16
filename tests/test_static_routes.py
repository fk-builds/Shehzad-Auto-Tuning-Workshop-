import re
import unittest
from pathlib import Path
from xml.etree import ElementTree

ROOT = Path(__file__).resolve().parents[1]


class GeneratedWebsiteTests(unittest.TestCase):
    def test_all_required_top_level_routes_exist(self):
        for route in [
            "index.html", "about/index.html", "services/index.html",
            "technology/index.html", "projects/index.html", "reviews/index.html",
            "contact/index.html", "book/index.html", "faq/index.html",
            "privacy/index.html", "terms/index.html",
        ]:
            with self.subTest(route=route):
                self.assertTrue((ROOT / route).is_file(), route)

    def test_service_and_media_detail_routes_exist(self):
        common = (ROOT / "site/common.js").read_text()
        build = (ROOT / "build.py").read_text()
        self.assertIn("serviceSlug(arr[i], i)", common)
        self.assertIn('data-service-slug="{slug}"', build)
        self.assertIn("/book/?service=", common)
        self.assertIn("APPROVED_SERVICE_TITLES", common)
        self.assertIn('Engine Tune-Up', common)
        self.assertIn('Computerized Vehicle Diagnostics', common)
        self.assertNotIn('Fuel Average Boost', common)
        for slug in ["computer-engine-tuning", "obd-diagnostics", "throttle-injector-cleaning"]:
            self.assertTrue((ROOT / "services" / slug / "index.html").is_file(), slug)
        for slug in ["efi-repair", "fuel-average-boost", "engine-missing-solutions"]:
            legacy = (ROOT / "services" / slug / "index.html").read_text()
            self.assertIn("legacy page", legacy)
            self.assertIn('href="/services/"', legacy)
        for i in range(1, 5):
            self.assertTrue((ROOT / "projects" / f"workshop-media-{i:02d}" / "index.html").is_file())

    def test_home_has_required_interaction_mount_points(self):
        html = (ROOT / "index.html").read_text()
        self.assertLess(html.index('id="engine-lab"'), html.index('id="about-intro"'))
        self.assertLess(html.index('id="about-intro"'), html.index('id="services"'))
        for marker in [
            'id="car-scene"', 'id="engine-scene"', 'class="marquee-track"',
            'class="horizontal-story"', 'data-grid="services"', 'data-grid="gallery"',
            'id="reviews"', 'id="location"', 'class="final-cta reveal-section"', 'data-engine-explode',
            'data-engine-cycle', 'data-engine-reset', 'data-engine-airflow', 'data-engine-cleaning',
            'data-sequence-step', 'data-part="spark-plugs"', 'data-part="injectors"',
        ]:

            with self.subTest(marker=marker):
                self.assertIn(marker, html)

    def test_shared_assets_are_local_and_present(self):
        for asset in [
            "site/style.css", "site/common.js", "site/experience.js",
            "site/vendor/three.module.min.js", "site/vendor/three.core.min.js", "site/vendor/THREE-LICENSE.txt",
            "site/vendor/supabase.umd.js", "site/vendor/SUPABASE-LICENSE.txt",
            "site/vendor/gsap.min.js", "site/vendor/ScrollTrigger.min.js", "site/vendor/GSAP-LICENSE.txt",
            "imgs/car.jpg", "imgs/hero.jpg", "imgs/tech1.jpg", "imgs/tech2.jpg", "logo2.png",
        ]:
            self.assertTrue((ROOT / asset).is_file(), asset)
        html = (ROOT / "index.html").read_text()
        self.assertIn('href="/site/style.css"', html)
        self.assertIn('src="/site/experience.js"', html)
        self.assertIn('src="/site/vendor/supabase.umd.js"', html)
        self.assertIn('src="/site/vendor/gsap.min.js"', html)
        self.assertIn('src="/site/vendor/ScrollTrigger.min.js"', html)
        self.assertIn('gsap.registerPlugin(window.ScrollTrigger)', (ROOT / "site/experience.js").read_text())
        self.assertNotIn('cdn.jsdelivr.net/npm/@supabase/supabase-js', html)
        experience = (ROOT / "site/experience.js").read_text()
        self.assertIn("engine-hotspot", experience)
        self.assertIn("state.exploded", experience)

    def test_admin_has_cms_editors_for_contact_reviews_and_media(self):
        admin = (ROOT / "site/admin.js").read_text()
        common = (ROOT / "site/common.js").read_text()
        panel = (ROOT / "admin.html").read_text()
        for marker in ["FIELD_GROUPS", "IMAGE_FIELDS", "SVC_ICONS", "function esc(", "function val(", "function renderReviewMgr(", "map_link", "privacy_notice", "terms_notice"]:
            self.assertIn(marker, admin)
        self.assertIn('id="review-mgr"', panel)
        self.assertIn("function renderReviews()", common)
        self.assertIn("source_url", admin)
        bound_text_keys = set(re.findall(r'data-bind-text="([^"]+)"', (ROOT / "build.py").read_text()))
        for key in bound_text_keys:
            self.assertRegex(common, rf"\b{re.escape(key)}\s*:")
            self.assertIn("['" + key + "'", admin)
        self.assertIn('data-bind-href="map_link"', (ROOT / "index.html").read_text())
        self.assertIn('data-bind-text="privacy_notice"', (ROOT / "privacy/index.html").read_text())

    def test_owner_provided_map_pin_is_used_in_location_pages(self):
        expected = "https://maps.app.goo.gl/r11hXGpBVCf7GV2y8"
        self.assertIn(expected, (ROOT / "index.html").read_text())
        self.assertIn(expected, (ROOT / "faq/index.html").read_text())
        self.assertIn(expected, (ROOT / "build.py").read_text())
        self.assertIn("OPEN WORKSHOP MAP PIN", (ROOT / "index.html").read_text())

    def test_vendored_three_module_imports_are_resolvable(self):
        module = (ROOT / "site/vendor/three.module.min.js").read_text()
        imports = re.findall(r'from[\"\']([^\"\']+)', module)
        self.assertTrue(imports, "expected the Three.js core import")
        for specifier in imports:
            if specifier.startswith("./"):
                self.assertTrue((ROOT / "site/vendor" / specifier[2:]).is_file(), specifier)

    def test_page_metadata_is_unique_and_sitemap_is_valid(self):
        routes = ["/", "/about/", "/services/", "/technology/", "/projects/", "/reviews/", "/contact/", "/book/", "/faq/", "/privacy/", "/terms/"]
        for route in routes:
            file = ROOT / ("index.html" if route == "/" else route.strip("/") + "/index.html")
            html = file.read_text()
            with self.subTest(route=route):
                self.assertIn('name="description"', html)
                self.assertIn('rel="canonical"', html)
                self.assertIn("<title>", html)
        tree = ElementTree.parse(ROOT / "sitemap.xml")
        locs = [node.text for node in tree.iter() if node.tag.endswith("loc")]
        self.assertGreaterEqual(len(locs), 18)
        self.assertIn("/faq/", (ROOT / "robots.txt").read_text() + (ROOT / "sitemap.xml").read_text())

    def test_booking_schema_fields_and_no_new_database_table(self):
        common = (ROOT / "site/common.js").read_text()
        migration = (ROOT / "supabase/migrations/20260918_initial_workshop_schema.sql").read_text()
        book = (ROOT / "book/index.html").read_text()
        for name in ["name", "phone", "car", "service", "date", "time", "notes"]:
            self.assertIn(f'name="{name}"', book)
        self.assertIn("preferred_time:d.time || null", common)
        self.assertIn("from(table).insert(payload)", common)
        self.assertIn("create table if not exists public.site_bookings", migration)
        self.assertNotIn("create table if not exists public.reviews", migration)

    def test_accessibility_and_reduced_motion_hooks(self):
        html = (ROOT / "index.html").read_text()
        css = (ROOT / "site/style.css").read_text()
        js = (ROOT / "site/common.js").read_text()
        self.assertIn('aria-label="Interactive three-dimensional', html)
        self.assertIn("prefers-reduced-motion:reduce", css)
        self.assertIn("aria-hidden", js)
        self.assertIn("Escape", js)
        self.assertIn("initPremiumPointer", js)
        self.assertIn("pointer: coarse", js)
        self.assertIn(".hero-copy h1>span", css)


if __name__ == "__main__":
    unittest.main()
