import { describe, expect, it } from "vitest";
import * as v from "valibot";

import { mapStrapiMedia } from "./media";
import { parseCms } from "./parse";
import { StrapiMediaSchema } from "./schemas";

describe("mapStrapiMedia", () => {
  it("returns null for missing media", () => {
    expect(mapStrapiMedia(null)).toBeNull();
    expect(mapStrapiMedia(undefined)).toBeNull();
    expect(mapStrapiMedia({ url: null })).toBeNull();
  });

  it("maps a single media object to ImageAsset", () => {
    expect(
      mapStrapiMedia(
        {
          url: "/uploads/thumb.jpg",
          alternativeText: "cover",
          width: 800,
          height: 450,
        },
        { env: { STRAPI_URL: "https://cms.example.com" } },
      ),
    ).toEqual({
      src: "https://cms.example.com/uploads/thumb.jpg",
      alt: "cover",
      width: 800,
      height: 450,
    });
  });

  it("uses the first item when given an array (e.g. avatar)", () => {
    expect(
      mapStrapiMedia(
        [
          { url: "https://cdn.example.com/a.png", name: "a.png" },
          { url: "https://cdn.example.com/b.png" },
        ],
        { alt: "zorg" },
      ),
    ).toEqual({
      src: "https://cdn.example.com/a.png",
      alt: "zorg",
    });
  });

  it("keeps array media as arrays through Valibot (not {0: item})", () => {
    const parsed = parseCms(
      StrapiMediaSchema,
      [{ url: "/uploads/avatar.jpg", alternativeText: "zorg", width: 64 }],
      "avatar-array",
    );

    expect(Array.isArray(parsed)).toBe(true);
    expect(
      mapStrapiMedia(parsed, {
        env: { STRAPI_URL: "http://127.0.0.1:1337" },
      }),
    ).toEqual({
      src: "http://127.0.0.1:1337/uploads/avatar.jpg",
      alt: "zorg",
      width: 64,
    });
  });

  it("still recovers from numeric-key object shapes", () => {
    expect(
      mapStrapiMedia(
        { 0: { url: "/uploads/avatar.jpg", name: "avatar.jpg" } } as never,
        { env: { STRAPI_URL: "http://127.0.0.1:1337" }, alt: "zorg" },
      ),
    ).toEqual({
      src: "http://127.0.0.1:1337/uploads/avatar.jpg",
      alt: "zorg",
    });
  });

  it("falls back to name then empty alt", () => {
    expect(mapStrapiMedia({ url: "https://x.test/y.jpg", name: "y.jpg" })).toEqual({
      src: "https://x.test/y.jpg",
      alt: "y.jpg",
    });
    expect(mapStrapiMedia({ url: "https://x.test/z.jpg" })).toEqual({
      src: "https://x.test/z.jpg",
      alt: "",
    });
  });

  it("leaves fixture public paths site-relative", () => {
    expect(
      mapStrapiMedia(
        { url: "/fixtures/avatars/zorg.png", alternativeText: "zorg" },
        { env: {} },
      ),
    ).toEqual({
      src: "/fixtures/avatars/zorg.png",
      alt: "zorg",
    });
  });
});

describe("StrapiMediaSchema union order", () => {
  it("does not collapse media arrays into loose objects", () => {
    const output = v.parse(StrapiMediaSchema, [
      { url: "/uploads/a.jpg" },
      { url: "/uploads/b.jpg" },
    ]);
    expect(Array.isArray(output)).toBe(true);
    expect(output).toHaveLength(2);
  });
});
