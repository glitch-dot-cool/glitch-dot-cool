import * as v from "valibot";
import { beforeEach, describe, expect, it, vi } from "vitest";

const draftState = { isEnabled: false };

vi.mock("next/headers", () => ({
  draftMode: async () => draftState,
}));

import { CmsFetchError, cmsFetch, cmsFetchAllPages } from "./fetch";
import { CmsValidationError } from "./parse";

const EmptyDataSchema = v.object({
  data: v.array(v.unknown()),
  meta: v.optional(
    v.object({
      pagination: v.optional(
        v.object({
          page: v.number(),
          pageSize: v.number(),
          pageCount: v.number(),
          total: v.number(),
        }),
      ),
    }),
  ),
});

describe("cmsFetch", () => {
  beforeEach(() => {
    draftState.isEnabled = false;
  });

  it("requests draft status and skips cache while preview is on", async () => {
    draftState.isEnabled = true;
    const fetchImpl = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ data: [] }),
    });

    await cmsFetch({
      path: "/api/posts",
      schema: EmptyDataSchema,
      env: {
        CMS_MODE: "live",
        STRAPI_URL: "https://cms.example.com",
        STRAPI_API_TOKEN: "test-token",
      },
      fetchImpl: fetchImpl as unknown as typeof fetch,
    });

    const url = String(fetchImpl.mock.calls[0]?.[0]);
    expect(url).toContain("status=draft");
    const init = fetchImpl.mock.calls[0]?.[1] as RequestInit;
    expect(init.cache).toBe("no-store");
  });

  it("builds a URL from base + path + query and validates JSON", async () => {
    const fetchImpl = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ data: [] }),
    });

    const result = await cmsFetch({
      path: "/api/tags",
      schema: EmptyDataSchema,
      query: { "pagination[pageSize]": 10 },
      env: { STRAPI_URL: "https://cms.example.com/" },
      fetchImpl: fetchImpl as unknown as typeof fetch,
    });

    expect(fetchImpl).toHaveBeenCalledOnce();
    const url = String(fetchImpl.mock.calls[0]?.[0]);
    expect(url).toBe(
      "https://cms.example.com/api/tags?pagination%5BpageSize%5D=10",
    );
    expect(result).toEqual({ data: [] });
  });

  it("sends Authorization Bearer when STRAPI_API_TOKEN is set", async () => {
    const fetchImpl = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ data: [] }),
    });

    await cmsFetch({
      path: "/api/tags",
      schema: EmptyDataSchema,
      env: {
        CMS_MODE: "live",
        STRAPI_URL: "https://cms.example.com",
        STRAPI_API_TOKEN: "test-token",
      },
      fetchImpl: fetchImpl as unknown as typeof fetch,
    });

    const init = fetchImpl.mock.calls[0]?.[1] as RequestInit;
    const headers = new Headers(init.headers);
    expect(headers.get("Authorization")).toBe("Bearer test-token");
  });

  it("requires STRAPI_API_TOKEN when CMS_MODE=live", async () => {
    await expect(
      cmsFetch({
        path: "/api/posts",
        schema: EmptyDataSchema,
        env: { CMS_MODE: "live", STRAPI_URL: "https://cms.example.com" },
        fetchImpl: vi.fn() as unknown as typeof fetch,
      }),
    ).rejects.toMatchObject({
      name: "CmsFetchError",
      message: expect.stringContaining("STRAPI_API_TOKEN"),
    });
  });

  it("throws when base URL is missing", async () => {
    await expect(
      cmsFetch({
        path: "/api/posts",
        schema: EmptyDataSchema,
        env: {},
        fetchImpl: vi.fn() as unknown as typeof fetch,
      }),
    ).rejects.toBeInstanceOf(CmsFetchError);
  });

  it("throws CmsFetchError on non-OK responses", async () => {
    const fetchImpl = vi.fn().mockResolvedValue({
      ok: false,
      status: 404,
      statusText: "Not Found",
    });

    await expect(
      cmsFetch({
        path: "/api/posts/missing",
        schema: EmptyDataSchema,
        env: { STRAPI_URL: "https://cms.example.com" },
        fetchImpl: fetchImpl as unknown as typeof fetch,
      }),
    ).rejects.toMatchObject({
      name: "CmsFetchError",
      status: 404,
      path: "/api/posts/missing",
    });
  });

  it("throws CmsValidationError when response JSON fails the schema", async () => {
    const fetchImpl = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ data: "not-an-array" }),
    });

    await expect(
      cmsFetch({
        path: "/api/tags",
        schema: EmptyDataSchema,
        env: { STRAPI_URL: "https://cms.example.com" },
        fetchImpl: fetchImpl as unknown as typeof fetch,
      }),
    ).rejects.toBeInstanceOf(CmsValidationError);
  });
});

