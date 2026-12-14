# Cloudflare Secure Worker

Cloudflare Worker serving an Access-protected `/secure` endpoint on
`tunnel.naeuntest.com`.

- `/secure` — returns the authenticated user's identity:
  `${EMAIL} authenticated at ${TIMESTAMP} from ${COUNTRY}` (HTML).
  The country is a link to `/secure/${COUNTRY}`.
- `/secure/{CC}` — serves the matching country flag (PNG) from a
  private R2 bucket.

## Stack
- Cloudflare Workers (edge serverless)
- Cloudflare Access (SSO / identity) — email read from the
  `Cf-Access-Jwt-Assertion` header
- `request.cf.country` for geo
- Cloudflare R2 (private bucket, bound as `FLAGS`)

## Deploy
