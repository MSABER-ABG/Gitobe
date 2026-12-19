# Backend contract observed for aitutor-parent.abg-mynd.com

Everything here was **observed from the client** while the site ran: URLs, methods, status codes, response shapes and sample data. It is not the server's source code, database or private logic, which are not reachable from a browser.

Endpoints: 34 · recorded responses: 38 · external hosts: 1

| Method | Host | Path | Status | Calls | GraphQL ops |
|---|---|---|---|---|---|
| GET | (same origin) | `/assets/i18n/translation_en.json` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/ace-common/api/etl/pipelines` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/ace-common/api/languages/enabled` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/ace-common/api/menus/portal-order/current-user` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/ace-common/api/menus` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/ace-common/api/portals/default-language/current` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/ace-common/api/portals` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/ace-common/api/security/screen` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/ace-common/api/smtp-configuration` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/ace-common/api/user-groups` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/ace-common/api/{id}/connections` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/ace-common/api/{id}/providers` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/case-rule-common/api/generic/module-config` | 404 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/event/api/v1/events/my` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/learner/api/guardians/{id}/learners` | 403 | 2 | — |
| GET | aitutor-api.abg-mynd.com | `/learner/api/guardians/{id}/{id}` | 403 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/learner/api/parent-reports` | 403 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/new-case-mgmt/casemanagement//api/case/getModuleList` | 404 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/new-case-mgmt/casemanagement//api/generic/{id}` | 404 | 2 | — |
| GET | aitutor-api.abg-mynd.com | `/sc/api/auth/refreshToken` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/sc/api/authority/isAddRoleAllowed` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/sc/api/authority/isAddUserAllowed` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/sc/api/role/get-access-filter` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/sc/api/role/get-roles-list` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/sc/api/role/undefined/get-role/false` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/sc/api/user/get-password-policy` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/sc/api/user/get-unMappedCompany` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/sc/api/user/get-user-profile` | 200 | 1 | — |
| POST | aitutor-api.abg-mynd.com | `/sc/api/role/get-count` | 200 | 1 | — |
| POST | aitutor-api.abg-mynd.com | `/sc/api/role/get-roles` | 200 | 1 | — |
| POST | aitutor-api.abg-mynd.com | `/sc/api/user/list` | 200 | 3 | — |
| POST | aitutor-api.abg-mynd.com | `/sc/api/user/total` | 200 | 1 | — |
| POST | aitutor-api.abg-mynd.com | `/sc/api/user/{id}` | 200 | 1 | — |
| POST | aitutor-api.abg-mynd.com | `/{id}/api/in-app/count` | 200 | 1 | — |

## Files
- `openapi.json`: inferred OpenAPI 3 description (response schemas merged from the samples).
- `samples/`: one real response per endpoint, with a request sample when one was sent.
- `../capture/api.json`: every recorded response; the copy replays it when running (`node serve.mjs`).

## What cannot be recovered from the browser
- Server code, database contents beyond what the pages requested, secrets, background jobs, permissions logic.
- Endpoints this account never called (other roles' features, admin-only routes).
- Write operations were not executed: only requests the page made on its own were recorded.