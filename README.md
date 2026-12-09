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

## Design

Plan 157's direction: keep the brand (the gold logo, gold `#ebaa39`, Inter, the plain "you" voice) and spend the boldness in one place per page, the hero headline at full size. Everything else stays quiet: a few full-bleed bands set the rhythm, features of different weight sit in one bento grid, and the product itself (short silent loops, coach crops at 1:1) does the showing. No gradients as decoration, no all-caps labels, no numbering unless the content is a sequence (the coach page's three steps and a crop's callouts are).

### Tokens

All in `src/styles/global.css`; `src/styles/contrast.test.ts` reads them from there and checks every text pair at 4.5:1 in each palette.

| Token (Tailwind name) | Role |
|---|---|
| `bg`, `surface`, `surface-2` | Page canvas, raised cards, borders and chrome |
| `text`, `muted` | Body text, secondary text (fine on `bg` and `surface`, not on `surface-2`) |
| `accent`, `accent-hover` | The gold fill: the one primary button per view, rails, markers |
| `on-accent` | Text on a gold fill (never `text-bg`) |
| `accent-text` | Gold as text or an icon: the same gold on dark, `#8a5a00` amber on the light coach canvas (plain gold on light fails contrast) |
| `band`, `band-text`, `band-muted` | The warm umber band, the same in every theme |
| `on-accent-muted` | Secondary text on a gold band |
| `scrim` (at `--band-scrim-alpha`) | Darkens a photo band so its text passes over any photo |
| `danger` | Borders of invalid fields only; never a decoration (the "New in" dot is `accent`) |
| `text-hero` | The hero headline, a clamp from `text-5xl` (phone) to `text-7xl` (desktop), tight leading and tracking |
| `py-section` | Vertical space of a section or band, 4rem on a phone to 7rem |
| `max-w-prose` | Any paragraph longer than two lines (about 65 characters a line) |

Light coach mode is held back (owner decision 2026-12-08) behind `COACH_LIGHT_THEME_AVAILABLE` in `src/lib/coachTheme.ts` (false). While false the coach page is dark: `BaseLayout` writes `<html data-theme="dark">` and the dark browser theme colour, emits no theme head script (a stored `mq-coach-theme` is ignored), `NavBar` renders no switch, `CroppedShot` renders only the dark crop (the light one is never in the page, so never downloaded), the lightbox opens the dark full shot and Turnstile takes the dark theme. The light palette CSS, the light crops and the switch code stay; set the flag to `true` to bring the light default, the switch and both crops back. The next paragraph describes the page with the flag on.

Palettes: the app pages are dark (the `@theme` values). The coach page (`<body data-variant="coach">`) is a light neutral canvas (`#f4f4f6`, white cards, ink `#1f1f29`) with gold accents, and dark when the visitor presses the moon button in the Coach header: the choice is stored in localStorage (`mq-coach-theme`), an inline script in `<head>` (`BaseLayout.astro`) applies it as `<html data-theme="dark">` before paint, and without JavaScript the page stays light and the button stays hidden. The coach dark palette is the app pages' palette (a test keeps them equal). The Turnstile widget and the browser's theme colour follow the page theme.

### Section types

1. **Hero:** `text-hero` headline, one lede in `max-w-prose`, the primary button, and the product (a phone screenshot, a loop or a crop). The proof line (`ProofStrip show="numbers"`) sits under the buttons when there is proof.
2. **Section:** the existing `Section.astro` on `bg` or `surface`, a `SectionHeading`, then content.
3. **Band:** a full-bleed statement that breaks the rhythm. At most two per page, never two in a row.
4. **Bento:** several features of different weight in one grid, instead of a long run of alternating feature blocks.
5. **Feature with media:** the existing `FeatureBlock` / `CoachFeatureBlock`, with a `VideoLoop` or a `CroppedShot` as the media, for the three to four features that deserve a whole row.

### Components

