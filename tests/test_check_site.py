import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))

from check_site import is_verification_page


class VerificationPageTests(unittest.TestCase):
    def test_google_verification_file(self):
        self.assertTrue(is_verification_page(Path("google123.html")))

    def test_hex_verification_file(self):
        self.assertTrue(is_verification_page(Path("a" * 20 + ".html")))

    def test_regular_article_is_not_excluded(self):
        self.assertFalse(is_verification_page(Path("article-example.html")))

    def test_short_hex_name_is_not_excluded(self):
        self.assertFalse(is_verification_page(Path("a" * 19 + ".html")))

    def test_uppercase_verification_name(self):
        self.assertTrue(is_verification_page(Path(("A" * 20) + ".HTML")))


if __name__ == "__main__":
    unittest.main()
