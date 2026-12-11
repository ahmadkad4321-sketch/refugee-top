import unittest
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[1]
SITE = "https://ahmadkad4321-sketch.github.io/refugee-top/"


class ImageParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.images = []

    def handle_starttag(self, tag, attrs):
        if tag == "img":
            self.images.append(dict(attrs))


class SiteIntegrityTests(unittest.TestCase):
    def test_sitemap_is_valid_xml(self):
        ET.parse(ROOT / "sitemap.xml")

    def test_sitemap_pages_exist(self):
        tree = ET.parse(ROOT / "sitemap.xml")
        namespace = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}
        for item in tree.findall(".//sm:loc", namespace):
            url = (item.text or "").strip()
            self.assertTrue(url.startswith(SITE), url)
            relative = url[len(SITE):]
            target = ROOT / relative if relative else ROOT / "index.html"
            self.assertTrue(target.is_file(), f"Missing sitemap page: {url}")

    def test_html_pages_do_not_contain_escaped_newline_text(self):
        for page in ROOT.glob("*.html"):
            source = page.read_text(encoding="utf-8")
            self.assertNotIn("\\n", source, f"Literal escaped newline in {page.name}")

    def test_homepage_images_have_dimensions(self):
        parser = ImageParser()
        parser.feed((ROOT / "index.html").read_text(encoding="utf-8"))
        missing = [
            image.get("src", "unknown")
            for image in parser.images
            if not image.get("width") or not image.get("height")
        ]
        self.assertEqual([], missing)

    def test_homepage_uses_one_stylesheet_request(self):
        html = (ROOT / "index.html").read_text(encoding="utf-8")
        css = (ROOT / "style.css").read_text(encoding="utf-8")
        self.assertEqual(1, html.count('rel="stylesheet"'))
        self.assertIn(".quick-links{perspective:1200px}", css)
        self.assertIn(".article-card:hover,.article-card:focus-within", css)

    def test_homepage_uses_photographic_article_covers(self):
        parser = ImageParser()
        parser.feed((ROOT / "index.html").read_text(encoding="utf-8"))
        sources = {image.get("src") for image in parser.images}
        for source in (
            "germany-opportunity.jpg",
            "canada-work.jpg",
            "europe-jobs.jpg",
            "resettlement-support.jpg",
        ):
            self.assertIn(source, sources)
        self.assertTrue(any("upload.wikimedia.org" in source for source in sources))
        self.assertTrue(any("Special:FilePath" in source for source in sources))
        self.assertNotIn("images/germany-opportunity.svg", sources)
        self.assertNotIn("images/canada-work.svg", sources)
        self.assertNotIn("images/europe-jobs.svg", sources)

    def test_404_is_noindex_and_has_required_metadata(self):
        page = (ROOT / "404.html").read_text(encoding="utf-8").lower()
        self.assertIn('name="robots" content="noindex,follow"', page)
        self.assertIn('rel="canonical"', page)
        self.assertIn('name="description"', page)
        self.assertIn("<h1>", page)


if __name__ == "__main__":
    unittest.main()