| Component | Use it for | Props |
|---|---|---|
| `Band.astro` | One idea said big on its own colour ("Your data stays yours") | `tone` `"warm"` (default), `"gold"` (once per page at most), `"surface"`, `"photo"` (needs `image`, optional `imageAlt`, `imagePosition`, `imagePositionMd`, and `scrim` `"full"` (default) or `"text"`: the scrim only behind a `max-w-md` text column at the bottom on a phone and the left from md, the rest of the photo clear); `width` `"wide"` or `"prose"`; `id`, `labelledby`, `class`. Inside a band `text-text`, `text-muted`, `text-accent-text` and `bg-bg` follow the tone; don't put `bg-surface` cards in warm, gold or photo bands. |
| `BentoGrid.astro` + `BentoTile.astro` | Several features of different weight ("And everything else") | Grid: `label`, `class` (a `<ul>`, 1, 2, then 4 columns). Tile: `title`, `size` `"small"`, `"wide"` (2 columns), `"tall"` (2 rows from lg), `"large"` (2 by 2); `tone` `"surface"` (default), `"bg"`, `"warm"` (one standout tile); `headingLevel` 2 to 4 (default 3); `href` (the whole tile links); default slot = the text, slot `media` = an optional picture that bleeds off the bottom. Tiles are headings plus text, never images of text. |
| `VideoLoop.astro` | A 6 to 10 s silent loop instead of a GIF (logging, progress) | `poster` (ImageMetadata at 2x), `webm`, `mp4` (paths under `public/`, each at most 800 KB), `alt` (poster alt, default empty), `locale`, `eager` (LCP: poster eager with `fetchpriority=high`), `sizes`, `frame` `"phone"`, `"app"` (the coach `AppFrame`) or `"plain"`, `caption` `"below"` or `"side"`, `toggle` `"overlay"` (default) or `"below"`, `track` `{ src, srclang, label }` (a WebVTT captions track, off by default), `class`. Default slot = the text equivalent (required in practice). The pause button sits small (24 px) in the middle of the status bar with `frame="phone"`, bottom-right otherwise; `toggle="below"` puts it under the picture with its label visible, for a video with captions burned into its foot (the coach demo). Sources are attached only when the loop nears the viewport (`preload="none"`), it pauses out of view, has a pause button (WCAG 2.2.2), and under `prefers-reduced-motion` or without JavaScript only the poster shows. |
| `CroppedShot.astro` | A coach app element crop with up to 3 numbered callouts | `light` (2x crop), `dark` (same size, optional), `full` `{ light, dark? }` (the full-window shot for the lightbox, defaults to the crop), `alt` (on German pages say the coach app is in English), `callouts` (up to 3 of `{ x, y, label, side? }`, x and y in percent), `locale`, `eager`, `minWidth` (CSS px: below it the crop keeps that width and scrolls sideways instead of shrinking, for wide crops on a phone), `class`. Shows at half the file's pixel width. A label opens to the right of its marker by default; give a callout near the right edge `side: "left"` so its label stays on the image. With `eager` and a `dark` crop both images load lazily (an eager image would download even while hidden), keeping `fetchpriority=high`. The callout labels are real text over the image from lg and a numbered list under it below lg. Every crop sits in an `AppFrame` at the full width of its column, centred on the frame's dotted surface and never upscaled, so every frame on the page is the same width; a `minWidth` crop scrolls sideways inside the frame on a phone. The page must render `<Lightbox />`. |
| `coach/AppFrame.astro` | The coach page's one frame for the product: a browser window with a slim top bar (three dots, "coach.musclequest.app"), one radius, border and shadow | `flush` (no padding or dotted surface, for the video), `class`, `bodyClass`. `CroppedShot` and `VideoLoop frame="app"` use it. |
| `ProofStrip.astro` | The proof line in the hero and the quotes section | `locale`, `show` `"numbers"`, `"quotes"` or `"all"`, `class` (`proof` only for previews). Reads `src/data/proof.ts`; renders nothing while it is empty. |

Social proof lives in `src/data/proof.ts`: the Play rating, the install count, the quotes and the date the numbers were read. The rating and install count show (and may feed `aggregateRating`) only when `showsRatingAndInstalls()` holds: rating at least 4.3 and at least 1,000 installs. Today both are `null` and there are no quotes, so nothing renders. To add proof, edit the constant and its `asOf` date.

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

Commit the updated `src/content/help.json`, `changelog.json` and `plans.json`.

### Premade plan pages

