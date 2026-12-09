#!/usr/bin/env python3
"""Lightweight quality checks for the Refugee Top static website."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse
import re
import sys
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
SITE = "https://ahmadkad4321-sketch.github.io/refugee-top/"

class PageAudit(HTMLParser):
    def __init__(self):
        super().__init__()
        self.title = False
        self.description = False
        self.canonical = False
        self.h1_count = 0
        self.refs = []
        self.in_title = False

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "title":
            self.in_title = True
        if tag == "h1":
            self.h1_count += 1
        if tag == "meta" and attrs.get("name", "").lower() == "description":
            self.description = bool(attrs.get("content", "").strip())
        if tag == "link" and attrs.get("rel", "").lower() == "canonical":
            self.canonical = bool(attrs.get("href", "").strip())
        for key in ("href", "src"):
            value = attrs.get(key, "").strip()
            if value:
                self.refs.append(value)

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False

    def handle_data(self, data):
        if self.in_title and data.strip():
            self.title = True

def local_target(value, current_file):
    parsed = urlparse(value)
    if parsed.scheme or parsed.netloc or value.startswith("#") or value.startswith("data:"):
        return None
    raw_path = parsed.path
    if not raw_path:
        return None
    if raw_path.startswith("/refugee-top/"):
        raw_path = raw_path[len("/refugee-top/"):]
    elif raw_path.startswith("/"):
        raw_path = raw_path.lstrip("/")
    target = (ROOT / raw_path) if raw_path else ROOT
    if not raw_path:
        target = ROOT / "index.html"
    elif target.is_dir():
        target = target / "index.html"
    return target

def is_verification_page(path):
    name = path.name.lower()
    return (
        name.startswith("google")
        or re.fullmatch(r"[a-f0-9]{20,}\\.html", name) is not None
    )

def main():
    errors = []
    pages = sorted(p for p in ROOT.glob("*.html") if not is_verification_page(p))
    if not pages:
        errors.append("No HTML pages found.")

    for page in pages:
        parser = PageAudit()
        try:
            parser.feed(page.read_text(encoding="utf-8"))
        except Exception as exc:
            errors.append(f"{page.name}: HTML could not be parsed: {exc}")
            continue
        if not parser.title:
            errors.append(f"{page.name}: missing or empty <title>.")
        if not parser.description:
            errors.append(f"{page.name}: missing meta description.")
        if not parser.canonical:
            errors.append(f"{page.name}: missing canonical URL.")
        consent_script_found = any(
            urlparse(ref).path.rsplit("/", 1)[-1] == "analytics-consent.js"
            for ref in parser.refs
        )
        if not consent_script_found:
            errors.append(f"{page.name}: missing analytics-consent.js privacy control.")
        if parser.h1_count == 0:
            errors.append(f"{page.name}: missing H1 heading.")
        for ref in parser.refs:
            target = local_target(ref, page)
            if target is not None and not target.exists():
                errors.append(f"{page.name}: broken local reference '{ref}'.")

    robots = ROOT / "robots.txt"
    sitemap = ROOT / "sitemap.xml"
    if not robots.exists() or SITE + "sitemap.xml" not in robots.read_text(encoding="utf-8"):
        errors.append("robots.txt must reference the public sitemap.xml URL.")

    if not sitemap.exists():
        errors.append("sitemap.xml is missing.")
    else:
        try:
            tree = ET.parse(sitemap)
            ns = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}
            for node in tree.findall(".//sm:loc", ns):
                url = (node.text or "").strip()
                if not url.startswith(SITE):
                    errors.append(f"sitemap.xml: URL is outside the configured site: {url}")
                    continue
                rel = url[len(SITE):]
                target = ROOT / rel if rel else ROOT / "index.html"
                if not target.exists():
                    errors.append(f"sitemap.xml: listed page does not exist: {url}")
        except ET.ParseError as exc:
            errors.append(f"sitemap.xml is invalid XML: {exc}")

    if errors:
        print("SITE CHECK FAILED")
        for error in errors:
            print(f"- {error}")
        return 1
    print(f"SITE CHECK PASSED: {len(pages)} HTML pages, local links/assets and sitemap checked.")
    return 0

if __name__ == "__main__":
    sys.exit(main())
