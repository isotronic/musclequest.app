import { describe, expect, test } from "vitest";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { LOOP_IDS, coachDemo, loopMedia } from "./media";

const PUBLIC = join(__dirname, "../../public");
const exists = (path: string) => existsSync(join(PUBLIC, path));

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : [path];
  });
}

describe("media files (cached for a year under versioned names, plan 160)", () => {
  test("every loop and the coach demo resolve to files in public/media", () => {
    for (const lang of ["en", "de"] as const) {
      for (const id of LOOP_IDS) {
        const { webm, mp4 } = loopMedia(lang, id);
        expect(exists(webm), webm).toBe(true);
        expect(exists(mp4), mp4).toBe(true);
      }
      const demo = coachDemo(lang);
      for (const path of [demo.webm, demo.mp4, demo.track.src]) expect(exists(path), path).toBe(true);
      expect(demo.track.srclang).toBe(lang);
    }
  });

  test("every media name carries a version", () => {
    for (const path of files(join(PUBLIC, "media"))) expect(path).toMatch(/\.v\d+\.(\w+\.)?(mp4|webm|vtt)$/);
  });

  test("every literal /media/ path in src exists", () => {
    const sources = files(join(__dirname, "..")).filter((p) => /\.(astro|ts)$/.test(p) && !p.endsWith(".test.ts"));
    for (const source of sources) {
      for (const [path] of readFileSync(source, "utf8").matchAll(/\/media\/[\w./-]+\.(?:mp4|webm|vtt)/g)) {
        expect(exists(path), `${path} in ${source}`).toBe(true);
      }
    }
  });

  test("_headers caches /media/ for a year, immutable", () => {
    expect(readFileSync(join(PUBLIC, "_headers"), "utf8")).toMatch(/\/media\/\*\n\s*Cache-Control: public, max-age=31536000, immutable/);
  });
});
