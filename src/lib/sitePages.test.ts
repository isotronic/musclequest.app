import { expect, test } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { privacyContent } from "../content/privacy";

// Source checks for pages whose copy lives in the .astro file or in long legal content (plan 159).
const read = (path: string) => readFileSync(join(process.cwd(), path), "utf8");

test("the delete page names no Apple sign-in until iOS ships (LEG-14)", () => {
  const source = read("src/views/DeleteAccountPage.astro");
  expect(source).not.toMatch(/Apple ID|Apple-ID|privaterelay|Hide My Email|E-Mail-Adresse verbergen/);
});

test("the privacy policy links the live Fider and EDPB pages (TECH-02)", () => {
  for (const locale of ["en", "de"] as const) {
    const text = JSON.stringify(privacyContent(locale));
    expect(text).not.toContain("fider.io/privacy");
    expect(text).toContain("https://www.fider.io/legal/privacy");
    expect(text).not.toContain("about-edpb/members_en");
    expect(text).toContain("https://www.edpb.europa.eu/about-edpb/our-members_en");
  }
});

test("no page can be framed (TECH-01, half)", () => {
  expect(read("public/_headers")).toMatch(/\/\*\n(  .+\n)*  Content-Security-Policy: frame-ancestors 'none'/);
});

test("the form section is labelled by its own h2 now that the offer card is separate (plan 160 review)", () => {
  expect(read("src/components/coach/RequestAccessForm.astro")).toMatch(/<h2 id="rf-title"/);
  expect(read("src/components/coach/EarlyAccess.astro")).toMatch(/<section id="request"[^>]*aria-labelledby="rf-title"/);
});
