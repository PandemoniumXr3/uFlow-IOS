# uFlow — marketing website

The marketing site for **uFlow**, the personal Food Operating System for iPhone.
It's a separate project from the React Native app and never imports from it.

**Stack:** Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Lucide · Geist (self-hosted) · Vercel

- No analytics, tracking cookies or ad pixels.
- No paid services are required.
- All pages are static except `/api/beta`.

---

## Quick start

```bash
npm install
cp .env.example .env.local   # fill in what you have
npm run dev                  # http://localhost:3000
```

Production build:

```bash
npm run build
npm start                    # http://localhost:3000
```

Requires Node 20.9 or newer.

---

## Structure

```
src/
  app/
    [locale]/              every page, rendered for "en" and "nl"
      page.tsx             homepage
      features/ beta/ about/ privacy/ terms/ support/
      opengraph-image.tsx  localized social share image
    api/beta/route.ts      beta registration endpoint
    sitemap.ts robots.ts icon.svg apple-icon.tsx
  components/
    sections/              homepage sections (hero, flow, showcases, …)
    phone.tsx              iPhone frame + concept screens / real screenshots
    beta-form.tsx          accessible registration form
    legal-page.tsx         shared Privacy/Terms layout with review notes
  content/
    en.ts  nl.ts           ALL copy. nl.ts is type-checked against en.ts
  lib/
    site.ts                env-driven config (domain, email, legal, flags)
    status.ts              ⚠️ feature status + screenshot map (single source of truth)
    beta.ts                validation + submission providers
```

### URLs and languages

| English (default) | Dutch |
|---|---|
| `/` | `/nl` |
| `/features` | `/nl/features` |
| `/beta` | `/nl/beta` |
| `/about` | `/nl/about` |
| `/privacy` | `/nl/privacy` |
| `/terms` | `/nl/terms` |
| `/support` | `/nl/support` |

English pages have no prefix, so the App Store URLs stay short and stable. `/en/*` redirects to the un-prefixed URL. The rewrites live in `next.config.ts`.

---

## Things you'll edit most

**Copy:** `src/content/en.ts` and `src/content/nl.ts`.

**Feature status (In beta / In development / Planned):** `src/lib/status.ts`. Change one line and every badge on the site updates.

**Real screenshots:** export PNGs from the app (ideally 1179 × 2556) into `public/screens/`, then set the filename in `screenshots` in `src/lib/status.ts`:

```ts
export const screenshots = { today: "today.png", recipes: null, … };
```

Any key left as `null` shows a concept screen labelled **"Concept preview"**.

**Brand:** the official app icon lives in `public/brand/` (logo, OG image) and `src/app/icon.png` / `apple-icon.png` (favicon, home-screen icon). Colours in `src/app/globals.css` are sampled from the icon's chevron (#0160F6 → #93DCFD on #E2F1FE). `text-chevron` / `bg-chevron` utilities and `components/chevron.tsx` reuse that gradient.

---

## Beta registration

The form is on `/beta` (`#register`). Every "Join the Beta" button on the site links straight to it. The app's Beta Program section opens the same form with `?source=app`.

**Storage:** Netlify Blobs, in a store named `beta-applicants`.
- It's free and built into Netlify, with no keys in the code.
- It switches on automatically on every Netlify build (see `next.config.ts`).
- Each applicant is saved under `sha256(email)` with an atomic "only if new" write. The same email can't register twice, even when two submissions arrive at the same moment.

**Protection:**
- server-side validation
- a hidden honeypot field
- a minimum time on the form (bots submit instantly)
- a rate limit of 10 per 10 minutes per IP
- control characters are stripped from input
- the CSV export is guarded against spreadsheet formula injection

**Honest states:** success only shows after the store confirms the write. A duplicate shows "You're already on the list". A store error, rate limit or offline state each show a clear message, and nothing is saved.

**Founder page:** `/admin`. See `BETA-GUIDE.md`. It needs `ADMIN_PASSWORD` (12+ characters) set in Netlify, and returns 404 without it. The page holds no data: the browser fetches it from `/api/admin/*`, which checks the password on the server every time. The page isn't indexed and isn't linked anywhere on the site.

**Test locally:**

```bash
BETA_STORE=file ADMIN_PASSWORD=local-test-password npm run build
BETA_STORE=file ADMIN_PASSWORD=local-test-password npm start
# registrations go to .data/beta-applicants.json (git-ignored)
```

---

## Deploy to Netlify

The live site runs on Netlify and is connected to your Git repo, so a push deploys automatically.

1. Netlify → your site → **Site configuration → Environment variables → Add a variable**:
   `ADMIN_PASSWORD` = a long random password (a password manager can generate one). Scope: all.
2. Push the code. Netlify builds, and Blobs storage switches on by itself.
3. Open `https://YOUR-SITE/beta`, submit a registration with a name starting with `TEST`, check it in `/admin`, then delete it there.

To look at the raw data, open Netlify → your site → **Blobs** → store `beta-applicants`.

---

## Alternative: deploy to Vercel

Beta registration storage uses Netlify Blobs, so on Vercel you'd need a different store.

1. Push this folder to its own Git repository (not the app repo).
2. On vercel.com: **Add New → Project → Import** the repo. The framework is detected as Next.js automatically.
3. Add the environment variables from `.env.example`. At minimum set `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_CONTACT_EMAIL`.
4. Click **Deploy**.

Or use the CLI: `npx vercel` (preview), then `npx vercel --prod`.

### Custom domain

1. Vercel → Project → **Settings → Domains → Add** your domain (for example `uflow.app`).
2. At your registrar, add the DNS records Vercel shows. Usually that's an `A` record `76.76.21.21` for the apex and a `CNAME` pointing `www` to `cname.vercel-dns.com`.
3. Set `NEXT_PUBLIC_SITE_URL=https://yourdomain` and redeploy.

### App Store Connect URLs

| Field | URL |
|---|---|
| Marketing URL | `https://yourdomain/` |
| Support URL | `https://yourdomain/support` |
| Privacy Policy URL | `https://yourdomain/privacy` |

Before you submit these, the privacy page should have `NEXT_PUBLIC_LEGAL_DRAFT=false` and the open items in `OPEN-ITEMS.md` resolved.

---

## Quality checks

- Lighthouse: run `npm run build && npm start`, then Chrome DevTools → Lighthouse.
- Reduced motion: every animation is CSS and turns off under `prefers-reduced-motion`. Scroll reveals use CSS scroll-driven animations, so content is always visible without JavaScript.
- Keyboard: skip link, visible focus rings, Escape closes the mobile menu, the FAQ uses native `<details>`.
