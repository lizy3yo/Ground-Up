import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { contrast } from "./contrast";
import { drinks } from "./drinks";

describe("drink themes", () => {
  it.each(drinks)("$name: text on background reaches 4.5:1", ({ theme }) => {
    expect(contrast(theme.ink, theme.bg)).toBeGreaterThanOrEqual(4.5);
  });

  it.each(drinks)("$name: CTA label on accent reaches 4.5:1", ({ theme }) => {
    expect(contrast(theme.onPop, theme.pop)).toBeGreaterThanOrEqual(4.5);
  });

  it("has unique slugs and particles inside the hero", () => {
    expect(new Set(drinks.map((d) => d.slug)).size).toBe(drinks.length);
    for (const p of drinks.flatMap((d) => d.particles)) {
      expect(p.x).toBeGreaterThanOrEqual(0);
      expect(p.x).toBeLessThanOrEqual(100);
      expect(p.depth).toBeLessThanOrEqual(1);
    }
  });
});

describe("static neutrals in globals.css", () => {
  const css = readFileSync(new URL("../app/globals.css", import.meta.url), "utf8");
  const token = (name: string) => css.match(new RegExp(`--color-${name}:\\s*(#[0-9a-f]{6})`))![1];

  it.each([
    ["canvas-ink", "canvas"],
    ["canvas-subtle", "canvas"],
    ["night-ink", "night"],
    ["night-subtle", "night"],
  ])("%s on %s reaches 4.5:1", (fg, bg) => {
    expect(contrast(token(fg), token(bg))).toBeGreaterThanOrEqual(4.5);
  });
});
