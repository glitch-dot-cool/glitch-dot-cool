import { describe, expect, it, vi } from "vitest";

import { POST_TYPE } from "@/lib/postType";

import { CmsValidationError } from "../parse";
import { getPostBySlug, listPosts } from "./posts";

describe("listPosts (fixtures)", () => {
  it("returns fixture posts by default (validated)", async () => {
    const posts = await listPosts({ env: {} });
    expect(posts.length).toBeGreaterThan(0);
    expect(posts.every((p) => p.id && p.slug && p.title)).toBe(true);
    expect(posts.some((p) => p.authors[0]?.author_name === "zorg")).toBe(true);
    expect(posts.some((p) => p.authors[0]?.author_name === "borg")).toBe(true);
  });

  it("filters by type", async () => {
    const projects = await listPosts({ type: POST_TYPE.project, env: {} });
    expect(projects.length).toBe(1);
    expect(projects[0]?.slug).toBe("signal-garden");
  });

  it("respects limit", async () => {
    const posts = await listPosts({ limit: 2, env: {} });
    expect(posts).toHaveLength(2);
  });
});

describe("getPostBySlug (fixtures)", () => {
  it("returns a detail post with body and links", async () => {
    const post = await getPostBySlug("broken-clock-ep", {});
    expect(post).not.toBeNull();
    expect(post?.type).toBe(POST_TYPE.release);
    expect(post?.body).toContain("Fixture");
    expect(post?.links[0]?.title).toBe("bandcamp");
    expect(post?.thumbnail?.src).toMatch(/broken-clock/);
  });

  it("returns null for unknown slug", async () => {
    expect(await getPostBySlug("missing", {})).toBeNull();
  });
});

describe("listPosts (live path)", () => {
  it("calls Strapi REST when CMS_MODE=live and validates wire + domain", async () => {
    const fetchImpl = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        data: [
          {
            documentId: "live-1",
            title: "Live Post",
            slug: "live-post",
            type: POST_TYPE.blog,
            published_date: "2025-01-01T00:00:00.000Z",
            authors: [{ documentId: "a1", author_name: "zorg", avatar: null }],
            thumbnail: {
              url: "/uploads/live.jpg",
              alternativeText: "Live Post",
            },
            tags: [],
            links: [],
          },
        ],
      }),
    });

    const env = {
      CMS_MODE: "live",
      STRAPI_URL: "https://cms.example.com",
      STRAPI_API_TOKEN: "test-token",
    };

    const originalFetch = globalThis.fetch;
    globalThis.fetch = fetchImpl as unknown as typeof fetch;

    try {
      const posts = await listPosts({ env });
      expect(fetchImpl).toHaveBeenCalled();
      const calledUrl = String(fetchImpl.mock.calls[0]?.[0]);
      expect(calledUrl).toContain("https://cms.example.com/api/posts");
      const headers = new Headers(
        (fetchImpl.mock.calls[0]?.[1] as RequestInit).headers,
      );
      expect(headers.get("Authorization")).toBe("Bearer test-token");
      expect(posts).toHaveLength(1);
      expect(posts[0]).toMatchObject({
        id: "live-1",
        slug: "live-post",
        thumbnail: {
          src: "https://cms.example.com/uploads/live.jpg",
          alt: "Live Post",
        },
      });
    } finally {
      globalThis.fetch = originalFetch;
    }
  });

  it("fails clearly when live wire JSON is invalid", async () => {
    const fetchImpl = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ data: null }),
    });

    const env = {
      CMS_MODE: "live",
      STRAPI_URL: "https://cms.example.com",
      STRAPI_API_TOKEN: "test-token",
    };

    const originalFetch = globalThis.fetch;
    globalThis.fetch = fetchImpl as unknown as typeof fetch;

    try {
      await expect(listPosts({ env })).rejects.toBeInstanceOf(
        CmsValidationError,
      );
    } finally {
      globalThis.fetch = originalFetch;
    }
  });
});
