# Open items — confirm before going public

I couldn't access the uFlow app's source code (`~/Developer/uFlow-os`), so the items about the app are assumptions until you confirm them.
Each item says where to change it.

## 🔴 Blocking for App Store submission

| # | Item | Where |
|---|---|---|
| 1 | **Contact email** for support and privacy requests | `NEXT_PUBLIC_CONTACT_EMAIL` |
| 2 | **Legal entity**: your own name as a sole trader (eenmanszaak), a company name, or a private individual. Add a KvK number and address if they need to be public. | `NEXT_PUBLIC_LEGAL_ENTITY`, `_ADDRESS`, `_KVK_NUMBER` |
| 3 | **Domain**, for example uflow.app (not purchased) | `NEXT_PUBLIC_SITE_URL` |
| 4 | **Privacy policy facts** (see the next section). After review, set `NEXT_PUBLIC_LEGAL_DRAFT=false` | `src/content/en.ts` + `nl.ts` → `privacy` |
| 5 | **`ADMIN_PASSWORD`** in Netlify, so you can see registrations at `/admin` | Netlify → Environment variables |
| 6 | **Netlify Blobs data region + DPA:** check where registrations are stored and accept Netlify's data processing agreement | Netlify account settings; Privacy §6 |

## 🟠 Verify in the app code

Each of these is currently stated on the site. Correct the copy if any is wrong.

| Claim on the site | Where it appears |
|---|---|
| All food, purchase, nutrition and photo data is stored **only on the device** in the beta | Privacy §2, FAQ "offline" + "data", About principles |
| There is **no user account** in the beta | Privacy §2, hero "No account needed", FAQ |
| **No analytics, crash SDK or AI service** is in the beta (Sentry, Firebase, Expo Insights, OpenAI…) | Privacy §4 |
| Which **external product database** is called, if any (Open Food Facts?) | Privacy §4 list |
| Which **iOS permissions** are requested: camera, photo library | Privacy §3 |
| **Nutrition Mode can be switched off** completely | Nutrition showcase, FAQ |
| **Demo Mode** loads sample data and leaves user data untouched | Features page, `mini-ui.tsx` |
| **Data export** exists in the app | Privacy §10. Remove the claim if it doesn't |
| Core features work **offline** | FAQ |

## 🟡 Feature status labels

All 8 core features are labelled **In beta**. All 6 roadmap items are labelled **Planned**.
Check each one against the current TestFlight build → `src/lib/status.ts`.

Likely candidates to change:
- If barcode scanning already works in a dev build → `development`
- If any core feature (for example Demo Mode) isn't in the TestFlight build yet → `development`

## 🟡 Brand

- ✅ **Logo and app icon:** the official chevron icon is in use (favicon, Apple icon, header, footer, share image).
- **Colours** are sampled from the icon. Check them against the app's own theme file when it's accessible → `app/globals.css`.
- **Higher-resolution icon:** the supplied icon is 1254 px WEBP with a white background. A transparent PNG or SVG master would give crisper edges.
- **Font:** Geist, self-hosted. Swap it if the app uses something else.
- **Screenshots:** every phone shows a labelled concept screen. Add real PNGs → `public/screens/` + `lib/status.ts`.

## 🟡 Decisions for you

- ✅ **Beta registration:** live on Netlify Blobs with a founder page. See `BETA-GUIDE.md`.
- **Retention:** registrations are deleted within 3 months after the beta ends; deletion requests within 30 days. Confirm both (Privacy §9).
- **Email provider** for beta emails: add it to the processor list (Privacy §8).
- **App Beta Program section:** component ready in `uflow-app-beta/`. Not yet added to the app (no access to the app code).
- **Screenshot sharing:** may testers share screenshots publicly? Terms §5 currently says no.
- **Minimum age:** 16 is assumed (Privacy §11).
- **About page:** it names you (Mike Ramirez) and Groningen. Keep, change or remove.
- **Hero line "Made in the Netherlands":** keep or remove.

## ⚖️ Legal review recommended

The privacy policy and terms are plain-language drafts, not legal advice. Before you publish them:
- Have the GDPR legal bases and the processor list (Privacy §7–8) checked. The site does **not** claim GDPR compliance.
- Have the liability and governing-law clauses checked under Dutch law (Terms §7–8).
- Sign a data processing agreement (DPA) with each processor you add (Vercel, Google or Resend).
