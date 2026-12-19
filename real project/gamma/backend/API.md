# Backend contract observed for gamma.app

Everything here was **observed from the client** while the site ran: URLs, methods, status codes, response shapes and sample data. It is not the server's source code, database or private logic, which are not reachable from a browser.

Endpoints: 60 · recorded responses: 484 · external hosts: 15

| Method | Host | Path | Status | Calls | GraphQL ops |
|---|---|---|---|---|---|
| GET | (same origin) | `/_next/data/{id}/index.json` | 200 | 1 | — |
| GET | (same origin) | `/api/version` | 200 | 1 | — |
| GET | api.churnkey.co | `/v1/api/orgs/7blc4aqmp/passive/config` | 200 | 1 | — |
| GET | api.gamma.app | `/harness-sessions/for-file` | 200 | 2 | — |
| GET | api.gamma.app | `/harness-sessions/liveness` | 200 | 1 | — |
| GET | api.gamma.app | `/harness-sessions/models` | 200 | 1 | — |
| GET | api.gamma.app | `/harness-sessions/{id}/api/workspace/files/gamma-agent/session/generations/{id}/brief.xml` | 200 | 2 | — |
| GET | api.gamma.app | `/harness-sessions/{id}/api/workspace/files/gamma-agent/session/generations/{id}/publish-g_o1av3qne73ymcjv.json` | 200 | 1 | — |
| GET | api.gamma.app | `/harness-sessions/{id}/api/workspace/files/gamma-agent/session/generations/{id}/publish-g_ptesl6s90uoq5l3.json` | 200 | 1 | — |
| GET | api.gamma.app | `/harness-sessions/{id}/api/workspace/gamma-agent/session/research/runs` | 200 | 2 | — |
| GET | api.gamma.app | `/harness-sessions/{id}/api/workspace/gamma-agent/session` | 400 | 2 | — |
| GET | api.gamma.app | `/harness-sessions/{id}/file-provenance` | 200 | 2 | — |
| GET | api.gamma.app | `/harness-sessions/{id}/preview` | 200 | 2 | — |
| GET | api.gamma.app | `/harness-sessions` | 200 | 1 | — |
| GET | api.gamma.app | `/knock/token` | 200 | 1 | — |
| GET | api.gamma.app | `/media/{id}` | 200 | 1 | — |
| GET | api.gamma.app | `/template-library/templates/suggested` | 200 | 1 | — |
| GET | api.gamma.app | `/template-library/workspace-templates` | 200 | 1 | — |
| GET | api.gamma.app | `/user` | 200 | 1 | — |
| GET | cdn-staging.gamma.app | `/_app_static/icons/v0/arrow-right.svg` | 200 | 1 | — |
| GET | cdn.gamma.app | `/_app_static/icons/v0/brain.svg` | 200 | 1 | — |
| GET | cdn.gamma.app | `/_app_static/icons/v0/chart-diagram.svg` | 403 | 1 | — |
| GET | cdn.gamma.app | `/_app_static/icons/v0/database.svg` | 200 | 1 | — |
| GET | cdn.gamma.app | `/_app_static/icons/v0/expand.svg` | 200 | 1 | — |
| GET | cdn.gamma.app | `/_app_static/icons/v0/file.svg` | 200 | 1 | — |
| GET | cdn.gamma.app | `/_app_static/icons/v0/globe.svg` | 200 | 1 | — |
| GET | cdn.gamma.app | `/_app_static/icons/v0/language.svg` | 200 | 1 | — |
| GET | cdn.gamma.app | `/_app_static/icons/v0/microphone.svg` | 200 | 1 | — |
| GET | cdn.gamma.app | `/_app_static/icons/v0/robot.svg` | 200 | 1 | — |
| GET | cdn.gamma.app | `/_app_static/icons/v0/rocket.svg` | 200 | 1 | — |
| GET | cdn.gamma.app | `/_app_static/icons/v0/scanner-gun.svg` | 200 | 1 | — |
| GET | cdn.gamma.app | `/_app_static/icons/v0/shapes.svg` | 200 | 1 | — |
| GET | clientsdk.launchdarkly.com | `/sdk/evalx/{id}/contexts/{id}` | 200 | 2 | — |
| GET | clientsdk.launchdarkly.com | `/sdk/goals/{id}` | 200 | 1 | — |
| GET | iconscdn.pictographic.ai | `/image/6EMg7gxGgDKokh4fAwe2Dr.svg` | 200 | 1 | — |
| GET | iconscdn.pictographic.ai | `/image/CzAvrznZqvmlCIZiR0vG.svg` | 200 | 1 | — |
| GET | iconscdn.pictographic.ai | `/image/RysGX9yxXeb2xPR8mCVnTc.svg` | 200 | 1 | — |
| GET | iconscdn.pictographic.ai | `/image/ptofMu1Fkw6ssAEeGRSD.svg` | 200 | 1 | — |
| GET | iconscdn.pictographic.ai | `/image/uTVLGH76Oo4k6Gy6NUQh.svg` | 200 | 1 | — |
| POST | ai.api.gamma.app | `/ai/v2/render-generation` | 201 | 3 | — |
| POST | ai.api.gamma.app | `/graphql` | 200 | 1 | query AvailableStyledImageModels |
| POST | api-iam.intercom.io | `/messenger/web/launcher_settings` | 200 | 7 | — |
| POST | api-iam.intercom.io | `/messenger/web/metrics` | 200 | 11 | — |
| POST | api-iam.intercom.io | `/messenger/web/ping` | 200 | 46 | — |
| POST | api.canny.io | `/api/changelog/getNewEntryIDs` | 200 | 1 | — |
| POST | api.canny.io | `/api/company/getDomainHashes/{id}` | 200 | 1 | — |
| POST | api.canny.io | `/api/users/identify` | 200 | 1 | — |
| POST | api.gamma.app | `/graphql` | 200 | 68 | query Products<br>query GetWorkspace<br>query GetFolders<br>query getCredits<br>query GetFiles<br>query AgentSavedBrands<br>query GetTemplateFilesForWorkspace<br>query GetWorkspaceSubscription<br>query GetSkills<br>query GetWorkspaceConnectorAccessSettings<br>query GetMcpIntegrations<br>query GetWorkspaceInviteCode<br>query GetUserSavedMedia<br>query GetWorkspaceMediaLibrary<br>query BrandDashboardBrands<br>query BrandDashboardArchivedBrands<br>query GetUnownedFolderCount<br>query GetDesignSessions<br>query GetDocGenerations<br>query GetThemes<br>query GetWorkspaceFonts<br>query GetGlobalFonts<br>query GetFileFolder<br>query AgentRefDocMetadata<br>query GetFileAccessRequests<br>query GetFileThemeData<br>query GetDocBrief<br>query GetWorkspaceMembers<br>query WorkspaceAccessLinkFileStats<br>query GetIconLibraries<br>query WorkspaceSSOOrganization<br>query GetContentCenterNotice<br>query GetUnownedFolders<br>query GetPublicApiKeys<br>query GetDocGeneration |
| POST | api.gamma.app | `/hmac/generate` | 201 | 1 | — |
| POST | browser-intake-datadoghq.com | `/api/v2/logs` | 202 | 2 | — |
| POST | events.api.gamma.app | `/v1/i` | 200 | 25 | — |
| POST | events.api.gamma.app | `/v1/p` | 200 | 25 | — |
| POST | events.api.gamma.app | `/v1/t` | 200 | 115 | — |
| POST | events.api.gamma.app | `/v1/user-context` | 200 | 1 | — |
| POST | events.launchdarkly.com | `/events/bulk/{id}` | 202 | 74 | — |
| POST | events.launchdarkly.com | `/events/diagnostic/{id}` | 202 | 24 | — |
| POST | multiplayer.api.gamma.app | `/a7db3qcvpqjh3s6/verify/{id}` | 200 | 1 | — |
| POST | multiplayer.api.gamma.app | `/sqrbjq01fllsjwq/verify/{id}` | 200 | 1 | — |
| POST | o698378.ingest.us.sentry.io | `/api/{id}/envelope/` | 200 | 29 | — |
| PUT | api.knock.app | `/v1/users/de0de0de0de0de0de0de0de0de0de0de` | 200 | 1 | — |

## Files
- `openapi.json`: inferred OpenAPI 3 description (response schemas merged from the samples).
- `samples/`: one real response per endpoint, with a request sample when one was sent.
- `../capture/api.json`: every recorded response; the copy replays it when running (`node serve.mjs`).

## What cannot be recovered from the browser
- Server code, database contents beyond what the pages requested, secrets, background jobs, permissions logic.
- Endpoints this account never called (other roles' features, admin-only routes).
- Write operations were not executed: only requests the page made on its own were recorded.