# Real projects

Working copies of two real, signed-in sites, produced by Gitobe's latest pipeline.

| Folder | Source | Pages measured | Match with the signed-in original |
|---|---|---|---|
| `aitutor-admin/` | aitutor-admin.abg-mynd.com | 50 of 74 | about 91% (look 92%, structure 84%, all pages render) |
| `aitutor-parent/` | aitutor-parent.abg-mynd.com | 24 | about 91% (look 92%, structure 84%, all pages render) |

## Run

```
cd aitutor-admin      # or aitutor-parent
node serve.mjs        # then open the printed address
```

No login screen: it opens on the dashboard. The site's own app runs from the saved files and its API calls are answered from
recorded responses (`capture/api.json`, readable samples in `backend/samples/`).

## What these are not

- Not the real backend or database. Creating, editing and deleting does nothing; data that was not shown while capturing is absent.
- Personal data was replaced: every e-mail address (`demo.user<N>@example.test`), the account's name (`Demo User`) and account id.
  Names of other people inside free text may remain. Review before sharing.
- The "match" figure is an estimate (pixel look + page structure + renders), per page in `checks/fidelity.json`.

| `answerthis/` | app.answerthis.io | 32 | about 87% (look 81%, structure 85%, all pages render) |

AnswerThis note: the sidebar is a collapsed icon rail (like the original at 1280px). The Library page was not captured, so it shows an error page.
