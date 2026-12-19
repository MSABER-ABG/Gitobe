# Backend contract observed for app.answerthis.io

Everything here was **observed from the client** while the site ran: URLs, methods, status codes, response shapes and sample data. It is not the server's source code, database or private logic, which are not reachable from a browser.

Endpoints: 49 · recorded responses: 84 · external hosts: 8

| Method | Host | Path | Status | Calls | GraphQL ops |
|---|---|---|---|---|---|
| GET | (same origin) | `/api-reference/openapi.json` | 200 | 1 | — |
| GET | (same origin) | `/csl-styles.json` | 200 | 1 | — |
| GET | api.rudderstack.com | `/sourceConfig/` | 200 | 1 | — |
| GET | apiv2.answerthis.io | `/api/api/chatgpt/connection` | 200 | 1 | — |
| GET | apiv2.answerthis.io | `/api/api/claude/connection` | 200 | 1 | — |
| GET | apiv2.answerthis.io | `/api/api/documents` | 200 | 1 | — |
| GET | apiv2.answerthis.io | `/api/api/libkey/libraries/all` | 200 | 1 | — |
| GET | apiv2.answerthis.io | `/api/api/libkey/user/library-preference` | 200 | 1 | — |
| GET | apiv2.answerthis.io | `/api/api/mcp/connected-apps` | 200 | 1 | — |
| GET | apiv2.answerthis.io | `/api/api/mcp/connection` | 200 | 1 | — |
| GET | apiv2.answerthis.io | `/api/api/notifications/unread-count` | 200 | 1 | — |
| GET | apiv2.answerthis.io | `/api/api/reader-connections/catalogue/search` | 200 | 1 | — |
| GET | apiv2.answerthis.io | `/api/api/reader-connections/catalogue` | 200 | 1 | — |
| GET | apiv2.answerthis.io | `/api/api/reader-connections` | 200 | 1 | — |
| GET | apiv2.answerthis.io | `/api/api/recents/home` | 200 | 1 | — |
| GET | apiv2.answerthis.io | `/api/api/recents` | 200 | 2 | — |
| GET | apiv2.answerthis.io | `/api/api/teams/all-invitations` | 200 | 1 | — |
| GET | apiv2.answerthis.io | `/api/api/teams` | 200 | 1 | — |
| GET | apiv2.answerthis.io | `/api/api/tenants/memberships` | 200 | 1 | — |
| GET | apiv2.answerthis.io | `/api/billing/receipts` | 200 | 1 | — |
| GET | apiv2.answerthis.io | `/api/current_plan` | 200 | 1 | — |
| GET | apiv2.answerthis.io | `/api/filter-presets` | 200 | 1 | — |
| GET | apiv2.answerthis.io | `/api/invites/me` | 404 | 1 | — |
| GET | apiv2.answerthis.io | `/api/is_logged_in` | 200 | 1 | — |
| GET | apiv2.answerthis.io | `/api/memory` | 200 | 1 | — |
| GET | apiv2.answerthis.io | `/api/onboarding/seed_search` | 200 | 2 | — |
| GET | apiv2.answerthis.io | `/api/plan_change_status` | 200 | 1 | — |
| GET | apiv2.answerthis.io | `/api/projectTree` | 200 | 1 | — |
| GET | apiv2.answerthis.io | `/api/referrals/invited` | 200 | 1 | — |
| GET | apiv2.answerthis.io | `/api/researcher-profile/progress` | 200 | 1 | — |
| GET | apiv2.answerthis.io | `/api/researcher-profile` | 200 | 1 | — |
| GET | apiv2.answerthis.io | `/api/scheduled-answers/saved-research` | 200 | 1 | — |
| GET | apiv2.answerthis.io | `/api/scheduled-answers` | 200 | 1 | — |
| GET | apiv2.answerthis.io | `/api/seats/info` | 200 | 1 | — |
| GET | apiv2.answerthis.io | `/api/usage_limits` | 200 | 1 | — |
| GET | apiv2.answerthis.io | `/api/user/checklist` | 200 | 1 | — |
| GET | apiv2.answerthis.io | `/api/user/onboarding` | 200 | 1 | — |
| GET | apiv2.answerthis.io | `/api/v1/api-keys` | 200 | 1 | — |
| GET | apiv2.answerthis.io | `/api/view_projects` | 200 | 1 | — |
| GET | apiv2.answerthis.io | `/api/{id}` | 200 | 1 | — |
| POST | answerthisdnri.dataplane.rudderstack.com | `/v1/identify` | 200 | 7 | — |
| POST | api-iam.intercom.io | `/messenger/web/ping` | 200 | 3 | — |
| POST | apiv2.answerthis.io | `/api/{id}` | 200 | 2 | — |
| POST | o4510308915478528.ingest.us.sentry.io | `/api/{id}/envelope/` | 200 | 6 | — |
| POST | pagead2.googlesyndication.com | `/ccm/collect` | 200 | 4 | — |
| POST | us.i.posthog.com | `/e/` | 200 | 6 | — |
| POST | us.i.posthog.com | `/flags/` | 200 | 3 | — |
| POST | us.i.posthog.com | `/i/v0/e/` | 200 | 3 | — |
| POST | www.google-analytics.com | `/g/collect` | 204 | 8 | — |

## Files
- `openapi.json`: inferred OpenAPI 3 description (response schemas merged from the samples).
- `samples/`: one real response per endpoint, with a request sample when one was sent.
- `../capture/api.json`: every recorded response; the copy replays it when running (`node serve.mjs`).

## What cannot be recovered from the browser
- Server code, database contents beyond what the pages requested, secrets, background jobs, permissions logic.
- Endpoints this account never called (other roles' features, admin-only routes).
- Write operations were not executed: only requests the page made on its own were recorded.