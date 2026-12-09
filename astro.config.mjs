import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { existsSync, readFileSync, renameSync, rmdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { lastmodFor } from "./scripts/lib/lastmod.ts";

// Cloudflare Pages serves the nearest 404.html for a missing path, so /de/... misses need dist/de/404.html.
// Astro writes non-root 404 pages as de/404/index.html; move them into place.
const localized404 = {
  name: "localized-404",
  hooks: {
    "astro:build:done": ({ dir }) => {
      for (const locale of ["de"]) {
        const from = fileURLToPath(new URL(`${locale}/404/index.html`, dir));
        if (!existsSync(from)) continue;
        renameSync(from, fileURLToPath(new URL(`${locale}/404.html`, dir)));
        rmdirSync(fileURLToPath(new URL(`${locale}/404/`, dir)));
      }
    },
  },
};

// English and German URLs of pages whose slug differs per language.
const PAIRED_SLUGS = [
  ["https://musclequest.app/imprint/", "https://musclequest.app/de/impressum/"],
  ["https://musclequest.app/privacy-policy/", "https://musclequest.app/de/datenschutz/"],
  ["https://musclequest.app/terms/", "https://musclequest.app/de/nutzungsbedingungen/"],
  ["https://musclequest.app/free-workout-tracker/", "https://musclequest.app/de/kostenloser-trainingstracker/"],
  // The premade plan pages: /plans/ and /plans/<slug>/ against /de/plaene/ and /de/plaene/<slug>/ (src/content/plans.json).
  ["https://musclequest.app/plans/", "https://musclequest.app/de/plaene/"],
  ...JSON.parse(readFileSync(new URL("./src/content/plans.json", import.meta.url), "utf8")).plans.map((p) => [
    `https://musclequest.app/plans/${p.slug}/`,
    `https://musclequest.app/de/plaene/${p.slug}/`,
  ]),
];

export default defineConfig({
  site: "https://musclequest.app",
  trailingSlash: "always",
  build: { format: "directory" },
  i18n: {
    locales: ["en", "de", "es", "fr"],
    defaultLocale: "en",
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    localized404,
    sitemap({
      filter: (page) => !page.includes("/404"),
      // Adds hreflang links between pages that exist in both languages.
      i18n: { defaultLocale: "en", locales: { en: "en-GB", de: "de" } },
      // The legal notice and the privacy policy have a different slug per language, so the i18n map can't pair them.
      // Every paired page also names the English one as x-default, as the pages' own hreflang links do (BaseLayout),
      // and carries the date of the last commit to its sources (scripts/lib/lastmod.ts).
      serialize(item) {
        for (const [en, de] of PAIRED_SLUGS) {
          if (item.url === en || item.url === de) {
            item.links = [
              { url: en, lang: "en-GB" },
              { url: de, lang: "de" },
            ];
          }
        }
        const en = item.links?.find((l) => l.lang === "en-GB");
        if (en) item.links = [...item.links.filter((l) => l.lang !== "x-default"), { url: en.url, lang: "x-default" }];
        const lastmod = lastmodFor(item.url);
        if (lastmod) item.lastmod = lastmod;
        return item;
      },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
