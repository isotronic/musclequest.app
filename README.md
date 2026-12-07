# MuscleQuest website

The website for [MuscleQuest](https://musclequest.app), a free, offline-first workout tracker for Android. Built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com), hosted on Cloudflare Pages.

## Develop

```bash
npm install
npm run dev          # http://localhost:4321
npm test             # unit tests (content sync, loaders, SEO helpers, legal pages)
npm run build        # type check + static build to dist/
npm run check-links  # verify internal links and anchors in dist/
```

## Languages

The site is in English (at `/`) and German (at `/de/`). Page bodies live in `src/views/`; `src/pages/` and `src/pages/de/` are one-line wrappers that pass the locale. Copy comes from:

- `src/i18n/en.json` and `de.json`: navigation, footer and page chrome (a test checks both have the same keys)
- `src/content/home/en.ts` and `de.ts`: the home page
- `src/views/DeleteAccountPage.astro`: its own copy for both languages
- `src/content/help.json` and `changelog.json`: synced from the app's catalogs (below), all four languages

German copy on the consumer pages uses the app's voice and terms (du, and the button names from the app's German UI). The privacy policy, the terms and the legal notice exist in both languages (see Legal pages); the German legal pages and the German coach page use Sie. The German 404 is moved to `dist/de/404.html` after the build, since Cloudflare Pages serves the nearest `404.html`. Spanish and French: add the locale to `SITE_LOCALES` in `src/i18n/ui.ts`, a dictionary, a home content file, the wrappers, the sitemap `i18n` map and the 404 hook in `astro.config.mjs`.

## Legal pages

Not reviewed by a lawyer (owner decision 2026-12-07). The texts were written from the facts in the app, coach and Supabase repos, and the points a lawyer would check are in Open legal questions below. There is no review date and no draft banner on the pages.

| Page | English | German | Source |
|---|---|---|---|
| Legal notice | `/imprint/` | `/de/impressum/` | `src/views/ImprintPage.astro` (copy inline; UK provider, name, address and email under reg. 6 of the Electronic Commerce (EC Directive) Regulations 2002) |
| Privacy policy | `/privacy-policy/` | `/de/datenschutz/` | typed content in `src/content/privacy/` (`en.ts`, `de.ts`, `types.ts`), rendered by `src/views/PrivacyPage.astro` |
| App terms of use | `/terms/` | `/de/nutzungsbedingungen/` | typed content in `src/content/terms/`, rendered by `src/views/TermsPage.astro` |

Each policy or terms section has an `id` (the anchor) and optional `aliases` that keep old anchors working (the app and old links point at `/privacy-policy/#coaching` and similar). Paths come from `IMPRINT_PATHS`, `privacyPath()` and `termsPath()` in `src/i18n/ui.ts`; the footer, the coach form and the legal pages link through them, so every German page links to the German version. The sitemap pairs each English and German page with hreflang (`PAIRED_SLUGS` in `astro.config.mjs`).

Tests:

- `src/content/privacy/privacy.test.ts` and `src/content/terms/terms.test.ts`: the English and German content have the same sections, anchors, list lengths and table sizes; sections are numbered in order; anchors are unique; the anchors the app and old links use still exist; in-page links resolve; German links stay under `/de/`; no em dashes; the minimum age is 16.
- `src/lib/legalLinks.test.ts`: every built page links to the legal notice in its own language.
- The built-page tests (anchors present in `dist/`, hreflang pairs, the footer links, the legal notice link on every page) read `dist/` and are skipped with a warning when it is missing. Run `npm run build` first, then `npm test`, or they prove nothing.

When a fact in the policy changes (a processor, a retention period, a cookie), change `en.ts` and `de.ts` together; the parity test fails if only one moves. The policy's date is in the content files.

## Open legal questions

Collected while writing the legal pages, for the owner or a lawyer to settle. None was guessed: where a fact could not be checked, the text says so in general terms.

