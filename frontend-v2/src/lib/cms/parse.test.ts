import * as v from "valibot";
import { describe, expect, it } from "vitest";

import { CmsValidationError, parseCms } from "./parse";
import { ImageAssetSchema, PostDetailSchema } from "./schemas";

describe("parseCms", () => {
  it("returns parsed output for valid data", () => {
    expect(
      parseCms(
        ImageAssetSchema,
        { src: "/x.jpg", alt: "x" },
        "image",
      ),
    ).toEqual({ src: "/x.jpg", alt: "x" });
  });

  it("throws CmsValidationError with context on mismatch", () => {
    expect(() =>
      parseCms(ImageAssetSchema, { src: 1, alt: "x" }, "bad-image"),
    ).toThrow(CmsValidationError);

    try {
      parseCms(ImageAssetSchema, { alt: "missing src" }, "bad-image");
    } catch (error) {
      expect(error).toBeInstanceOf(CmsValidationError);
      expect((error as CmsValidationError).context).toBe("bad-image");
      expect((error as CmsValidationError).message).toContain("bad-image");
    }
  });

  it("rejects an incomplete post detail", () => {
    expect(() =>
      parseCms(
        PostDetailSchema,
        { id: "1", title: "Nope" },
        "incomplete-post",
      ),
    ).toThrow(CmsValidationError);
  });

  it("accepts a minimal valid post detail", () => {
    const post = parseCms(
      PostDetailSchema,
      {
        id: "1",
        title: "Ok",
        slug: "ok",
        type: "blog",
        published_date: "2024-01-01T00:00:00.000Z",
        authors: [],
        links: [],
        tags: [],
      },
      "minimal-post",
    );
    expect(post.slug).toBe("ok");
  });
});

describe("v.InferOutput alignment", () => {
  it("keeps picklist values constrained", () => {
    const schema = v.object({ type: v.picklist(["blog", "project"] as const) });
    expect(() => parseCms(schema, { type: "release" }, "type")).toThrow(
      CmsValidationError,
    );
  });
});
