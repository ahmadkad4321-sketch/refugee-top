import json
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

class AssistantFoundationTests(unittest.TestCase):
    def test_assistant_page_has_privacy_acknowledgement_and_no_storage_claim(self):
        page = (ROOT / "assistant.html").read_text(encoding="utf-8")
        self.assertIn('id="rt-privacy-ack"', page)
        self.assertIn("لا تُحفظ المحادثات", page)
        self.assertIn('href="privacy.html"', page)
        self.assertIn('src="analytics-consent.js"', page)
        self.assertIn('id="rt-language"', page)
        script = (ROOT / "assistant.js").read_text(encoding="utf-8")
        self.assertIn("Deutsch", page)
        self.assertIn("English", page)
        self.assertIn("currentLanguage", script)

    def test_browser_api_url_is_unconfigured_by_default(self):
        script = (ROOT / "assistant.js").read_text(encoding="utf-8")
        self.assertIn("YOUR-WORKER-NAME", script)
        self.assertIn("لن يرسل", script) if "لن يرسل" in script else self.assertIn("المساعد قيد الإعداد", script)

    def test_worker_uses_non_persistent_response_and_required_web_search(self):
        worker = (ROOT / "worker/src/index.js").read_text(encoding="utf-8")
        self.assertIn("store: false", worker)
        self.assertIn('tool_choice: "required"', worker)
        self.assertIn('type: "web_search"', worker)
        self.assertIn("RATE_LIMITER", worker)
        self.assertNotIn("console.log", worker)

    def test_source_registry_is_valid_and_uses_https(self):
        data = json.loads((ROOT / "knowledge/sources.json").read_text(encoding="utf-8"))
        self.assertGreaterEqual(len(data["sources"]), 8)
        for source in data["sources"]:
            self.assertTrue(source["url"].startswith("https://"))
            self.assertEqual(source["priority"], "primary")

if __name__ == "__main__":
    unittest.main()