1. **EU representative (Art. 27 GDPR).** The controller is a UK individual who offers the app to people in the EU and processes health data. Is an EU representative required? The exemption for occasional processing without large-scale special category data may not apply.
2. **ICO data protection fee.** Does the UK data protection fee apply to the controller, or is an exemption available?
3. **Transfer safeguards not checked.** Whether Supabase, Resend, SmartBear (Bugsnag), 650 Industries (Expo) and Formspree are certified under the Data Privacy Framework was not looked up on dataprivacyframework.gov. They are listed as "SCCs with the UK addendum"; Cloudflare is listed as DPF plus SCCs, carried over from the old text. Confirm each provider's terms really include them.
4. **Google and Apple.** Their safeguards are described as "their own, under their privacy policy". Confirm which Google and Apple entity is the controller for UK and EU users.
5. **Fider.** Its location, its safeguard and what it stores (sign-in method) were not verified.
6. **Mailbox providers and the notification email.** The provider behind the support@ and coach@ mailboxes, and where Cloudflare Email Sending delivers, are not named in the policy. Name them if they are processors outside the UK and the EU. Whether the coach Worker has its Email Sending secrets set in production (so that each access request is also emailed to our mailbox) is not known; the policy covers both cases. If it is on, the mailbox provider receives the request details too.
7. **Diagnostics retention.** Bugsnag, EAS Observe and Insights, Supabase Auth log and Cloudflare request log retention were not looked up; the text says "the retention period of our plan with each provider".
8. **Email retention.** "2 years after the last message" is a choice, not a legal requirement.
9. **Art. 9 consent.** Explicit consent is given by turning on the measurements category for friends and by the coaching consent screen. Is a sharing toggle enough for "explicit" consent?
10. **Deletion requests, Art. 6(1)(c).** The legal duty to answer rights requests is the basis for keeping the records of requests and of our answers. Is that sound? Deleting an account in the app is on Art. 6(1)(b).
11. **Trainer account deletion.** There is no self-serve path, so the text says "until you or your organisation ask us". The retention of the admin approval record after access was granted is not stated.
12. **Off-machine copies of backups.** The backup README says to copy each weekly dump off the machine. Those copies hold personal data, are not in the EU database and are never pruned by the script. Decide where they live. The policy says that any copy stored off the backup machine is deleted by hand on the same 30 day schedule, so this is an owner duty with no automation.
13. **Backup pruning.** "Up to 30 days" assumes the weekly `npm run backup:supabase` run; pruning only happens after a successful manual run, so a missed week leaves older archives in place. Keep the rule or reword it. The coach repo's `retention.md` must say the same (an earlier draft said 90 days).
14. **Firebase safety copy.** It is described as temporary and "deleted once Supabase has automated backups", with no date, and Supabase is on the free plan. Set a date.
15. **Cookies on coach.musclequest.app.** They are described as strictly necessary (session, active organisation, theme, sign-up marker), so no consent is asked. Confirm this under PECR and the ePrivacy rules, including the theme cookie.
16. **"We answer within one month".** That is the statutory period; whether to mention the possible extension is undecided.
17. **Liability clause under English law.** The terms use a German-style wording (unlimited for intent, gross negligence and injury to life, body or health; "essential duties" otherwise). Check it works for English law and for the Consumer Rights Act 2015 and the Unfair Contract Terms Act 1977.
18. **Terms-change promise.** "We will tell you before a change that matters" (in the app or by email) and the notice before stopping account or backup features are promises the owner must be able to keep.
19. **Deletion path in the terms.** "Settings, Profile and account" was not tested in the app.
20. **German texts.** The owner still needs to proofread the German policy, terms and legal notice. App labels are quoted in their du form from the app's German catalogue, inside Sie text.
21. **Manual retention duties.** Access requests are deleted after 12 months and emails after 2 years; there is no cron job for either, so the owner must do both by hand. Same for the off-machine backup copies (12).

## Help and changelog content

The help guide and changelog come from the app repo (`constants/HelpData.ts`, `constants/WhatsNew.ts` and the Lingui `.po` files). After an app release:

```bash
npm run sync-content                       # expects the app at ../MuscleQuest
npm run sync-content -- --app-dir <path>   # or MUSCLEQUEST_APP_DIR=<path>
```

Commit the updated `src/content/help.json` and `src/content/changelog.json`.

## Screenshots

