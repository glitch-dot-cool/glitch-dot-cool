import { describe, expect, it } from "vitest";

import { mapStrapiMedia } from "./media";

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
});