`plans.json` holds the premade plans the app offers today: the files `utils/loadPremadePlans.ts` bundles from `assets/data/` (gitignored in the app; templates and the mobility routines are left out, since the routines are timed holds, not training plans), with the level, goal, days a week, session minutes and equipment from `constants/premadePlanMeta.ts`, and the plan and workout names through `constants/premadeNames.ts` and the German catalogue. Exercise names come from the exercise library (`assets/db/<APP_DATA_DB>`, read with `node:sqlite`, Node 22.13+), because the app shows the library's name for an exercise id and the plan files' own `exercise_name` can be older. German names are the library's `exercise_translations` rows for `de` (what `utils/db/exerciseNames.ts` shows in the app); an exercise without a row keeps its English name, and the sync prints how many. Working sets are written "3 × 8–10" (the rep range across the working sets), warm-ups as a count, rest as the most common rest between working sets (an exercise whose sets rest differently, like Barbell Bent Over Row in the 4-day plan, shows the most common one). The slug comes from the English plan name for a new plan; a plan whose app plan id is already in `plans.json` keeps its slug, so a rename in the app never moves its URL. Plans are read in the app files' array order (then sorted as above) and a rep range shows min to max across the working sets.

Every sync run needs the app's `assets/db/appData7.db` and Node 22.13+ (`node:sqlite`, which prints an ExperimentalWarning).

One page per plan: `/plans/<slug>/` and `/de/plaene/<slug>/`, an index at `/plans/` and `/de/plaene/`, all paired in the sitemap (`astro.config.mjs` builds the pairs from `plans.json`). The introduction per plan is written by hand in `src/content/plans/intro.en.ts` and `intro.de.ts`; a test fails when a synced plan has none, so a new premade plan in the app needs two intros before the site builds with it. The Play button on a plan page uses `utm_campaign=plan-<slug>`.

## Screenshots

Screenshots live in `src/assets/screenshots/` and are wired up by file name in `src/data/screenshots.ts`. To replace one, overwrite the file with the same name. If the file type changes (e.g. `.png` → `.jpg`), update its import. Capture them on the current app with realistic demo data (a few weeks of history, an active plan, some PRs and measurements), portrait, English UI. For the German pages, put captures of the app in German in `src/assets/screenshots/de/` with the same file names; any file missing there falls back to the English one. The app repo's store-screenshot tool (`docs/store-screenshots/`) takes the same German captures in its `src/de/`.

| File | Screen | Should show | Used in |
|---|---|---|---|
| `home.jpg` | Home | Week band with some days done, today's workout, Your lifts | Home hero, social preview image |
| `plan.jpg` | Plan editor | Workouts with sets and reps, ideally a superset | Home Plans tile |
| `measurements.jpg` | Measurements | A body weight chart over 90 days and the log entry form | Home Measurements tile |
| `friend-profile.jpg` | Friend profile | A friend's PR and workout counts and their strength PRs | Home Friends tile |
| `coach-plan.jpg` | Trainer plan overview | A plan "From your trainer", managed, with its workouts | Home Trainer tile |
| `workout.jpg` | Set screen | Mid-workout, pre-filled set, rest strip running | Coach page (for your clients 1) |
| `stats.jpg` | Stats | Weekly recap row, Your lifts, recent PRs | Home Stats tile, coach page (for your clients 3) |
| `phone-sharing.png` | Phone: "Sharing with your trainer" settings | What is shared, since when, pause sharing, sync, data deletion request and disconnect | Coach page (for your clients 2) |

`home.jpg`, `plan.jpg`, `workout.jpg`, `stats.jpg`, `measurements.jpg`, `friend-profile.jpg` and `coach-plan.jpg` (and their German twins in `de/`) come from the app repo's store screenshot captures (`docs/store-screenshots/src/<lang>/`: `home`, `editor`, `set`, `stats`, `measurements`, `friend-profile`, `coach-plan`; December 2026). The five large tiles of the home page's "More in the app" grid each show one as a phone peek bleeding off the tile's bottom edge (`FeatureGrid.astro`; the five small and wide tiles stay text only). `phone-sharing.png` and `de/phone-sharing.png` were taken on the emulator for the demo client of "Carter Strength" (plan 160 Task 6). The other 2.2 captures (workout overview, exercise details) are not used by any page; take them again from the store screenshot tool when a page needs one, and add the id to `src/data/screenshots.ts`. `coach-plan.jpg` shows a stock photo as the plan's cover image.

### Redesign media (plan 157)

How each asset was made is under "Capturing the redesign media" below; the scripts are in `scripts/capture/`.

