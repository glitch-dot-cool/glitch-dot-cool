import { describe, expect, it } from "vitest";

import {
  getCmsMode,
  getStrapiBaseUrl,
  resolveMediaUrl,
  shouldUseFixtures,
} from "./config";

describe("getStrapiBaseUrl", () => {
  it("returns empty string when unset", () => {
    expect(getStrapiBaseUrl({})).toBe("");
  });

  it("prefers STRAPI_URL and strips trailing slashes", () => {
    expect(
      getStrapiBaseUrl({
        STRAPI_URL: "https://cms.example.com/",
        NEXT_PUBLIC_STRAPI_URL: "http://ignored",
      }),
    ).toBe("https://cms.example.com");
  });

  it("falls back to NEXT_PUBLIC_STRAPI_URL", () => {
    expect(
      getStrapiBaseUrl({ NEXT_PUBLIC_STRAPI_URL: "http://127.0.0.1:1337" }),
    ).toBe("http://127.0.0.1:1337");
  });
});

describe("getCmsMode / shouldUseFixtures", () => {
  it("defaults to fixtures", () => {
    expect(getCmsMode({})).toBe("fixtures");
    expect(shouldUseFixtures({})).toBe(true);
  });

  it("uses fixtures even when CMS_MODE=live without a base URL", () => {
    expect(getCmsMode({ CMS_MODE: "live" })).toBe("fixtures");
    expect(shouldUseFixtures({ CMS_MODE: "live" })).toBe(true);
  });

  it("uses live when CMS_MODE=live and a base URL is set", () => {
    const env = { CMS_MODE: "live", STRAPI_URL: "http://127.0.0.1:1337" };
    expect(getCmsMode(env)).toBe("live");
    expect(shouldUseFixtures(env)).toBe(false);
  });

  it("respects explicit fixtures mode", () => {
    expect(
      getCmsMode({
        CMS_MODE: "fixtures",
        STRAPI_URL: "http://127.0.0.1:1337",
      }),
    ).toBe("fixtures");
  });
});

describe("resolveMediaUrl", () => {
  it("passes through absolute and data URLs", () => {
    expect(resolveMediaUrl("https://cdn.example.com/a.jpg", {})).toBe(
      "https://cdn.example.com/a.jpg",
    );
    expect(resolveMediaUrl("data:image/png;base64,abc", {})).toBe(
      "data:image/png;base64,abc",
    );
  });

  it("prefixes relative uploads with the Strapi base URL", () => {
    expect(
      resolveMediaUrl("/uploads/x.jpg", {
        STRAPI_URL: "https://cms.example.com",
      }),
    ).toBe("https://cms.example.com/uploads/x.jpg");
  });

  it("normalizes relative paths when no base URL is configured", () => {
    expect(resolveMediaUrl("uploads/x.jpg", {})).toBe("/uploads/x.jpg");
    expect(resolveMediaUrl(null, {})).toBe("");
  });
});
