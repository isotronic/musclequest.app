// Shared helpers for the coach captures (plan 157 Task 2). Playwright is not a
// dependency of this site: it is loaded from the coach repo's node_modules.
// Local stack only: the coach dev server must run against the local Supabase
// stack (see README "Capturing the redesign media").
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";

export const COACH_DIR = process.env.COACH_DIR ?? `${process.env.HOME}/Projects/musclequest-coach`;
export const COACH_URL = process.env.COACH_URL ?? "http://localhost:3000";

if (!/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(COACH_URL)) {
  throw new Error(`COACH_URL must be a local dev server, got ${COACH_URL}`);
}

const require = createRequire(`${COACH_DIR}/package.json`);
export const { chromium } = require("playwright");

/** The E2E trainer's login from the coach repo's .env.e2e (local accounts only). */
export function trainerAccount() {
  const env = Object.fromEntries(
    readFileSync(`${COACH_DIR}/.env.e2e`, "utf8")
      .split("\n")
      .filter((l) => l.includes("="))
      .map((l) => [l.slice(0, l.indexOf("=")), l.slice(l.indexOf("=") + 1).trim()])
  );
  return { email: env.E2E_TRAINER_EMAIL, password: env.E2E_TRAINER_PASSWORD };
}

/** The demo client (the seed's client 1, renamed for the site) and their current plan. */
export async function demoIds() {
  const row = psql(
    "select c.id || '|' || cp.id from coaching.clients c join coaching.client_plans cp on cp.client_id = c.id and cp.is_current " +
      `where c.display_name_snapshot = '${process.env.DEMO_CLIENT ?? "Jamie Thornbury"}' limit 1`
  );
  const [client, plan] = row.split("|");
  if (!client || !plan)
    throw new Error("demo client not found: rename it first (README, Capturing the redesign media)");
  return { client, plan };
}

export async function signIn(page) {
  const { email, password } = trainerAccount();
  await page.goto(`${COACH_URL}/login`);
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill(password);
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await page.waitForURL(/\/clients$/, { timeout: 60_000 });
}

/** A context in the coach app's light or dark theme (localStorage "mq-theme"). */
export async function themedContext(browser, theme, options = {}) {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    colorScheme: theme,
    ...options,
  });
  await context.addInitScript((t) => window.localStorage.setItem("mq-theme", t), theme);
  return context;
}

export async function settle(page, ms = 1200) {
  await page.waitForLoadState("networkidle").catch(() => {});
  await page.waitForTimeout(ms);
}

import { execFileSync } from "node:child_process";
/** Runs SQL on the LOCAL stack's database container (never a hosted project). */
export function psql(sql) {
  return execFileSync("docker", [
    "exec",
    process.env.DB_CONTAINER ?? "supabase_db_MuscleQuest",
    "psql",
    "-U",
    "postgres",
    "-Atc",
    sql,
  ])
    .toString()
    .trim();
}
