# Real projects

Working copies of real, signed-in sites, produced by Gitobe's latest pipeline.

| Folder | Source | Pages measured | Match with the signed-in original |
|---|---|---|---|
| `aitutor-admin/` | aitutor-admin.abg-mynd.com | 50 of 74 | about 91% (look 92%, structure 84%, all pages render) |
| `aitutor-parent/` | aitutor-parent.abg-mynd.com | 24 | about 91% (look 92%, structure 84%, all pages render) |
| `gamma/` | gamma.app | 24 | about 76% (look 72%, structure 64%, all pages render) |

## Run

```
cd aitutor-admin      # or aitutor-parent, answerthis, gamma, paperpal
node serve.mjs        # then open the printed address
```

No login screen: it opens on the dashboard. The site's own app runs from the saved files and its API calls are answered from
recorded responses (`capture/api.json`, readable samples in `backend/samples/`).

## What these are not

- Not the real backend or database. Creating, editing and deleting does nothing; data that was not shown while capturing is absent.
- Personal data was replaced: every e-mail address (`demo.user<N>@example.test`), the account's name (`Demo User`) and account id.
  Names of other people inside free text may remain. Review before sharing.
- The "match" figure is an estimate (pixel look + page structure + renders), per page in `checks/fidelity.json`.

| `paperpal/` | edit.paperpal.com | 9 | look 95% at 1280px, 94% at 768px, 87% at 390px (static snapshot) |
| `answerthis/` | app.answerthis.io | 32 | about 87% (look 81%, structure 85%, all pages render) |

AnswerThis note: the sidebar is a collapsed icon rail (like the original at 1280px). The Library page was not captured, so it shows an error page.

Gamma note: this is the live app (Next.js) running from the saved files, so its menus, modals and page changes work. Its match figure is lower than a
static snapshot would score, because the live app draws its own data. Secrets that were part of the saved code or responses were replaced
(a Google API key, Stripe publishable keys, and short-lived Knock tokens); features that need them stay inert offline. The account name and
workspace name are replaced by `Demo User` and `Demo's Workspace`.

Paperpal note: a static snapshot (the live app failed to start offline, so the saved pages are served). The login token and document
collaboration tokens were replaced, and the account name is replaced by `Demo User`. Editing and AI features stay inert offline.
