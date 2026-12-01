import * as v from "valibot";

import { getStrapiBaseUrl, type CmsEnv } from "./config";
import { parseCms } from "./parse";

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