| Asset | Where | What | How |
|---|---|---|---|
| Phone loops `log-set`, `pr-chart` | `public/media/` and `public/media/de/` (`.webm` and `.mp4`, under 800 KB, 9 to 10 s; `log-set` at 60 fps, `pr-chart` at 30) | Logging a set, and a PR with its chart: home page features 1 and 2 | Emulator screen recording (`screenrecord` for `loop-log`, the emulator's own recorder for `loop-pr`), then `phone-media.sh encode` |
| Loop posters | `src/assets/media/` and `de/` (`log-set-poster.jpg`, `pr-chart-poster.jpg`) | The still shown without JavaScript, under reduced motion and before play | Written by the same `encode` step |
| Recap image | `src/assets/media/recap-share.webp` and `de/` | The app's weekly recap share card, in the closing card on the home page | Screenshot of the app's recap share screen (`recap-share-<lang>.png`), encoded by `phone-media.sh encode` |
| Coach crops | `src/assets/screenshots/coach-crops/<name>.<light or dark>.png` (2x), `<name>.full.<light or dark>.webp` (1440 by 900, lightbox, with the coach app's gold logo since plan 160) | `builder` (hero), `block-weeks`, `session`, `suggestion`, `library`: the coach app's own elements; light and dark follow the page theme; English only | `node scripts/capture/coach-crops.mjs` (Playwright `locator.screenshot()` against the local stack's demo organisation); the numbered callouts are HTML over the image, not baked in |
| Coach video | English: `public/media/coach-demo.v3.mp4`, `.webm`, `coach-demo.v3.en.vtt`; German: `public/media/de/coach-demo.v3.mp4`, `.webm`, `coach-demo.v3.de.vtt` (47.8 s, silent, under 800 KB each, captions burnt in and as VTT) | Target set in the coach app (dark theme), the client's phone logs it, the session comes back. The German cut has German captions and the phone app in German; the coach app is English in both | `coach-video.mjs` (browser parts) plus `phone-media.sh rec` (emulator parts) joined by `coach-video-cut.sh`, once per language |
| Coach video posters | `src/assets/media/coach-demo-poster.jpg` and `de/` | The builder just after "Saved" (11.5 s into the cut) | From the cut's work folder (`coach-demo-poster-<lang>.jpg`) |
| Founder photo | `src/assets/photos/joseph.jpg` | Joseph Bouqdib, beside the founding-trainer offer on the coach page | Supplied by the owner (857 px square original), cropped and re-encoded |
| Share images | `public/og-image.png`, `og-image.de.png`, `og-coach.png`, `og-coach.de.png`, `public/og/plans/<slug>.png` and `<slug>.de.png` (1200 by 630, under 300 KB) | Home: the hero lines and the week chain beside `home.jpg` (German beside `de/home.jpg`); coach: the hero lines beside `coach-crops/builder.dark.png`; each plan: its name, equipment and session length, and its days a week as a number and a 7-dot chain | `scripts/og/template.html` rendered by `scripts/og/render.ts` (plan 161, below) |

### Share images

Every page shares with an image and an `og:image:alt` in its own language: `ogImageFor(page, locale)` (`src/lib/ogImage.ts`) picks them, and `BaseLayout` takes `og` (`"home"`, the default, `"coach"` or `{ plan: slug }`). A plan without a rendered image falls back to the language's home image. After a change to the hero copy, `home.jpg`, `coach-crops/builder.dark.png` or `src/content/plans.json`, render them again and commit the PNGs:

```bash
npx tsx scripts/og/render.ts          # all; ONLY=plans or ONLY=home,coach for some
```

The script loads Chromium from the coach repo's Playwright (`COACH_DIR`, default `~/Projects/musclequest-coach`); it is not a dependency of this site.

### Home page media

Since plan 157 the home page shows the two phone loops (Logging: `log-set`, Progress: `pr-chart`, German under `de/`), the recap share image in the closing card (`src/assets/media/recap-share.webp`), `home.jpg` in the hero (with the week it shows, 3 of 4, as a stat) and `plan.jpg` in the Plans tile.

The photo band was removed in plan 161 (its point, made for the gym floor, is a small bento tile); `Band` still supports `tone="photo"` for a later photo.

### Capturing the redesign media

Plan 157's loops, coach crops and coach video come from `scripts/capture/` (December 2026); plan 160 re-recorded the coach video and re-captured the coach crops and `phone-sharing.png` (9 December 2026, notes below). Local stack only (the app repo's Supabase stack in Docker), never the hosted project. All coach media show one demo organisation, "Carter Strength", with the trainer "Dana Carter" and the client "Jamie Thornbury".

- **Demo data** (local, by hand in SQL on `supabase_db_MuscleQuest`, after the coach repo's `npm run e2e:seed`): the demo client "Alex Morgan (demo)" renamed "Jamie Thornbury" (`coaching.clients.display_name_snapshot` and `public.profiles.display_name`), the organisation "E2E Org" renamed "Carter Strength", the `Demo: ` prefix dropped from template, plan, exercise and history plan names, the block weeks labelled Base, Build, Peak and Deload, the bench press target removed from the base sets (the video sets it again) and week 2 and 3 overrides at 105 and 107.5 kg added (`coaching.plan_block_week_sets`), the 26 Nov Lower session given a session note, a set note, efforts 7 to 9 and squat feedback "hard", the trainer's profile name "Dana Carter", and a password set on the demo client for the phone sign-in. The coach repo's Playwright specs expect the seeded names: `npm run e2e:seed` there restores them.
- **Coach crops:** start the coach dev server against the local stack (`npx vite dev --port 3000` in `../musclequest-coach`), then `node scripts/capture/coach-crops.mjs` writes `src/assets/screenshots/coach-crops/<name>.<light|dark>.png` (2x, each pair the same size) and `<name>.full.<light|dark>.webp` (the 1440 by 900 window for the lightbox). Playwright is loaded from the coach repo (`COACH_DIR`); `ONLY=builder,session` redoes some.
- **Coach video:** `node scripts/capture/coach-video.mjs builder <work>` (sets a 102.5 kg target and saves), then the phone part on the emulator signed in as the demo client (`scripts/capture/phone-media.sh rec <name> <secs> <taps>` per step: open the app, Start, log bench set 1; the other 16 sets are logged off camera so the session is complete; then Finish, plus a screenshot of the summary as `phone-summary.png`), then `node scripts/capture/coach-video.mjs client <work>`, then `scripts/capture/coach-video-cut.sh <work> <out> <lang> <captions.tsv>` joins them per language, burns in the captions and writes `coach-demo.v3.mp4`, `coach-demo.v3.webm` and `coach-demo.v3.<lang>.vtt` (the posters are `src/assets/media/coach-demo-poster.jpg` and `de/`, from the work folder). The phone takes are named `<lang>-phone-1.mp4` to `<lang>-phone-4.mp4` and `<lang>-phone-summary.png`; `coachDemo(lang)` in `src/data/media.ts` names the files the page uses. The builder step changes the demo plan, so run it once per data reset.
- **Plan 160 re-capture (9 December 2026):** app master 17e9e45c as a local-stack release build (`npm run build:local-e2e:stack`), coach app main 058d632 (gold logo). The data step above was redone by name after a fresh `e2e:seed`, with these differences: that seed's Lower session in block week 3 is on 25 Nov (it carries the notes, efforts and a squat feedback row "hard"; its seeded "skipped couch stretch" deviation was cleared so the crop reads "No changes from the plan"), the seeded 7 Dec Upper was marked deleted as in plan 157, and the seeded Barbell Curl suggestion was pointed at the lateral raise of the 27 Nov Full body session (16 kg, +1 kg) for the `suggestion` crop, which now scrolls its card into view. The phone signed in as the demo client with the emulator clock on Monday 7 Dec (so the schedule's Upper is today's workout) and logged every set, warm-ups included, with no skipped sets. A realistic duration: after the last set but one, the emulator clock moved forward about an hour (`adb root`, `settings put global auto_time 0`, `cmd alarm set-time <ms>`; never `adb shell date`), so the summary reads 1 h 9 min (English) and 1 h 6 min (German) for 17 sets; `auto_time 1` restored it afterwards. The German take was a full second session with the app in German (`cmd locale set-app-locales com.isotronic.musclequest --locales de-DE`), recorded first, then marked deleted on the server and the app data cleared before the English take; the coach History part of the German cut was recorded with that session's duration set to 66 min (the phone floors minutes, the coach app rounds them), then restored. The video is the coach app's dark theme (`THEME=dark`, the default of `coach-video.mjs` now). The builder step types `3x6-8 @102.5kg r150` into the bench press's Quick entry and saves (the same sets as choosing kg per set, without the "Fix 1 problem before saving" flash that choice shows until each value is typed). Cuts: `P_START="1.2 0.8 0.6 0" coach-video-cut.sh <work> public/media en scripts/capture/coach-demo-captions.en.tsv` and `P_START="0.3 0.8 0.6 0" coach-video-cut.sh <work> public/media/de de scripts/capture/coach-demo-captions.de.tsv`; the German caption lines are the German page's transcript, at the English timings. `phone-sharing.png` (and `de/`) is the app's "Sharing with your trainer" screen at 1080 by 2400 (`adb shell wm size 1080x2400`), scrolled to the consent bullets and the two buttons, status bar in demo mode, quantised to 256 colours.
- **Phone loops:** emulator `maestro-34` with the 2.2 store-capture data and app locale (app repo `docs/store-screenshots/README.md`), `phone-media.sh demo-mode on`, then `loop-log` and `loop-pr` on the right screens (see the script) per language, a screenshot of the recap share screen (`recap-share-<lang>.png`; for a week that is up on the one before, the 26 and 27 Nov sessions were marked deleted in a copy of `userData.db` pushed for the capture only), and `phone-media.sh encode <work> .` writes `public/media/{log-set,pr-chart}.{webm,mp4}` and the posters in `src/assets/media/` (`log-set-poster.jpg`, `pr-chart-poster.jpg`, `recap-share.webp`); German files go under `de/` in both folders and, like the screenshots, fall back to English when missing.
- **Phone loops, re-recorded 8 December 2026:** an app build with the progress chart fix (app branch `fix/progress-chart-month-labels`, 7235f2bf; 90-day labels show each month once). The set slide after Complete set was invisible in the first take for two reasons, both fixed: set 1 and set 2 pre-filled the same 100 kg × 8, and `screenrecord` dropped the slide's frames. For the take, last time's bench sets 2 and 3 were changed to 102.5 kg × 6 and 105 kg × 6 in the emulator's `userData.db` (restored to 100 kg × 8 afterwards), so set 2 pre-fills 100 kg × 6 (the weight carries over from set 1, the reps come from last time). The emulator ran with `-gpu host` on an otherwise idle machine; `phone-media.sh check <take>` lists the frames that change, and a usable take has 10 to 15 across the slide (the first take had 3 to 5). The `log-set` loop is encoded at 60 fps because the slide lasts about 200 ms. Each take also caught one frame of the next set's page drawn in place before it slides in (an app quirk, 4 to 10 ms long); `encode` leaves it out with a per-language drop window. The `pr-chart` take uses the emulator's own recorder (`adb emu screenrecord`, 24 fps WebM), which keeps recording through the chart animation that stalls `screenrecord`, so no still of the chart is needed any more.
- **Share images:** `npx tsx scripts/og/render.ts` (see "Share images").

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

1. ~~Placeholder screenshots~~ Done: real `coach-*.png` and `phone-sharing.png` in place, `public/og-coach.png` regenerated (now by `scripts/og/render.ts`).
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

## Search (sitemap, Search Console)

`@astrojs/sitemap` writes `sitemap-index.xml`. Each English and German page names the other and the English one as `x-default`, as the pages' own hreflang links do. `<lastmod>` is the date of the last commit to the files a page is built from (its view and its content, not the shared layout), mapped in `scripts/lib/lastmod.ts`; a test fails when a page in `src/pages` has no line there. In a shallow clone every file would carry the newest commit's date, so the sitemap then leaves `<lastmod>` out; check after a deploy that `https://musclequest.app/sitemap-0.xml` has dates, and if it has none, the Pages build clones shallow.

Owner steps (site UX audit SEO-02):

1. Verify musclequest.app in Google Search Console (a DNS TXT record in Cloudflare) and in Bing Webmaster Tools.
2. Submit `https://musclequest.app/sitemap-index.xml` in both.
3. Request indexing of `/`, `/help/`, `/delete-account/`, `/plans/` and `/coach/`.
4. Ask Product Hunt to update the MuscleQuest listing: the tagline, and the GitHub link that points at the private repository.
5. Two weeks after the redesign went live (2026-12-09), search "MuscleQuest app" and "MuscleQuest delete account" again and note where the site ranks.

## Deploy (Cloudflare Pages)

- Build command: `npm run build`
- Output directory: `dist`
- Environment variable: `NODE_VERSION=22`
- Analytics: Cloudflare Web Analytics, enabled on the Pages project (no code, no cookies)
