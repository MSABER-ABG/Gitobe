# البروتوكولات المرصودة في gamma.app
تحليل محلي لما سجّله Gitobe فعلًا: ردود HTTP وإطارات WebSocket. لا اتصال بأي طرف خارجي.
## ملخص
- REST/JSON: 382
- GraphQL: 69
- XML: 20
- HTML: 12
- Text: 1
- WebSocket: 49 اتصال
## تفاصيل HTTP (غير المعتاد فقط)
| الطلب | البروتوكول | الحالة | الحجم | التفاصيل |
|---|---|---|---|---|
| POST `/__proxy/api.canny.io/api/changelog/getNewEntryIDs` | REST/JSON | 200 | 106 | envelope="result" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 1412 | operation="Products"، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 965 | operation="GetWorkspace"، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 85 | operation="GetFolders"، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 206 | operation="getCredits"، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 15151 | operation="GetFiles"، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 23 | operation="AgentSavedBrands"، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 136 | operation="GetTemplateFilesForWorkspace"، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 31 | operation="GetWorkspaceSubscription"، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 23 | operation="GetSkills"، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 214 | operation="GetWorkspaceConnectorAccessSettings"، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 32 | operation="GetMcpIntegrations"، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 51 | operation="GetWorkspaceInviteCode"، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 34015 | operation="GetFiles"، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 42405 | operation="GetUserSavedMedia"، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 45292 | operation="GetWorkspaceMediaLibrary"، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 41789 | operation="GetWorkspaceMediaLibrary"، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 23 | operation="BrandDashboardBrands"، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 23 | operation="BrandDashboardArchivedBrands"، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 34 | operation="GetUnownedFolderCount"، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 31 | operation="GetDesignSessions"، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 38310 | operation="GetDocGenerations"، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 8285 | operation=null، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 23 | operation="GetThemes"، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 22 | operation="GetWorkspaceFonts"، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 226321 | operation="GetGlobalFonts"، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 884967 | operation="GetThemes"، kind="query" |
| GET `/__proxy/api.gamma.app/harness-sessions/2026-11-08T02-34-52-285Z_2ee36` | XML | 200 | 11042 | — |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 97 | operation="GetFileFolder"، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 386 | operation="AgentRefDocMetadata"، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 154 | operation="GetFileAccessRequests"، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 10209 | operation=null، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 4709 | operation="GetFileThemeData"، kind="query" |
| GET `/__proxy/cdn-staging.gamma.app/_app_static/icons/v0/arrow-right.svg?ct` | XML | 200 | 441 | — |
| GET `/__proxy/cdn.gamma.app/_app_static/icons/v0/file.svg?ctx=accessory-img` | XML | 200 | 581 | — |
| GET `/__proxy/cdn.gamma.app/_app_static/icons/v0/brain.svg?ctx=accessory-im` | XML | 200 | 1717 | — |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 154 | operation="GetFileAccessRequests"، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 150 | operation="GetDocBrief"، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 9074 | operation=null، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 4709 | operation="GetFileThemeData"، kind="query" |
| GET `/__proxy/cdn.gamma.app/_app_static/icons/v0/shapes.svg?ctx=accessory-i` | XML | 200 | 709 | — |
| GET `/__proxy/cdn.gamma.app/_app_static/icons/v0/scanner-gun.svg?ctx=access` | XML | 200 | 1149 | — |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 154 | operation="GetFileAccessRequests"، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 150 | operation="GetDocBrief"، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 19310 | operation=null، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 14540 | operation="GetFileThemeData"، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 154 | operation="GetFileAccessRequests"، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 150 | operation="GetDocBrief"، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 19326 | operation=null، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 14540 | operation="GetFileThemeData"، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 154 | operation="GetFileAccessRequests"، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 150 | operation="GetDocBrief"، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 9589 | operation=null، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 4709 | operation="GetFileThemeData"، kind="query" |
| GET `/__proxy/cdn.gamma.app/_app_static/icons/v0/robot.svg?ctx=accessory-im` | XML | 200 | 1119 | — |
| GET `/__proxy/cdn.gamma.app/_app_static/icons/v0/database.svg?ctx=accessory` | XML | 200 | 1095 | — |
| GET `/__proxy/cdn.gamma.app/_app_static/icons/v0/microphone.svg?ctx=accesso` | XML | 200 | 662 | — |
| GET `/__proxy/cdn.gamma.app/_app_static/icons/v0/language.svg?ctx=accessory` | XML | 200 | 1198 | — |
| GET `/__proxy/cdn.gamma.app/_app_static/icons/v0/rocket.svg?ctx=accessory-i` | XML | 200 | 1085 | — |
| GET `/__proxy/cdn.gamma.app/_app_static/icons/v0/expand.svg?ctx=accessory-i` | XML | 200 | 655 | — |
| GET `/__proxy/cdn.gamma.app/_app_static/icons/v0/globe.svg?ctx=accessory-im` | XML | 200 | 1113 | — |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 154 | operation="GetFileAccessRequests"، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 150 | operation="GetDocBrief"، kind="query" |
| GET `/__proxy/cdn.gamma.app/_app_static/icons/v0/chart-diagram.svg?ctx=acce` | XML | 403 | 263 | — |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 9120 | operation=null، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 4709 | operation="GetFileThemeData"، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 154 | operation="GetFileAccessRequests"، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 150 | operation="GetDocBrief"، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 12341 | operation=null، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 363 | operation="AgentRefDocMetadata"، kind="query" |
| GET `/__proxy/api.gamma.app/harness-sessions/2026-11-08T02-34-06-408Z_2e310` | XML | 200 | 11536 | — |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 97 | operation="GetFileFolder"، kind="query" |
| GET `/__proxy/iconscdn.pictographic.ai/image/ptofMu1Fkw6ssAEeGRSD.svg?strok` | XML | 200 | 4505 | — |
| GET `/__proxy/iconscdn.pictographic.ai/image/CzAvrznZqvmlCIZiR0vG.svg?strok` | XML | 200 | 4850 | — |
| GET `/__proxy/iconscdn.pictographic.ai/image/uTVLGH76Oo4k6Gy6NUQh.svg?strok` | XML | 200 | 2243 | — |
| GET `/__proxy/iconscdn.pictographic.ai/image/RysGX9yxXeb2xPR8mCVnTc.svg?str` | XML | 200 | 2983 | — |
| GET `/__proxy/iconscdn.pictographic.ai/image/6EMg7gxGgDKokh4fAwe2Dr.svg?str` | XML | 200 | 2746 | — |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 154 | operation="GetFileAccessRequests"، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 31 | operation="GetWorkspaceSubscription"، kind="query" |
| POST `/__proxy/api.gamma.app/graphql` | GraphQL | 200 | 1064 | operation="GetWorkspaceMembers"، kind="query" |
## WebSocket
### wss://api.gamma.app/graphql
- الإطارات: 174 (واردة 49 · صادرة 125)
- النمط: GraphQL over WebSocket
- تسلسل الرسائل: → connection_init  ← connection_ack  → subscribe  → connection_init  ← connection_ack  → subscribe  → connection_init  ← connection_ack  → subscribe  → connection_init  ← connection_ack  → subscribe  → connection_init  ← connection_ack
- → subscribe × 55
- → connection_init × 26
- ← connection_ack × 26
- ← next × 13
### wss://nexus-websocket-a.intercom.io/pubsub/5-kX6GSw4Ie8bb2eYdm79KH_-iTNU_Gk5kI6V3muZppyp3N
- الإطارات: 4 (واردة 0 · صادرة 4)
- النمط: غير محدد
### wss://nexus-websocket-a.intercom.io/pubsub/5-FPPs539IEmAKdWXqRDUWkJXLFi3Eg9u2NFxx94lMmmxE0
- الإطارات: 3 (واردة 0 · صادرة 3)
- النمط: غير محدد
### wss://nexus-websocket-a.intercom.io/pubsub/5-e1ZoAar4O844oCgwi_eUqlRTfh-RQ2aLV1zsAruTPP_ze
- الإطارات: 3 (واردة 0 · صادرة 3)
- النمط: غير محدد
### wss://nexus-websocket-a.intercom.io/pubsub/5-kzaEER1_OPQNN6WSckyQ8KA17CYT4pWF9oGa6lSDZrbER
- الإطارات: 3 (واردة 0 · صادرة 3)
- النمط: غير محدد
### wss://nexus-websocket-a.intercom.io/pubsub/5-kKIHw37nA2MFapIplffTis2i_evBDgt3dI3dLV6a_qRUW
- الإطارات: 3 (واردة 0 · صادرة 3)
- النمط: غير محدد
### wss://nexus-websocket-a.intercom.io/pubsub/5-BNN_1s8t1v2OZy2psgdXGi4XSqwcNO3SjLYj-ssA2ee-2
- الإطارات: 3 (واردة 0 · صادرة 3)
- النمط: غير محدد
### wss://multiplayer.api.gamma.app/?DOC_ID=a7db3qcvpqjh3s6&SCHEMA_VERSION=198&SHARE_TOKEN=
- الإطارات: 26 (واردة 13 · صادرة 13)
- النمط: Binary frames
### wss://multiplayer.api.gamma.app/?DOC_ID=g_ptesl6s90uoq5l3&SHARE_TOKEN=
- الإطارات: 20 (واردة 9 · صادرة 11)
- النمط: Binary frames
### wss://api.knock.app/ws/v1/websocket?user_token=eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdW
- الإطارات: 3 (واردة 1 · صادرة 2)
- النمط: غير محدد
- تسلسل الرسائل: → 7  ← 7  → null
- → 7 × 1
- ← 7 × 1
- → null × 1
### wss://multiplayer.api.gamma.app/?DOC_ID=a7db3qcvpqjh3s6&SCHEMA_VERSION=198&SHARE_TOKEN=&HA
- الإطارات: 12 (واردة 7 · صادرة 5)
- النمط: Binary frames
### wss://multiplayer.api.gamma.app/?DOC_ID=sqrbjq01fllsjwq&SCHEMA_VERSION=198&SHARE_TOKEN=
- الإطارات: 30 (واردة 16 · صادرة 14)
- النمط: Binary frames
### wss://multiplayer.api.gamma.app/?DOC_ID=g_b8iuanu3o9otlvs&SHARE_TOKEN=
- الإطارات: 22 (واردة 12 · صادرة 10)
- النمط: Binary frames
### wss://api.knock.app/ws/v1/websocket?user_token=eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdW
- الإطارات: 2 (واردة 1 · صادرة 1)
- النمط: غير محدد
- تسلسل الرسائل: → 7  ← 7
- → 7 × 1
- ← 7 × 1
### wss://nexus-websocket-a.intercom.io/pubsub/5-4lxJj8VGmypRT5sKETqr4Tu3Uo2VY54UvlY4r0tCfpMen
- الإطارات: 3 (واردة 0 · صادرة 3)
- النمط: غير محدد
### wss://nexus-websocket-a.intercom.io/pubsub/5-d8eR1ORD8166WLUFA20WNqUUXYtTrdVHQLt-5GGBfHmvq
- الإطارات: 3 (واردة 0 · صادرة 3)
- النمط: غير محدد
### wss://multiplayer.api.gamma.app/?DOC_ID=wxaybcuubb8tgxc&SCHEMA_VERSION=198&SHARE_TOKEN=
- الإطارات: 18 (واردة 9 · صادرة 9)
- النمط: Binary frames
### wss://multiplayer.api.gamma.app/?DOC_ID=g_vtfzp0injrn2bsn&SHARE_TOKEN=
- الإطارات: 8 (واردة 4 · صادرة 4)
- النمط: Binary frames، Protobuf frames
### wss://api.knock.app/ws/v1/websocket?user_token=eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdW
- الإطارات: 2 (واردة 1 · صادرة 1)
- النمط: غير محدد
- تسلسل الرسائل: → 7  ← 7
- → 7 × 1
- ← 7 × 1
### wss://multiplayer.api.gamma.app/?DOC_ID=k1rbh6lhna91r2r&SCHEMA_VERSION=198&SHARE_TOKEN=
- الإطارات: 17 (واردة 6 · صادرة 11)
- النمط: Binary frames
### wss://multiplayer.api.gamma.app/?DOC_ID=g_o63bwmicp701bhb&SHARE_TOKEN=
- الإطارات: 11 (واردة 4 · صادرة 7)
- النمط: Binary frames، Protobuf frames
### wss://nexus-websocket-a.intercom.io/pubsub/5-YLaT0uTqfrFuiSBbEFb1xbw_u5o5lWkvxOMQoayFR-lvz
- الإطارات: 3 (واردة 0 · صادرة 3)
- النمط: غير محدد
### wss://api.knock.app/ws/v1/websocket?user_token=eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdW
- الإطارات: 2 (واردة 1 · صادرة 1)
- النمط: غير محدد
- تسلسل الرسائل: → 7  ← 7
- → 7 × 1
- ← 7 × 1
### wss://multiplayer.api.gamma.app/?DOC_ID=k1rbh6lhna91r2r&SCHEMA_VERSION=198&SHARE_TOKEN=&HA
- الإطارات: 15 (واردة 9 · صادرة 6)
- النمط: Binary frames
### wss://multiplayer.api.gamma.app/?DOC_ID=w40b7v4t9w2ijfy&SCHEMA_VERSION=198&SHARE_TOKEN=
- الإطارات: 25 (واردة 13 · صادرة 12)
- النمط: Binary frames
### wss://multiplayer.api.gamma.app/?DOC_ID=g_yrnp1uwlgyyndeq&SHARE_TOKEN=
- الإطارات: 15 (واردة 8 · صادرة 7)
- النمط: Binary frames
### wss://nexus-websocket-a.intercom.io/pubsub/5-WhC5wkJ4Oj8hJ42mKoIlIaA6EB8VxVZ4vCx3l21HF30b4
- الإطارات: 3 (واردة 0 · صادرة 3)
- النمط: غير محدد
### wss://api.knock.app/ws/v1/websocket?user_token=eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdW
- الإطارات: 2 (واردة 1 · صادرة 1)
- النمط: غير محدد
- تسلسل الرسائل: → 7  ← 7
- → 7 × 1
- ← 7 × 1
### wss://multiplayer.api.gamma.app/?DOC_ID=2zcltv2g018zary&SCHEMA_VERSION=198&SHARE_TOKEN=
- الإطارات: 25 (واردة 13 · صادرة 12)
- النمط: Binary frames
### wss://multiplayer.api.gamma.app/?DOC_ID=g_g98gmazzkbwodgx&SHARE_TOKEN=
- الإطارات: 15 (واردة 8 · صادرة 7)
- النمط: Binary frames
### wss://api.knock.app/ws/v1/websocket?user_token=eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdW
- الإطارات: 2 (واردة 1 · صادرة 1)
- النمط: غير محدد
- تسلسل الرسائل: → 7  ← 7
- → 7 × 1
- ← 7 × 1
### wss://nexus-websocket-a.intercom.io/pubsub/5-xiO5u_eUK57UzHh0LE3KeDKu9ZZQO8EVxhJ9rMCTBnD4o
- الإطارات: 3 (واردة 0 · صادرة 3)
- النمط: غير محدد
### wss://multiplayer.api.gamma.app/?DOC_ID=y9pzpe04ef5hp4f&SCHEMA_VERSION=198&SHARE_TOKEN=
- الإطارات: 26 (واردة 13 · صادرة 13)
- النمط: Binary frames
### wss://multiplayer.api.gamma.app/?DOC_ID=g_mmzf5tq0jkh7vgc&SHARE_TOKEN=
- الإطارات: 17 (واردة 8 · صادرة 9)
- النمط: Binary frames، Protobuf frames
### wss://api.knock.app/ws/v1/websocket?user_token=eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdW
- الإطارات: 2 (واردة 1 · صادرة 1)
- النمط: غير محدد
- تسلسل الرسائل: → 7  ← 7
- → 7 × 1
- ← 7 × 1
### wss://multiplayer.api.gamma.app/?DOC_ID=ofakfg3tierj4he&SCHEMA_VERSION=198&SHARE_TOKEN=
- الإطارات: 26 (واردة 14 · صادرة 12)
- النمط: Binary frames
### wss://multiplayer.api.gamma.app/?DOC_ID=g_o1av3qne73ymcjv&SHARE_TOKEN=
- الإطارات: 15 (واردة 8 · صادرة 7)
- النمط: Binary frames
### wss://api.knock.app/ws/v1/websocket?user_token=eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdW
- الإطارات: 2 (واردة 1 · صادرة 1)
- النمط: غير محدد
- تسلسل الرسائل: → 7  ← 7
- → 7 × 1
- ← 7 × 1
### wss://nexus-websocket-a.intercom.io/pubsub/5-SvN0TU0PLea02uRYi2vtns096JNadLvC-8esZS558SdW0
- الإطارات: 3 (واردة 0 · صادرة 3)
- النمط: غير محدد
### wss://nexus-websocket-a.intercom.io/pubsub/5---hL2g17RiB1Vi8pfNV6-LjwTYBRN12MryhUBt0gCDufN
- الإطارات: 3 (واردة 0 · صادرة 3)
- النمط: غير محدد
### wss://nexus-websocket-a.intercom.io/pubsub/5-hukuYfKzGd-TB1nHbuerILVKus3RQwHp12cHz-Ht4aUYV
- الإطارات: 3 (واردة 0 · صادرة 3)
- النمط: غير محدد
### wss://nexus-websocket-a.intercom.io/pubsub/5-ixr7kQyUCu4PFZW6u0raexKcmuhKwyxOUoNS0IWuDl5Wv
- الإطارات: 3 (واردة 0 · صادرة 3)
- النمط: غير محدد
### wss://nexus-websocket-a.intercom.io/pubsub/5-Q0dB2hMeHy1t2dVsKrruJDa2G2qv8ejYLEt8yL2EhNaY-
- الإطارات: 3 (واردة 0 · صادرة 3)
- النمط: غير محدد
### wss://nexus-websocket-a.intercom.io/pubsub/5-JRVzMUo5MITKVXXAwdFKV0rZZSgvNBCjf0Je_n3C1b6Ra
- الإطارات: 3 (واردة 0 · صادرة 3)
- النمط: غير محدد
### wss://nexus-websocket-a.intercom.io/pubsub/5-X22dYeSFxB6FI-oaq0KJXVC-LbnJp0iRzS4M8DigTHoDu
- الإطارات: 3 (واردة 0 · صادرة 3)
- النمط: غير محدد
### wss://nexus-websocket-a.intercom.io/pubsub/5-c0-M5Jqj6kykboWn8fKJ79guzkSLVptArQGLs594fvESt
- الإطارات: 3 (واردة 0 · صادرة 3)
- النمط: غير محدد
### wss://nexus-websocket-a.intercom.io/pubsub/5-vurAXIwYcbwbPcVWbwqU64YeP4QjGDl82Y0OqyhmhmDZG
- الإطارات: 3 (واردة 0 · صادرة 3)
- النمط: غير محدد
### wss://nexus-websocket-a.intercom.io/pubsub/5-qsiBXqSfd7AdzQ95OdvKXQE0tZopJFDnAmIGfgbg-cXMp
- الإطارات: 3 (واردة 0 · صادرة 3)
- النمط: غير محدد
### wss://nexus-websocket-a.intercom.io/pubsub/5-tuCjnJr9dPjFzbJT9XsCNYYCiTU8SAIhx3Z5CWx9zzNhh
- الإطارات: 2 (واردة 0 · صادرة 2)
- النمط: غير محدد
## حدود
- يُستنتج الشكل من العيّنات المسجّلة فقط. ما لم يرسله الموقع أثناء الاستخراج لا يظهر.
- فكّ protobuf بلا ملف .proto يعطي أرقام الحقول وأنواعها السلكية فقط، دون أسماء.
- المحتوى المشفّر أو المضغوط يُوسَم بالإنتروبيا ولا يُفكّ.