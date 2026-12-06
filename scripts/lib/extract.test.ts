import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
import { extractHelp, extractWhatsNew } from "./extract";

const fixture = (name: string) => readFileSync(new URL(`../__fixtures__/app/constants/${name}`, import.meta.url), "utf8");

test("extracts help groups, text bodies and steps bodies", () => {
  const groups = extractHelp(fixture("HelpData.ts"), "HelpData.ts");
  expect(groups).toHaveLength(1);
  expect(groups[0]!.id).toBe("training");
  expect(groups[0]!.title).toBe("Training");
  const [plate, rest, plans] = groups[0]!.sections;
  expect(plate).toEqual({ id: "plate-calculator", title: "Plate Calculator", body: { type: "text", text: "See which plates to load." } });
  expect(rest!.body).toEqual({
    type: "steps",
    lead: "The rest timer starts automatically.",
    steps: ["Use the ± buttons.", "Configure it in Settings."],
    ordered: false,
  });
  expect(plans!.body).toMatchObject({ type: "steps", ordered: true });
});

test("extracts releases and entries with the exact msgid text", () => {
  const { releases, entries } = extractWhatsNew(fixture("WhatsNew.ts"), "WhatsNew.ts");
  expect(releases).toEqual([
    { version: "0.8", date: "2024-11" },
    { version: "0.9", date: "2025-02" },
    { version: "1.0", date: "2026-05" },
  ]);
  expect(entries[0]).toEqual({ version: 801, release: "0.8", message: "\n🚀 MuscleQuest Is Here!\n\nThe first public release.\n" });
  expect(entries).toHaveLength(2);
});

test("throws a SyncError naming the file when an export is missing", () => {
  expect(() => extractHelp("export const OTHER = [];", "HelpData.ts")).toThrow(/HelpData\.ts.*HELP_DATA/);
});

test("throws when a msg template has interpolations", () => {
  const src = "export const HELP_DATA = [{ id: 'a', group: msg`Hi ${name}`, sections: [] }];";
  expect(() => extractHelp(src, "HelpData.ts")).toThrow(/interpolation/);
});

test("throws when a field has an unexpected shape", () => {
  const src = "export const HELP_DATA = [{ id: 1, group: msg`G`, sections: [] }];";
  expect(() => extractHelp(src, "HelpData.ts")).toThrow(/HelpData\.ts.*id/);
});

test("resolves a step that names a module-level msg constant, and keeps the Android steps", () => {
  const src = [
    "const SHARED = msg`Shared step.`;",
    "export const HELP_DATA = [{ id: 'g', group: msg`G`, sections: [{ id: 's', title: msg`S`,",
    "  body: { lead: msg`Lead`, steps: [msg`One`, SHARED], iosSteps: [SHARED] } }] }];",
  ].join("\n");
  expect(extractHelp(src, "HelpData.ts")[0]!.sections[0]!.body).toEqual({
    type: "steps",
    lead: "Lead",
    steps: ["One", "Shared step."],
    ordered: true,
  });
});

test("throws when a step names something that is not a msg template", () => {
  const src = "const X = 1; export const HELP_DATA = [{ id: 'g', group: X, sections: [] }];";
  expect(() => extractHelp(src, "HelpData.ts")).toThrow(/msg/);
});

test("leaves out entries held back behind a feature flag", () => {
  const src = [
    "export const RELEASES = [{ version: '2.2', date: '2026-12' }];",
    "export const WHATS_NEW_ENTRIES = [",
    "  { version: 1, release: '2.2', message: msg`Shipped` },",
    "  ...(FLAG ? [{ version: 2, release: '2.2', message: msg`Held` }] : []),",
    "];",
  ].join("\n");
  expect(extractWhatsNew(src, "WhatsNew.ts").entries.map((e) => e.message)).toEqual(["Shipped"]);
});

test("throws on any other spread in the entries", () => {
  const src = "export const RELEASES = []; export const WHATS_NEW_ENTRIES = [...OTHER];";
  expect(() => extractWhatsNew(src, "WhatsNew.ts")).toThrow(/not an object/);
});