Screenshots live in `src/assets/screenshots/` and are wired up by file name in `src/data/screenshots.ts`. To replace one, overwrite the file with the same name. If the file type changes (e.g. `.png` → `.jpg`), update its import. Capture them on the current app with realistic demo data (a few weeks of history, an active plan, some PRs and measurements), portrait, English UI. For the German pages, put captures of the app in German in `src/assets/screenshots/de/` with the same file names; any file missing there falls back to the English one. The app repo's store-screenshot tool (`docs/store-screenshots/`) takes the same German captures in its `src/de/`.

| File | Screen | Should show | Used in |
|---|---|---|---|
| `home.jpg` | Home | Week band with some days done, today's workout, Your lifts | Hero, social preview image |
| `plan.jpg` | Plan editor | Workouts with sets and reps, ideally a superset | Plans |
| `workout.jpg` | Set screen | Mid-workout, pre-filled set, rest strip running | Logging |
| `workout-overview.jpg` | Workout overview | Warm-up section and the exercise list, Start button | Download card |
| `coach-plan.jpg` | Plan overview of a trainer's plan | A trainer block (From your trainer, Week 1 of 4, Managed by your trainer), ideally an open slot | Train with your trainer |
| `progression.jpg` | Exercise details | Performance chart, all-time PR | Progression |
| `stats.jpg` | Stats | Weekly recap row, Your lifts, recent PRs | Stats |
| `measurements.jpg` | Body measurements | Latest values and a chart over time | Measurements |
| `friend-profile.jpg` | Friend profile | A friend's shared PRs and activity | Friends |
| `coach-builder.png` | Coach app: plan builder, a client plan with a block | Three panes: exercise picker, workout strip with 3 to 4 workouts, open workout with a superset and set targets; the workout tabs visible | Coach hero, coach social preview image |
| `coach-block-weeks.png` | Coach app: plan builder, block weeks | Block grid with weeks 1 to 4 (Base, Build, Peak, Deload), week 4 marked as deload, per-week targets | Coach features 1 |
| `coach-client-view.png` | Coach app: client page, a completed workout | A completed Lower session with the client's note and a set-by-set table (weight, reps, effort) plus a set note; no chart | Coach features 2 |
| `coach-suggestions.png` | Coach app: suggestions queue | Feedback tab with three pending progression suggestions, each with Approve, Edit and Reject | Coach features 3 |
| `coach-library.png` | Coach app: exercise library | Table of exercises with stills, filtered to lats and cable; no custom exercise visible | Coach features 4 |
| `phone-sharing.png` | Phone: "Sharing with your trainer" settings | What is shared, since when, pause sharing, sync, data deletion request and disconnect | Coach page, for your clients 2 |

The coach page also reuses `workout.jpg` and `stats.jpg` (for your clients 1 and 3). The six coach files are real captures from the demo organisation (spec 09, "Screenshots"): web shots at 1440 by 900 without browser chrome, the phone shot portrait at 1080 by 2400, English UI.

The 2.2 captures (December 2026) come from the app repo's store screenshot captures (`docs/store-screenshots/src/<lang>/`): `home`, `editor` (plan), `set` (workout), `warmup` (workout-overview), `chart` (progression), `stats`, `friend` (friend-profile) and `coach` (coach-plan); `measurements.jpg` was captured the same way on the same demo data.

Optional extra for later: plate calculator, the lock-screen workout.

After replacing `home.jpg`, regenerate the social preview image:

```bash
google-chrome --headless=new --hide-scrollbars --allow-file-access-from-files --window-size=1200,630 \
  --virtual-time-budget=4000 --screenshot=public/og-image.png "file://$PWD/scripts/og/og-image.html"
```

After replacing `coach-builder.png`, regenerate the coach page's social preview the same way:

```bash
google-chrome --headless=new --hide-scrollbars --allow-file-access-from-files --window-size=1200,630 \
  --virtual-time-budget=4000 --screenshot=public/og-coach.png "file://$PWD/scripts/og/og-coach.html"
```

## Coach page

`/coach/` and `/de/coach/` (`src/views/CoachPage.astro`, copy in `src/content/coach/`) are the landing page for MuscleQuest Coach (spec 09 in the app repo). The request form posts to the coach web app's `/api/access-requests` route. Unlike the app pages, the German coach copy uses Sie (trainers are professional contacts).

