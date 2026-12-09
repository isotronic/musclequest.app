// Records the coach parts of the coach demo video (plan 157 Task 2, D7 A).
//   node scripts/capture/coach-video.mjs builder <out-dir>   part 1: a 102.5 kg target on the bench press's working sets (quick entry), save
//   node scripts/capture/coach-video.mjs client <out-dir>    part 3: the client's history shows the new session
// THEME=dark|light picks the coach app's theme (default dark, plan 160; plan 157's v2 was light).
// Then the phone part is recorded step by step with scripts/capture/phone-media.sh rec, and
// scripts/capture/coach-video-cut.sh joins the three.
import { mkdirSync, renameSync } from "node:fs";
import { COACH_URL, chromium, demoIds, settle, signIn, themedContext } from "./coach-lib.mjs";

const [part, outDir = "media-work"] = process.argv.slice(2);
if (!["builder", "client"].includes(part)) throw new Error("part must be builder or client");
mkdirSync(outDir, { recursive: true });

const theme = process.env.THEME ?? "dark";
if (!["light", "dark"].includes(theme)) throw new Error("THEME must be light or dark");
const { client, plan } = await demoIds();
const browser = await chromium.launch();
// Sign in outside the recording.
const login = await themedContext(browser, theme);
const loginPage = await login.newPage();
await signIn(loginPage);
const storageState = await login.storageState();
await login.close();

const context = await themedContext(browser, theme, {
  viewport: { width: 1280, height: 800 },
  storageState,
  recordVideo: { dir: outDir, size: { width: 1280, height: 800 } },
});
const page = await context.newPage();
const slow = (ms) => page.waitForTimeout(ms);

if (part === "builder") {
  await page.goto(`${COACH_URL}/clients/${client}/plans/${plan}`);
  await settle(page, 1500);
  await page
    .getByRole("button", { name: /Edit\s*Barbell Bench Press/ })
    .first()
    .click();
  await slow(1500);
  // Quick entry fills every working set at once and keeps the warm-up. Choosing "kg" per set
  // instead flashes "Fix 1 problem before saving" until each value is typed.
  const quick = page.getByLabel("Quick entry");
  await quick.click();
  await quick.pressSequentially("3x6-8 @102.5kg r150", { delay: 110 });
  await slow(700);
  await quick.press("Enter");
  await slow(1800);
  await slow(800);
  await page.screenshot({ path: `${outDir}/before-save.png` });
  await page.getByRole("button", { name: "Save plan" }).click({ timeout: 5000 });
  await slow(3000);
} else {
  await page.goto(`${COACH_URL}/clients/${client}/history`);
  await settle(page, 2000);
  await page.getByRole("link", { name: "Upper" }).first().click();
  await settle(page, 4000);
  await page.mouse.wheel(0, 260);
  await slow(3000);
}

const video = page.video();
await context.close();
renameSync(await video.path(), `${outDir}/coach-${part}.webm`);
await browser.close();
console.log(`${outDir}/coach-${part}.webm`);
