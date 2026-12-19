# Backend contract observed for aitutor-admin.abg-mynd.com

Everything here was **observed from the client** while the site ran: URLs, methods, status codes, response shapes and sample data. It is not the server's source code, database or private logic, which are not reachable from a browser.

Endpoints: 61 · recorded responses: 73 · external hosts: 1

| Method | Host | Path | Status | Calls | GraphQL ops |
|---|---|---|---|---|---|
| GET | (same origin) | `/assets/i18n/translation_en.json` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/ace-common/api/languages/enabled` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/ace-common/api/menus/portal-order/current-user` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/ace-common/api/menus` | 200 | 2 | — |
| GET | aitutor-api.abg-mynd.com | `/ace-common/api/portals/default-language/current` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/ace-common/api/security/screen` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/ace-common/api/smtp-configuration` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/ace-common/api/user-groups` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/assessment/api/v1/assessments/admin/list-summary` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/assessment/api/v1/assessments/all` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/assessment/api/v1/game-content/all` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/assessment/api/v1/{id}/admin/exams/discrepancies` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/avatar/api/v1/avatar` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/avatar/api/v1/language/all` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/chat/api/noise-dictionary/category/all` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/chat/api/noise-dictionary/logs` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/chat/api/noise-dictionary` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/chat/api/out-of-scope` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/chat/api/v1/dashboard/admin` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/chat/api/v1/user-experience` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/chat/chat/api/v1/language/active` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/course/api/v1/cohort-learners/cohort/{id}` | 200 | 6 | — |
| GET | aitutor-api.abg-mynd.com | `/course/api/v1/cohorts` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/course/api/v1/courses/all` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/course/api/v1/courses/class/{id}/learner/{id}/enrollment-status` | 200 | 3 | — |
| GET | aitutor-api.abg-mynd.com | `/course/api/v1/reports/admin/counts` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/instructor/api/instructors` | 200 | 2 | — |
| GET | aitutor-api.abg-mynd.com | `/instructor/api/v1/guidance/all` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/instructor/api/v1/reports/admin/counts` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/learner/api/learners` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/learner/api/program-enrollments` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/learner/api/v1/reports/admin/counts` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/learner/api/v1/reports/admin/learners-per-school` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/program/api/learning-objectives` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/program/api/lessons` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/program/api/program-stages` | 200 | 2 | — |
| GET | aitutor-api.abg-mynd.com | `/program/api/programs` | 200 | 2 | — |
| GET | aitutor-api.abg-mynd.com | `/program/api/schools/all` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/program/api/schools` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/program/api/subjects` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/program/api/topics` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/sc/api/authority/isAddRoleAllowed` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/sc/api/authority/isAddUserAllowed` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/sc/api/role/get-access-filter` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/sc/api/role/get-roles-list` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/sc/api/role/undefined/get-role/false` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/sc/api/user/get-password-policy` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/sc/api/user/get-unMappedCompany` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/sc/api/user/get-user-profile` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/system/api/v1/faq-categories/all` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/system/api/v1/faq-categories` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/system/api/v1/faqs/all` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/system/api/v1/platform-features` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/system/api/v1/subjects` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/system/api/v1/terms` | 200 | 1 | — |
| GET | aitutor-api.abg-mynd.com | `/system/api/v1/{id}/all` | 200 | 1 | — |
| POST | aitutor-api.abg-mynd.com | `/sc/api/role/get-count` | 200 | 1 | — |
| POST | aitutor-api.abg-mynd.com | `/sc/api/role/get-roles` | 200 | 2 | — |
| POST | aitutor-api.abg-mynd.com | `/sc/api/user/list` | 200 | 1 | — |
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