To try the form locally, run the local Supabase stack (`npm run db:start` in the app repo) and the coach app (`npm run dev` in `../musclequest-coach`, port 5173), then start this site against them with Cloudflare's always-pass Turnstile test key:

```bash
PUBLIC_COACH_API_URL=http://localhost:5173/api/access-requests \
PUBLIC_TURNSTILE_SITE_KEY=1x00000000000000000000AA npm run dev
```

### Turnstile

The Turnstile script (about 3 MB) is not in the page. `loadTurnstileWhenNeeded` (`src/lib/requestForm.ts`) inserts it once, when the form scrolls near the viewport, receives focus or is pressed, so a visitor who never comes near the form downloads nothing from `challenges.cloudflare.com`. A press on Request access before the token arrives waits for it and sends one request. `src/lib/requestForm.test.ts` covers both.

### Launch gate

The page is indexed and in the sitemap. It went live once a trainer could be onboarded end to end: the coach app on `coach.musclequest.app` and the phone side of coaching in a store release of the app. Done before merging:

1. ~~Placeholder screenshots~~ Done: real `coach-*.png` and `phone-sharing.png` in place, `public/og-coach.png` regenerated (above).
2. German body copy in `src/content/coach/de.ts` reviewed.
3. The access request section of the privacy policy is published (`src/content/privacy/`, section 12, "Website"; section 7 covers coach access).
4. Indexing is on: no `noindex` on `<BaseLayout>` in `src/views/CoachPage.astro`, and the sitemap `filter` in `astro.config.mjs` only excludes the 404 pages.
5. What the form depends on outside this repo:
   - The coach route (`/api/access-requests`) is deployed on `coach.musclequest.app` with its Worker secrets set, and the `access_requests` migration is applied on the production Supabase project.
   - `www.musclequest.app` answers with a 301 to `https://musclequest.app`. The route's CORS origin and the Turnstile widget's hostname accept only the apex, so a form on `www` would always fail.
   - `coach@musclequest.app` is an alias on the owner's Google Workspace mail (not Cloudflare Email Routing). The form's error lines, the no-JavaScript line and the FAQ point people at it.
   - Turnstile loads on demand (above): after a deploy, open `/coach/` with the network tab, confirm nothing is requested from `challenges.cloudflare.com` on load, scroll to the form and confirm the script and the widget appear.
   - Notification email: the coach code (`src/lib/accessRequests/notify.ts` in `../musclequest-coach`) sends an email through Cloudflare Email Sending only when its secrets are set. Whether production has them set is an open question (6 below); the privacy policy says the mailbox copy is sent "when that is set up". Either way, new requests are read in the `coaching.access_requests` table, and only we read them.

Still to do after merging:

1. Send one real request through the live form and check that the row arrives in `coaching.access_requests`; delete the row afterwards.
2. Turn `workers_dev` off in the coach repo's `wrangler.jsonc`.

The form never works on Pages preview deployments (`*.pages.dev`), by design: the Turnstile widget's hostname list holds only the apex, so the widget fails and the security check sentence shows, and the route would refuse the origin anyway (the network sentence). Test the form locally (above) or on the live site.

### Campaign links

Each campaign gets a short path in `public/_redirects`, one line per campaign:

```
/go/flyer      /coach/?src=flyer      302
```

Requests per campaign come from the `source` column of `coaching.access_requests`, which stores the `src` value. A `/go/` path is a 302 that renders no page, so Cloudflare Web Analytics (a script on the page) most likely does not count it; visits per short link can be read in the zone's HTTP traffic analytics or logs instead (check after the first deploy). A source is lowercase letters, digits and hyphens, at most 40 characters; anything else is dropped by the form. `/de/go/<source>` sends any source to the German page. Point QR codes at the short path, for example `https://musclequest.app/go/flyer`: it is shorter to scan and keeps working if the page moves. `npm test` checks every line: the source must pass the form's rule and must equal the `/go/` path segment (`/go/flyer` sends `src=flyer`), so the short path and the stored source name the same campaign. The link check checks that each target page exists.

## Deploy (Cloudflare Pages)

- Build command: `npm run build`
- Output directory: `dist`
- Environment variable: `NODE_VERSION=22`
- Analytics: Cloudflare Web Analytics, enabled on the Pages project (no code, no cookies)
