# البروتوكولات المرصودة في app.answerthis.io
تحليل محلي لما سجّله Gitobe فعلًا: ردود HTTP وإطارات WebSocket. لا اتصال بأي طرف خارجي.
## ملخص
- REST/JSON: 69
- Text: 15
## تفاصيل HTTP (غير المعتاد فقط)
| الطلب | البروتوكول | الحالة | الحجم | التفاصيل |
|---|---|---|---|---|
| GET `/__proxy/apiv2.answerthis.io/api/api/libkey/libraries/all?error_status` | REST/JSON | 200 | 428273 | pagination=["total"] |
| GET `/__proxy/apiv2.answerthis.io/api/user/onboarding` | REST/JSON | 200 | 332 | envelope="items" |
| GET `/__proxy/apiv2.answerthis.io/api/researcher-profile/progress` | REST/JSON | 200 | 185 | pagination=["total"] |
| GET `/__proxy/apiv2.answerthis.io/api/api/recents?workspace_id=d80bbd51cee8` | REST/JSON | 200 | 79 | envelope="items"، pagination=["has_more","total"] |
| POST `/__proxy/apiv2.answerthis.io/api/getUnifiedQueriesAndChats` | REST/JSON | 200 | 1035 | envelope="items" |
| GET `/__proxy/apiv2.answerthis.io/api/api/recents/home?workspace_id=d80bbd5` | REST/JSON | 200 | 133 | envelope="items" |
| GET `/__proxy/apiv2.answerthis.io/api/scheduled-answers?workspace_id=d80bbd` | REST/JSON | 200 | 133 | envelope="items" |
| GET `/__proxy/apiv2.answerthis.io/api/v1/api-keys?limit=10` | REST/JSON | 200 | 64 | envelope="data"، pagination=["has_more","next_cursor"] |
| GET `/__proxy/apiv2.answerthis.io/api/api/reader-connections/catalogue/sear` | REST/JSON | 200 | 2303 | pagination=["next_cursor"] |
| GET `/__proxy/apiv2.answerthis.io/api/api/recents?workspace_id=d80bbd51cee8` | REST/JSON | 200 | 79 | envelope="items"، pagination=["has_more","total"] |
## حدود
- يُستنتج الشكل من العيّنات المسجّلة فقط. ما لم يرسله الموقع أثناء الاستخراج لا يظهر.
- فكّ protobuf بلا ملف .proto يعطي أرقام الحقول وأنواعها السلكية فقط، دون أسماء.
- المحتوى المشفّر أو المضغوط يُوسَم بالإنتروبيا ولا يُفكّ.