# Refugee Top

A multilingual Arabic, German and English information website about immigration, asylum and job opportunities.

## Current structure
- `index.html` — responsive homepage and translated homepage interface/cards
- `style.css` — responsive design (1 column on mobile, 2 on tablet, 3 on desktop)
- `script.js` — language switching, translated article cards, search and mobile navigation
- Four dated editorial guides with official source links
- `privacy.html`, `contact.html`, `impressum.html` — transparency and legal information
- `robots.txt` and `sitemap.xml` — crawler guidance and sitemap

## AI assistant (development branch)
- `assistant.html`, `assistant.css`, `assistant.js` — experimental assistant interface; the API URL remains unconfigured until the backend is deployed.
- `worker/` — Cloudflare Worker backend scaffold; requires account setup, secrets, a Rate Limiting namespace, and a production model ID.
- `knowledge/sources.json` — initial directory of official source portals, not a complete global legal knowledge base.
- Chat persistence is intentionally disabled in the MVP. Opt-in persistent saving remains a later phase requiring a retention period, deletion workflow, lawful-basis review, and explicit consent UI.
- The assistant must not be activated until privacy notice, provider retention, rate limits, source citation behavior, and live tests are reviewed.

## Publish with GitHub Pages
The site is configured for the repository root on the `main` branch.
Expected URL: https://ahmadkad4321-sketch.github.io/refugee-top/

## Editorial and legal notes
The homepage interface and article cards support Arabic, German and English. Full article bodies are currently Arabic and are labeled accordingly; do not imply that the full articles are translated.
The Impressum page intentionally identifies missing legal details instead of inventing a full legal name or a serviceable address. Complete and verify those details before commercial operation or advertising.
The website is informational and does not guarantee visas, jobs, or resettlement. Verify every time-sensitive claim against the linked official source before republishing.
