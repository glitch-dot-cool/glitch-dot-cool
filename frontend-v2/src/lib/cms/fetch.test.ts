import * as v from "valibot";
import { describe, expect, it, vi } from "vitest";

import { CmsFetchError, cmsFetch } from "./fetch";
import { CmsValidationError } from "./parse";

const EmptyDataSchema = v.object({
  data: v.array(v.unknown()),
});

describe("cmsFetch", () => {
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
