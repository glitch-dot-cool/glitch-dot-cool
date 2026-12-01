import { describe, expect, it } from "vitest";

import { ABOUT_DESCRIPTION, ABOUT_IMAGES } from "./aboutImages";

describe("ABOUT_IMAGES", () => {
  it("provides four ImageAsset entries under /about/", () => {
    expect(ABOUT_IMAGES).toHaveLength(4);
    for (const image of ABOUT_IMAGES) {
      expect(image.src).toMatch(/^\/about\//);
      expect(image.alt).toBeTruthy();
    }
  });

  it("exports the legacy about description", () => {
    expect(ABOUT_DESCRIPTION).toMatch(/glitch aesthetic/);
  });
});
