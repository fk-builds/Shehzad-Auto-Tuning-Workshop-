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
        booking = (ROOT / "book-appointment/index.html").read_text()
        for field in ['name="name"', 'name="phone"', 'name="car"', 'name="year"', 'name="service"', 'name="date"', 'name="time"', 'name="notes"']:
            self.assertIn(field, booking)
        self.assertIn('not confirm an appointment', booking)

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
