import * as v from "valibot";

import { getStrapiBaseUrl, type CmsEnv } from "./config";
import { parseCms } from "./parse";

export const CMS_PAGE_SIZE = 100;

export type CmsFetchOptions<TSchema extends v.GenericSchema = v.GenericSchema> =
  {
    path: string;
    schema: TSchema;
    query?: Record<string, string | number | boolean | undefined | null>;
    init?: RequestInit;
    /** Override env for tests. */
    env?: CmsEnv;
    /** Inject fetch for tests. */
    fetchImpl?: typeof fetch;
  };

export type CmsFetchAllPagesOptions<
  TSchema extends v.GenericSchema = v.GenericSchema,
> = CmsFetchOptions<TSchema> & {
  pageSize?: number;
  limit?: number;
};

export class CmsFetchError extends Error {
  readonly status: number;
  readonly path: string;

  constructor(message: string, status: number, path: string) {
    super(message);
    this.name = "CmsFetchError";
    this.status = status;
    this.path = path;
  }
}

function buildUrl(
  path: string,
  query: CmsFetchOptions["query"],
  env: CmsEnv,
): string {
  const base = getStrapiBaseUrl(env);
  if (!base) {
    throw new CmsFetchError(
      "STRAPI_URL / NEXT_PUBLIC_STRAPI_URL is not set",
      0,
      path,
    );
  }

  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = new URL(`${base}${normalizedPath}`);

  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value === undefined || value === null) continue;
      url.searchParams.set(key, String(value));
    }
  }

  return url.toString();
}

export async function cmsFetch<const TSchema extends v.GenericSchema>({
  path,
  schema,
  query,
  init,
  env = process.env,
  fetchImpl = fetch,
}: CmsFetchOptions<TSchema>): Promise<v.InferOutput<TSchema>> {
  const url = buildUrl(path, query, env);

  const response = await fetchImpl(url, {
    ...init,
    cache: init?.cache ?? "force-cache",
    headers: {
      Accept: "application/json",
      ...(init?.headers ?? {}),
    },
  });

  if (!response.ok) {
    throw new CmsFetchError(
      `CMS request failed: ${response.status} ${response.statusText}`,
      response.status,
      path,
    );
  }

  const json: unknown = await response.json();
  return parseCms(schema, json, `cmsFetch ${path}`);
}

type StrapiListLike<TItem> = {
  data: TItem[];
  meta?: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
};

/**
 * Walk Strapi list pagination until all pages (or `limit`) are collected.
 * Required for generateStaticParams and index routes against large collections.
 */
export async function cmsFetchAllPages<
  const TSchema extends v.GenericSchema<unknown, StrapiListLike<unknown>>,
>({
  path,
  schema,
  query,
  init,
  env = process.env,
  fetchImpl = fetch,
  pageSize = CMS_PAGE_SIZE,
  limit,
}: CmsFetchAllPagesOptions<TSchema>): Promise<v.InferOutput<TSchema>["data"]> {
  const items: v.InferOutput<TSchema>["data"] = [];
  let page = 1;
  let pageCount = 1;

  // Keep pageSize constant across pages. Shrinking it for a final partial page
  // changes Strapi offsets (page 2 @ size 20 ≠ page 2 @ size 100) and duplicates
  // earlier items — which surfaces as React "two children with the same key".
  while (page <= pageCount) {
    if (limit != null && items.length >= limit) {
      break;
    }

    const response = await cmsFetch({
      path,
      schema,
      init,
      env,
      fetchImpl,
      query: {
        ...query,
        "pagination[page]": page,
        "pagination[pageSize]": pageSize,
      },
    });

    items.push(...(response.data as v.InferOutput<TSchema>["data"]));
    pageCount = response.meta?.pagination?.pageCount ?? 1;
    page += 1;
  }

  return limit != null ? items.slice(0, limit) : items;
}
