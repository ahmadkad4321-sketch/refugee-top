# Refugee Top AI – API Worker

This Worker is the backend for the static GitHub Pages site. GitHub Pages does not run this backend.

## Current MVP behavior
- Accepts one question per request; conversation history is not persisted.
- Uses the OpenAI Responses API with web search.
- Sends `store: false` to avoid Responses API application-state storage.
- Returns answer text and URL citations when provided by the API.
- Enforces an origin allowlist, message-size limit, timeout, and Cloudflare rate-limit binding.
- Does not accept attachments, account identifiers, or user profile fields.

## Required setup (manual account access required)
1. Connect the GitHub repository to a Cloudflare Worker project and select the intended development branch before the first deployment.
2. Set the Worker project root directory to `worker`, so Wrangler reads this directory's `wrangler.toml` and resolves `src/index.js`.
3. In `wrangler.toml`, confirm `ALLOWED_ORIGINS` is the exact production site origin.
4. The Rate Limiting binding uses the modern `[[ratelimits]]` Wrangler configuration. Its `namespace_id` is a positive integer chosen by the account owner and must be unique within that Cloudflare account. The current value `12122026` is a proposed identifier; verify it is not already used by another Worker before deployment. The limit is approximate and is applied separately in each Cloudflare location.
5. Confirm that `OPENAI_MODEL` is available to the API project and review billing and spending controls.
6. Add `OPENAI_API_KEY` as a Cloudflare Worker secret. Never put it in GitHub or browser JavaScript. With Wrangler, run `npx wrangler secret put OPENAI_API_KEY` from this directory; alternatively use the Worker's Secrets dashboard.
7. Deploy only after the branch, root directory, rate-limit identifier, model, secret, and cost controls have been checked.
8. Test OPTIONS and POST from the approved site origin, and verify blocked origins receive 403.
9. Set the Worker URL in `assistant.js` only after the endpoint is deployed and tested.

## Privacy and retention
- The Worker does not write prompts or answers to a database, KV, analytics, or console logs.
- The API request sets `store: false`. OpenAI API abuse-monitoring retention is a separate provider control and may be up to 30 days by default. Zero Data Retention requires provider approval and eligibility; do not promise it unless the account is approved and configured.
- The current web UI discloses transmission to the AI provider and says Refugee Top does not persist chat in this MVP.
- Opt-in conversation saving is NOT implemented. Do not enable storage until a retention period, deletion workflow, lawful basis, database region, and updated privacy notice are approved and tested.
- The public frontend must never contain the API key.

## Deployment blockers
Do not deploy until the account owner has verified the rate-limit namespace identifier, configured the OpenAI secret, confirmed model access and billing limits, and checked the selected Git branch and Worker root directory.
