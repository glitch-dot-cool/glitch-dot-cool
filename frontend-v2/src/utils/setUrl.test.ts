import { describe, expect, it } from "vitest";

import { POST_TYPE } from "@/lib/postType";

import { setUrl } from "./setUrl";

describe("setUrl", () => {
  it("builds project, blog, release, and community paths", () => {
    expect(setUrl({ title: "Neon Grid", type: POST_TYPE.project })).toBe(
      "/projects/neon-grid",
    );
    expect(
      setUrl({ title: "Static Bloom", type: POST_TYPE.blog }, "zorg"),
    ).toBe("/zorg/static-bloom");
    expect(setUrl({ title: "Borg Signal", type: POST_TYPE.release })).toBe(
      "/releases/borg-signal",
    );
    expect(setUrl({ title: "Noise Floor", type: POST_TYPE.community })).toBe(
      "/community/noise-floor",
    );
  });

  it("prefers an explicit author name for blog paths", () => {
    expect(
      setUrl(
        {
          title: "Patch Notes",
          type: POST_TYPE.blog,
          authors: [{ author_name: "borg" }],
        },
        "zorg",
      ),
    ).toBe("/zorg/patch-notes");
  });
});
