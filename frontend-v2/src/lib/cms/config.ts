export type CmsMode = "fixtures" | "live";

export type CmsEnv = Record<string, string | undefined>;

const DEFAULT_STRAPI_PORT = "1337";

export function getStrapiBaseUrl(env: CmsEnv = process.env): string {
  const raw =
    env.STRAPI_URL?.trim() || env.NEXT_PUBLIC_STRAPI_URL?.trim() || "";

  if (!raw) {
    return "";
  }

  return raw.replace(/\/+$/, "");
}

export function getCmsMode(env: CmsEnv = process.env): CmsMode {
  const explicit = env.CMS_MODE?.trim().toLowerCase();
  if (explicit === "live") {
    return getStrapiBaseUrl(env) ? "live" : "fixtures";
  }
  if (explicit === "fixtures") {
    return "fixtures";
  }

  return "fixtures";
}

export function shouldUseFixtures(env: CmsEnv = process.env): boolean {
  return getCmsMode(env) === "fixtures";
}

export function resolveMediaUrl(
  pathOrUrl: string | null | undefined,
  env: CmsEnv = process.env,
): string {
  if (!pathOrUrl) {
    return "";
  }

  if (/^https?:\/\//i.test(pathOrUrl) || pathOrUrl.startsWith("data:")) {
    return pathOrUrl;
  }

  const base = getStrapiBaseUrl(env);
  if (!base) {
    // Relative upload path without a configured host — keep as-is for fixtures.
    return pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  }

  const path = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return `${base}${path}`;
}

export function defaultLocalStrapiUrl(): string {
  return `http://127.0.0.1:${DEFAULT_STRAPI_PORT}`;
}
