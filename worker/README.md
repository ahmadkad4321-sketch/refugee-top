# Refugee Top AI – API Worker

This worker is a private backend for the static GitHub Pages site. It is not deployed by GitHub Pages.

## Current MVP behavior
- Accepts one question per request; it does not persist conversation history.
- Uses the OpenAI Responses API with web search.
- Sends `store: false` to avoid Responses API application-state storage.
- Returns answer text and URL citations when provided by the API.
- Enforces an origin allowlist, message-size limit, timeout, and Cloudflare rate-limit binding.
- Does not accept attachments, account identifiers, or user profile fields.

## Required setup (manual account access required)
1. Create a Cloudflare Worker named `refugee-top-ai`.
2. Create a Rate Limiting namespace; replace the placeholder namespace ID in `wrangler.toml`.
3. Set `ALLOWED_ORIGINS` to the exact production origin.
4. Choose a production Responses API model and set `OPENAI_MODEL`.
5. Add the API key as a Cloudflare secret:
   `npx wrangler secret put OPENAI_API_KEY`
6. Deploy with Wrangler from this directory.
7. Test OPTIONS and POST from the approved site origin, and verify blocked origins receive 403.
8. Set the Worker URL in `assistant.js` only after the endpoint is deployed and tested.

## Privacy and retention
- The worker does not write prompts or answers to a database, KV, analytics, or console logs.
- The API request sets `store: false`. OpenAI's API abuse-monitoring retention is a separate provider control and may be up to 30 days by default. Zero Data Retention requires provider approval and eligibility; do not promise it unless the account is approved and configured.
- The current web UI discloses transmission to the AI provider and says Refugee Top does not persist chat in this MVP.
- The user's requested opt-in conversation saving is NOT implemented yet. Do not enable storage until a retention period, deletion workflow, lawful basis, database region, and updated privacy notice are approved and tested.
- The public frontend must not contain the API key.

## Deployment blocker
A Cloudflare account, Worker deployment permissions, Rate Limiting namespace ID, API key, selected model, and final cost limits are needed. Do not deploy until these are configured.
