import { expect, test } from "vitest";
import { stripLeadingEmoji } from "./text";

test("strips a simple emoji and the space after it", () => {
  expect(stripLeadingEmoji("🎉 New plans")).toBe("New plans");
});

test("strips an emoji with a variation selector", () => {
  expect(stripLeadingEmoji("⚙️ Settings")).toBe("Settings");
  expect(stripLeadingEmoji("❤️ Friends")).toBe("Friends");
});

test("strips skin tone, ZWJ sequences and flags", () => {
  expect(stripLeadingEmoji("👍🏽 Nice")).toBe("Nice");
  expect(stripLeadingEmoji("🏋️‍♀️ Workouts")).toBe("Workouts");
  expect(stripLeadingEmoji("👩‍👩‍👧 Family")).toBe("Family");
  expect(stripLeadingEmoji("🇩🇪 Deutsch")).toBe("Deutsch");
});

test("leaves text without an emoji alone, including digits and punctuation", () => {
  expect(stripLeadingEmoji("Plain title")).toBe("Plain title");
  expect(stripLeadingEmoji("2.2 release #1")).toBe("2.2 release #1");
});

test("keeps an emoji that is not at the start", () => {
  expect(stripLeadingEmoji("Party 🎉 time")).toBe("Party 🎉 time");
  expect(stripLeadingEmoji(" 🎉 Indented")).toBe(" 🎉 Indented");
});

test("only the first emoji goes", () => {
  expect(stripLeadingEmoji("🎉 🎉 Twice")).toBe("🎉 Twice");
});
