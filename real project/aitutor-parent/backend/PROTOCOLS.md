# البروتوكولات المرصودة في aitutor-parent.abg-mynd.com
تحليل محلي لما سجّله Gitobe فعلًا: ردود HTTP وإطارات WebSocket. لا اتصال بأي طرف خارجي.
## ملخص
- REST/JSON: 38
## تفاصيل HTTP (غير المعتاد فقط)
| الطلب | البروتوكول | الحالة | الحجم | التفاصيل |
|---|---|---|---|---|
| GET `/__proxy/aitutor-api.abg-mynd.com/ace-common/api/security/screen` | REST/JSON | 200 | 6801 | envelope="data" |
| GET `/__proxy/aitutor-api.abg-mynd.com/ace-common/api/languages/enabled` | REST/JSON | 200 | 202 | envelope="data" |
| POST `/__proxy/aitutor-api.abg-mynd.com/notification-service/api/in-app/coun` | REST/JSON | 200 | 136 | envelope="data" |
| GET `/__proxy/aitutor-api.abg-mynd.com/ace-common/api/portals/default-langu` | REST/JSON | 200 | 99 | envelope="data" |
| GET `/__proxy/aitutor-api.abg-mynd.com/ace-common/api/menus/portal-order/cu` | REST/JSON | 200 | 82 | envelope="data" |
| GET `/__proxy/aitutor-api.abg-mynd.com/ace-common/api/menus` | REST/JSON | 200 | 1772 | envelope="data" |
| GET `/__proxy/aitutor-api.abg-mynd.com/learner/api/guardians/de0de0de0de0de` | REST/JSON | 403 | 99 | envelope="data"، errorShape=["code","status","message","data"] |
| GET `/__proxy/aitutor-api.abg-mynd.com/learner/api/guardians/de0de0de0de0de` | REST/JSON | 403 | 99 | envelope="data"، errorShape=["code","status","message","data"] |
| GET `/__proxy/aitutor-api.abg-mynd.com/learner/api/parent-reports` | REST/JSON | 403 | 99 | envelope="data"، errorShape=["code","status","message","data"] |
| GET `/__proxy/aitutor-api.abg-mynd.com/event/api/v1/events/my?startDate=202` | REST/JSON | 200 | 58 | envelope="data" |
| GET `/__proxy/aitutor-api.abg-mynd.com/learner/api/guardians/de0de0de0de0de` | REST/JSON | 403 | 99 | envelope="data"، errorShape=["code","status","message","data"] |
| GET `/__proxy/aitutor-api.abg-mynd.com/ace-common/api/portals` | REST/JSON | 200 | 257 | envelope="data" |
| GET `/__proxy/aitutor-api.abg-mynd.com/ace-common/api/user-groups` | REST/JSON | 200 | 52 | envelope="data" |
| GET `/__proxy/aitutor-api.abg-mynd.com/ace-common/api/smtp-configuration` | REST/JSON | 200 | 1732 | envelope="data" |
| GET `/__proxy/aitutor-api.abg-mynd.com/ace-common/api/data-integration-copy` | REST/JSON | 200 | 52 | envelope="data" |
| GET `/__proxy/aitutor-api.abg-mynd.com/ace-common/api/data-integration-copy` | REST/JSON | 200 | 342 | envelope="data" |
| GET `/__proxy/aitutor-api.abg-mynd.com/ace-common/api/etl/pipelines` | REST/JSON | 200 | 52 | envelope="data" |
## حدود
- يُستنتج الشكل من العيّنات المسجّلة فقط. ما لم يرسله الموقع أثناء الاستخراج لا يظهر.
- فكّ protobuf بلا ملف .proto يعطي أرقام الحقول وأنواعها السلكية فقط، دون أسماء.
- المحتوى المشفّر أو المضغوط يُوسَم بالإنتروبيا ولا يُفكّ.