// Coach app element crops for the redesign (plan 157 Task 2), in the coach
// app's light and dark themes at 2x, plus a full-window shot of each for the
// lightbox. Each light/dark pair shares one clip box, so both files have the
// same pixel size.
//   node scripts/capture/coach-crops.mjs [out-dir]   (default src/assets/screenshots/coach-crops)
import { mkdirSync } from "node:fs";
import sharp from "sharp";
import { COACH_URL, chromium, demoIds, psql, settle, signIn, themedContext } from "./coach-lib.mjs";

const outDir = process.argv[2] ?? "src/assets/screenshots/coach-crops";
mkdirSync(outDir, { recursive: true });
const { client, plan } = await demoIds();
// The demo client's Lower session of 26 Nov (with the notes added in the README's data step).
const session = psql(
  `select id from coaching.completed_workouts where client_id = '${client}' and notes like 'Felt strong%' order by local_date desc limit 1`
);

/** Union of the boxes of several locators, padded, in CSS pixels; padBottom overrides the bottom padding. */
async function unionBox(locators, pad = 0, padBottom = pad) {
  const boxes = [];
  for (const l of locators) boxes.push(await l.boundingBox());
  const x = Math.min(...boxes.map((b) => b.x)) - pad;
  const y = Math.min(...boxes.map((b) => b.y)) - pad;
  const r = Math.max(...boxes.map((b) => b.x + b.width)) + pad;
  const btm = Math.max(...boxes.map((b) => b.y + b.height)) + padBottom;
  return { x: Math.round(x), y: Math.round(y), width: Math.round(r - x), height: Math.round(btm - y) };
}

/** The lateral raise's pending suggestion card (README, Capturing the redesign media). */
function suggestionCard(page) {
  return page
    .locator("li, article, div")
    .filter({ has: page.getByRole("button", { name: "Approve" }) })
    .filter({ hasText: "Dumbbell Lateral Raise" })
    .filter({ hasNotText: "Cable Lat Pulldown" })
    .last();
}

const shots = [
  {
    name: "block-weeks",
    viewport: { width: 1200, height: 900 },
    url: `/clients/${client}/plans/${plan}`,
    async prepare(page) {
      await page.getByRole("button", { name: "Block grid" }).click();
      await page.waitForTimeout(1200);
    },
    box: (page) =>
      unionBox([
        page
          .locator("section, div")
          .filter({ has: page.getByText("Block grid", { exact: true }) })
          .filter({ has: page.locator("table") })
          .last(),
      ]),
  },
  {
    name: "suggestion",
    viewport: { width: 1000, height: 900 },
    url: `/clients/${client}/feedback`,
    // The card can sit below other pending suggestions: scroll it to the middle of the window.
    async prepare(page) {
      await suggestionCard(page).evaluate((el) => el.scrollIntoView({ block: "center" }));
      await page.waitForTimeout(600);
    },
    box: (page) => unionBox([suggestionCard(page)]),
  },
  {
    name: "session",
    viewport: { width: 1100, height: 1000 },
    url: `/clients/${client}/history/${session}`,
    async prepare(page) {
      await page.mouse.wheel(0, 80);
      await page.waitForTimeout(600);
    },
    box: async (page) => {
      // The session card: the nearest ancestor of "Correct session" that holds the client's note.
      const head = page
        .getByRole("button", { name: "Correct session" })
        .locator("xpath=ancestor::*[contains(., 'Felt strong')][1]");
      const squat = page
        .getByText("Grindy last rep", { exact: false })
        .first()
        .locator("xpath=ancestor::*[contains(., 'Barbell Back Squat')][1]");
      return unionBox([head, squat], 2);
    },
  },
  {
    name: "library",
    viewport: { width: 1100, height: 900 },
    url: `/exercises`,
    async prepare(page) {
      await page.getByLabel("Target muscle").selectOption({ label: "lats" });
      await page.waitForTimeout(800);
      await page.getByLabel("Equipment").selectOption({ label: "cable" });
      await settle(page, 1500);
    },
    box: async (page) => {
      const rows = page.locator("tbody tr");
      return unionBox([page.getByPlaceholder("Search by name"), page.getByLabel("Tracking type"), rows.nth(3)], 12, 0); // ends on the 4th row's bottom border
    },
  },
  {
    name: "builder",
    url: `/clients/${client}/plans/${plan}`,
    viewport: { width: 1440, height: 1500 },
    box: async (page) => {
      const tabs = page.getByRole("button", { name: /^Upper/ }).first();
      const group = page
        .locator("div")
        .filter({ has: page.getByRole("button", { name: "Ungroup" }) })
        .filter({ hasText: "Cable Triceps Pushdown" })
        .last();
      const name = page.getByLabel("Workout name");
      return unionBox([tabs, group, name], 14);
    },
  },
];

const only = process.env.ONLY?.split(",");
const browser = await chromium.launch();
const login = await themedContext(browser, "light");
const lp = await login.newPage();
await signIn(lp);
const storageState = await login.storageState();
await login.close();

for (const shot of shots) {
  if (only && !only.includes(shot.name)) continue;
  let clip;
  for (const theme of ["light", "dark"]) {
    const context = await themedContext(browser, theme, {
      storageState,
      deviceScaleFactor: 2,
      viewport: shot.viewport ?? { width: 1440, height: 900 },
    });
    const page = await context.newPage();
    await page.goto(COACH_URL + shot.url);
    await settle(page, 1500);
    await shot.prepare?.(page);
    await page.mouse.move(0, 0);
    clip ??= await shot.box(page);
    await page.screenshot({ path: `${outDir}/${shot.name}.${theme}.png`, clip });
    // The full window (1440 by 900) for the lightbox, as WebP.
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.waitForTimeout(800);
    const full = await page.screenshot();
    await sharp(full).webp({ quality: 88 }).toFile(`${outDir}/${shot.name}.full.${theme}.webp`);
    await context.close();
    console.log(shot.name, theme, JSON.stringify(clip));
  }
}
await browser.close();