describe("cmsFetchAllPages", () => {
  it("walks pagination until pageCount is exhausted", async () => {
    const fetchImpl = vi
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          data: [{ id: 1 }],
          meta: {
            pagination: { page: 1, pageSize: 1, pageCount: 2, total: 2 },
          },
        }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          data: [{ id: 2 }],
          meta: {
            pagination: { page: 2, pageSize: 1, pageCount: 2, total: 2 },
          },
        }),
      });

    const items = await cmsFetchAllPages({
      path: "/api/tags",
      schema: EmptyDataSchema,
      env: { STRAPI_URL: "https://cms.example.com" },
      fetchImpl: fetchImpl as unknown as typeof fetch,
      pageSize: 1,
    });

    expect(fetchImpl).toHaveBeenCalledTimes(2);
    expect(items).toEqual([{ id: 1 }, { id: 2 }]);
    expect(String(fetchImpl.mock.calls[0]?.[0])).toContain(
      "pagination%5Bpage%5D=1",
    );
    expect(String(fetchImpl.mock.calls[1]?.[0])).toContain(
      "pagination%5Bpage%5D=2",
    );
  });

  it("stops early when limit is reached", async () => {
    const fetchImpl = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        data: [{ id: 1 }, { id: 2 }],
        meta: {
          pagination: { page: 1, pageSize: 2, pageCount: 5, total: 10 },
        },
      }),
    });

    const items = await cmsFetchAllPages({
      path: "/api/posts",
      schema: EmptyDataSchema,
      env: { STRAPI_URL: "https://cms.example.com" },
      fetchImpl: fetchImpl as unknown as typeof fetch,
      pageSize: 100,
      limit: 2,
    });

    expect(fetchImpl).toHaveBeenCalledOnce();
    expect(items).toHaveLength(2);
  });

  it("keeps pageSize constant when limit spans multiple pages", async () => {
    const fetchImpl = vi
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          data: Array.from({ length: 100 }, (_, i) => ({ id: i + 1 })),
          meta: {
            pagination: { page: 1, pageSize: 100, pageCount: 2, total: 120 },
          },
        }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          data: Array.from({ length: 20 }, (_, i) => ({ id: 100 + i + 1 })),
          meta: {
            pagination: { page: 2, pageSize: 100, pageCount: 2, total: 120 },
          },
        }),
      });

    const items = await cmsFetchAllPages({
      path: "/api/posts",
      schema: EmptyDataSchema,
      env: { STRAPI_URL: "https://cms.example.com" },
      fetchImpl: fetchImpl as unknown as typeof fetch,
      pageSize: 100,
      limit: 120,
    });

    expect(fetchImpl).toHaveBeenCalledTimes(2);
    expect(String(fetchImpl.mock.calls[0]?.[0])).toContain(
      "pagination%5BpageSize%5D=100",
    );
    expect(String(fetchImpl.mock.calls[1]?.[0])).toContain(
      "pagination%5BpageSize%5D=100",
    );
    expect(items).toHaveLength(120);
    expect(new Set(items.map((item) => (item as { id: number }).id)).size).toBe(
      120,
    );
  });
});
