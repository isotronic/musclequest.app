// Renders the share images (plan 161, SEO-03) from scripts/og/template.html with Chromium from the
// coach repo's Playwright (not a dependency of this site), into public/:
//   og-image.png, og-image.de.png        home (the hero lines beside the home screen)
//   og-coach.png, og-coach.de.png        coach (the hero lines beside the plan builder, dark)
//   og/plans/<slug>.png and .de.png      every premade plan in src/content/plans.json
// Run by hand after a change to the hero copy, the screenshots or plans.json, then commit:
//   npx tsx scripts/og/render.ts            (ONLY=plans or ONLY=home,coach to redo some)
import { createRequire } from "node:module";
import { mkdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { getHome } from "../../src/content/home";
// The content objects directly: the coach index reads import.meta.env, which only Astro and Vite set.
import { coach as coachEn } from "../../src/content/coach/en";
import { coach as coachDe } from "../../src/content/coach/de";
import { allPlans, equipmentLabel } from "../../src/lib/plans";
import { t, type SiteLocale } from "../../src/i18n/ui";

const ROOT = join(import.meta.dirname, "../..");
const COACH_DIR = process.env.COACH_DIR ?? join(process.env.HOME!, "Projects/musclequest-coach");
const { chromium } = createRequire(join(COACH_DIR, "package.json"))("playwright");
const only = process.env.ONLY?.split(",");

type Og = { brand: string; title: string; line: string; chain: [number, number]; kind: "phone" | "window" | "stat"; image?: string; stat?: { n: string; label: string; level: string } };
const LOCALES: SiteLocale[] = ["en", "de"];
const suffix = (l: SiteLocale) => (l === "en" ? "" : `.${l}`);
const shot = (l: SiteLocale, name: string) => `../../src/assets/screenshots/${l === "en" ? "" : `${l}/`}${name}`;
const jobs: { out: string; og: Og; group: string }[] = [];

for (const l of LOCALES) {
  const h = getHome(l).hero;
  jobs.push({ group: "home", out: `public/og-image${suffix(l)}.png`, og: { brand: "MuscleQuest", title: h.titleLead, line: h.titleAccent, chain: [h.stat.done, h.stat.total], kind: "phone", image: shot(l, "home.jpg") } });
  const c = (l === "de" ? coachDe : coachEn).hero;
  jobs.push({ group: "coach", out: `public/og-coach${suffix(l)}.png`, og: { brand: "MuscleQuest <span>Coach</span>", title: c.titleLead, line: c.titleAccent, chain: [3, 3], kind: "window", image: "../../src/assets/screenshots/coach-crops/builder.dark.png" } });
  for (const p of allPlans()) {
    const minutes = t(l, "plans.card.minutes").replace("{n}", String(p.sessionMinutes));
    jobs.push({
      group: "plans",
      out: `public/og/plans/${p.slug}${suffix(l)}.png`,
      og: {
        brand: "MuscleQuest",
        title: p.name[l],
        line: `${equipmentLabel(p, l)}, ${minutes}`,
        chain: [p.daysPerWeek, 7],
        kind: "stat",
        stat: { n: String(p.daysPerWeek), label: t(l, "plans.fact.days"), level: t(l, `plans.level.${p.level}`) },
      },
    });
  }
}

mkdirSync(join(ROOT, "public/og/plans"), { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const job of jobs.filter((j) => !only || only.includes(j.group))) {
  await page.goto(`file://${join(ROOT, "scripts/og/template.html")}`);
  await page.evaluate((og: Og) => (window as unknown as { render: (o: Og) => void }).render(og), job.og);
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map((i) => i.decode().catch(() => {})));
  });
  await page.screenshot({ path: join(ROOT, job.out), type: "png" });
  console.log(job.out, Math.round(statSync(join(ROOT, job.out)).size / 1024), "KB");
}
await browser.close();
