# البروتوكولات المرصودة في edit.paperpal.com
تحليل محلي لما سجّله Gitobe فعلًا: ردود HTTP وإطارات WebSocket. لا اتصال بأي طرف خارجي.
## ملخص
- REST/JSON: 191
- Text: 183
- HTML: 45
- Binary: 2
- Form: 1
- XML: 1
- WebSocket: 1 اتصال
## تفاصيل HTTP (غير المعتاد فقط)
| الطلب | البروتوكول | الحالة | الحجم | التفاصيل |
|---|---|---|---|---|
| GET `/__proxy/cdn.paperpal.com/assets/lottie-animation/edit/paperpal_loader` | Binary | 200 | 98354 | magic="ZIP"، entropy=7.93 |
| GET `/__proxy/cdn.jsdelivr.net/npm/@lottiefiles/demo.user0@example.test/dist/d` | Binary | 200 | 1225695 | magic="WebAssembly"، entropy=5.17 |
| GET `/__proxy/edit-api.paperpal.com/api/v1/capabilities` | REST/JSON | 200 | 1019 | envelope="data" |
| POST `/__proxy/researcher.life/api/subscription/v1/offers/list` | REST/JSON | 200 | 4309 | envelope="data" |
| GET `/__proxy/app.editage.com/api/v1/client` | REST/JSON | 200 | 3419 | envelope="data" |
| GET `/__proxy/edit-api.paperpal.com/api/v1/libraries/stats` | REST/JSON | 200 | 351 | envelope="data" |
| GET `/__proxy/edit-api.paperpal.com/api/v1/libraries/labels` | REST/JSON | 200 | 26 | envelope="data" |
| GET `/__proxy/edit-api.paperpal.com/api/v1/libraries/3609019/collections` | REST/JSON | 200 | 383 | envelope="data" |
| GET `/__proxy/edit-api.paperpal.com/api/v1/libraries/3609019/items?sortBy=u` | REST/JSON | 200 | 410 | envelope="data" |
| GET `/__proxy/edit-api.paperpal.com/ai-chat/sessions?type=agent&user_id=118` | REST/JSON | 200 | 24218 | envelope="data" |
| GET `/__proxy/edit-api.paperpal.com/ai-illustrate/sessions?user_id=11808867` | REST/JSON | 200 | 93 | envelope="data" |
| GET `/__proxy/edit-api.paperpal.com/api/v1/libraries/3609019/items?page=0&s` | REST/JSON | 200 | 102 | envelope="data" |
| POST `/__proxy/researcher.life/api/subscription/v1/offers/list` | REST/JSON | 200 | 4309 | envelope="data" |
| GET `/__proxy/app.editage.com/api/v1/total-enquiry-count` | REST/JSON | 200 | 45 | envelope="data" |
| GET `/__proxy/prod-cms.paperpal.com/api/edit-contents?route=/plans&locale=e` | REST/JSON | 200 | 118333 | envelope="data" |
| GET `/__proxy/researcher.life/api/payment/v1/referral-notification-details?` | REST/JSON | 200 | 191 | envelope="data" |
| GET `/__proxy/edit-api.paperpal.com/api/v1/capabilities/d4e90959-5415-4082-` | REST/JSON | 200 | 1133 | envelope="data" |
| GET `/__proxy/cdn.paperpal.com/citation-styles-v2/apa.csl` | Form | 200 | 85658 | — |
| GET `/__proxy/cdn.paperpal.com/citation-styles-v2/locales-en-US.xml` | XML | 200 | 32384 | — |
## WebSocket
### wss://collaboration.paperpal.com/?shard=11808867/d4e90959-5415-4082-9aa2-fd121534b190&__ve
- الإطارات: 57 (واردة 29 · صادرة 28)
- النمط: Binary frames
## حدود
- يُستنتج الشكل من العيّنات المسجّلة فقط. ما لم يرسله الموقع أثناء الاستخراج لا يظهر.
- فكّ protobuf بلا ملف .proto يعطي أرقام الحقول وأنواعها السلكية فقط، دون أسماء.
- المحتوى المشفّر أو المضغوط يُوسَم بالإنتروبيا ولا يُفكّ.