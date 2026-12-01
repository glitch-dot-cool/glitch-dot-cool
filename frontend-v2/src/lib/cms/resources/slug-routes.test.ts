import { describe, expect, it } from "vitest";

import { POST_TYPE } from "@/lib/postType";
import { slugify } from "@/utils/slugify";

import { getAuthorBySlug } from "./authors";
import { getPostByPathSlug, listPosts } from "./posts";
import { getTagBySlug, listTags } from "./tags";

describe("P4 fixture slug routes", () => {
  it("resolves blog post by slugified title for author path", async () => {
    const post = await getPostByPathSlug("noise-floor-notes", {});
    expect(post?.type).toBe(POST_TYPE.blog);
    expect(post?.authors[0]?.author_name).toBe("zorg");
  });

  it("resolves project / release / community by path slug", async () => {
    expect((await getPostByPathSlug("signal-garden", {}))?.type).toBe(
      POST_TYPE.project,
    );
    expect((await getPostByPathSlug("broken-clock-ep", {}))?.type).toBe(
      POST_TYPE.release,
    );
    expect((await getPostByPathSlug("open-call-patch-notes", {}))?.type).toBe(
      POST_TYPE.community,
    );
  });

  it("resolves authors used by profile routes", async () => {
    const zorg = await getAuthorBySlug("zorg", {});
    const borg = await getAuthorBySlug("borg", {});
    expect(zorg?.author_name).toBe("zorg");
    expect(borg?.gallery.map((g) => slugify(g.title))).toEqual([
      "neon-debris",
      "borg-signal",
    ]);
    expect(zorg?.gallery).toHaveLength(2);
  });

  it("resolves tags by slug for /tags/[tag]", async () => {
    const tags = await listTags({});
    expect(tags.length).toBeGreaterThan(0);
    const first = tags[0]!;
    const detail = await getTagBySlug(slugify(first.tag), {});
    expect(detail?.tag).toBe(first.tag);
    expect(detail?.posts.length).toBeGreaterThan(0);
  });

  it("lists enough posts to cover collection pages", async () => {
    const all = await listPosts({ env: {} });
    expect(all.some((p) => p.type === POST_TYPE.blog)).toBe(true);
    expect(all.some((p) => p.type === POST_TYPE.project)).toBe(true);
    expect(all.some((p) => p.type === POST_TYPE.release)).toBe(true);
    expect(all.some((p) => p.type === POST_TYPE.community)).toBe(true);
  });
});
