import { describe, expect, it } from "vitest";

import { darkTheme, lightTheme } from "./theme";

describe("theme", () => {
  it("exports light and dark themes with shared measurements", () => {
    expect(lightTheme.measurements.breakpointMobileNav).toBe(767);
    expect(darkTheme.measurements).toEqual(lightTheme.measurements);
  });

  it("inverts the grayscale scale in darkTheme", () => {
    expect(lightTheme.colors.scale_0).toBe("#000");
    expect(darkTheme.colors.scale_0).toBe("#fff");
    expect(lightTheme.colors.scale_6).toBe("#fff");
    expect(darkTheme.colors.scale_6).toBe("#000");
  });

  it("flags isDark for light vs dark themes", () => {
    expect(lightTheme.isDark).toBe(false);
    expect(darkTheme.isDark).toBe(true);
  });

  it("resolves baseMonoMixin color from the active theme", () => {
    const lightCss = lightTheme.text.baseMonoMixin({ theme: lightTheme });
    const darkCss = darkTheme.text.baseMonoMixin({ theme: darkTheme });

    expect(lightCss).toContain(lightTheme.colors.scale_2);
    expect(darkCss).toContain(darkTheme.colors.scale_2);
  });
});
