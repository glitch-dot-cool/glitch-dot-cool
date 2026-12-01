import { describe, expect, it } from "vitest";

import { POST_TYPE, POST_TYPE_VALUES, type PostType } from "./postType";

describe("POST_TYPE", () => {
  it("exposes the four canonical values", () => {
    expect(POST_TYPE).toEqual({
      blog: "blog",
      project: "project",
      release: "release",
      community: "community",
    });
  });

  it("lists values without duplicates", () => {
    expect(POST_TYPE_VALUES).toEqual([
      POST_TYPE.blog,
      POST_TYPE.project,
      POST_TYPE.release,
      POST_TYPE.community,
    ]);
    expect(new Set(POST_TYPE_VALUES).size).toBe(POST_TYPE_VALUES.length);
  });

  it("keeps PostType assignable from const values", () => {
    const sample: PostType = POST_TYPE.blog;
    expect(POST_TYPE_VALUES.includes(sample)).toBe(true);
  });
});
