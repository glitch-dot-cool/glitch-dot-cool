import { describe, expect, it } from "vitest";

import {
  defaultLocalStrapiUrl,
  getCmsMode,
  getStrapiApiToken,
  getStrapiBaseUrl,
  getStrapiMediaBaseUrl,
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

describe("getStrapiApiToken", () => {
  it("returns empty when unset", () => {
    expect(getStrapiApiToken({})).toBe("");
  });

  it("trims the token value", () => {
    expect(getStrapiApiToken({ STRAPI_API_TOKEN: "  secret  " })).toBe(
      "secret",
    );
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

describe("getStrapiMediaBaseUrl", () => {
  it("uses configured Strapi URL when present", () => {
    expect(
      getStrapiMediaBaseUrl({ STRAPI_URL: "https://cms.example.com/" }),
    ).toBe("https://cms.example.com");
  });

  it("prefers the public media origin shared with the browser", () => {
    expect(
      getStrapiMediaBaseUrl({
        NEXT_PUBLIC_STRAPI_MEDIA_URL: "http://localhost:1337/",
        STRAPI_URL: "http://127.0.0.1:1337",
      }),
    ).toBe("http://localhost:1337");
  });

  it("falls back to production API host in production", () => {
    expect(getStrapiMediaBaseUrl({ NODE_ENV: "production" })).toBe(
      "https://api.glitch.cool",
    );
  });

  it("falls back to local Strapi in non-production", () => {
    expect(getStrapiMediaBaseUrl({ NODE_ENV: "development" })).toBe(
      defaultLocalStrapiUrl(),
    );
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

  it("keeps Next public fixture/about paths site-relative", () => {
    expect(resolveMediaUrl("/fixtures/avatars/zorg.png", {})).toBe(
      "/fixtures/avatars/zorg.png",
    );
    expect(resolveMediaUrl("/about/aboutpage_claude.jpg", {})).toBe(
      "/about/aboutpage_claude.jpg",
    );
  });

  it("prefixes relative uploads with the Strapi base URL", () => {
    expect(
      resolveMediaUrl("/uploads/x.jpg", {
        STRAPI_URL: "https://cms.example.com",
      }),
    ).toBe("https://cms.example.com/uploads/x.jpg");
  });

  it("prefixes uploads with the local fallback when no base URL is configured", () => {
    expect(resolveMediaUrl("uploads/x.jpg", { NODE_ENV: "test" })).toBe(
      `${defaultLocalStrapiUrl()}/uploads/x.jpg`,
    );
  });

  it("returns empty string for nullish input", () => {
    expect(resolveMediaUrl(null, {})).toBe("");
  });
});
