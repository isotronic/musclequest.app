// Records the coach parts of the coach demo video (plan 157 Task 2, D7 A).
//   node scripts/capture/coach-video.mjs builder <out-dir>   part 1: set targets on the bench press, save
//   node scripts/capture/coach-video.mjs client <out-dir>    part 3: the client's history shows the new session
// Then the phone part is recorded step by step with scripts/capture/phone-media.sh rec, and
// scripts/capture/coach-video-cut.sh joins the three.
import { mkdirSync, renameSync } from "node:fs";
import { COACH_URL, chromium, demoIds, settle, signIn, themedContext } from "./coach-lib.mjs";

const [part, outDir = "media-work"] = process.argv.slice(2);
if (!["builder", "client"].includes(part)) throw new Error("part must be builder or client");
mkdirSync(outDir, { recursive: true });

const { client, plan } = await demoIds();
const browser = await chromium.launch();
// Sign in outside the recording.
const login = await themedContext(browser, "light");
const loginPage = await login.newPage();
await signIn(loginPage);
const storageState = await login.storageState();
await login.close();

const context = await themedContext(browser, "light", {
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
  for (const n of [2, 3, 4]) {
    const row = page.getByRole("group", { name: `Set ${n}`, exact: true });
    await row.locator('select[data-col="target-type"]').selectOption("kg");
    await slow(400);
    const value = row.locator('input[data-col^="target"]');
    await value.click();
    await value.pressSequentially("102.5", { delay: 90 });
    await slow(500);
  }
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
