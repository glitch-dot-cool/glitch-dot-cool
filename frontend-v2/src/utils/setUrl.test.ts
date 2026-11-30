import { describe, expect, it } from "vitest";

import { setUrl } from "./setUrl";

describe("setUrl", () => {
  it("builds project, blog, release, and community paths", () => {
    expect(setUrl({ title: "Neon Grid", type: "project" })).toBe(
      "/projects/neon-grid",
    );
    expect(setUrl({ title: "Static Bloom", type: "blog" }, "zorg")).toBe(
      "/zorg/static-bloom",
    );
    expect(setUrl({ title: "Borg Signal", type: "release" })).toBe(
      "/releases/borg-signal",
    );
    expect(setUrl({ title: "Noise Floor", type: "community" })).toBe(
      "/community/noise-floor",
    );
  });

  it("falls back to post.authors[0].author_name for blog", () => {
    expect(
      setUrl({
        title: "Static Bloom",
        type: "blog",
        authors: [{ author_name: "borg" }],
      }),
    ).toBe("/borg/static-bloom");
  });
});
