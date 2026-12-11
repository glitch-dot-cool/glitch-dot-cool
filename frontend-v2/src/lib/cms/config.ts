export type CmsMode = "fixtures" | "live";

export type CmsEnv = Record<string, string | undefined>;

const DEFAULT_STRAPI_PORT = "1337";
const PRODUCTION_STRAPI_URL = "https://api.glitch.cool";

/** Paths served from the Next `public/` tree (not Strapi). */
const SITE_LOCAL_MEDIA_PREFIXES = [
  "/fixtures/",
  "/about/",
  "/logomark",
  "/og-image",
  "/favicon",
  "/apple-touch",
  "/safari-pinned-tab",
  "/site.webmanifest",
] as const;

export function getStrapiBaseUrl(env: CmsEnv = process.env): string {
  const raw =
    env.STRAPI_URL?.trim() || env.NEXT_PUBLIC_STRAPI_URL?.trim() || "";

  if (!raw) {
    return "";
  }

  return raw.replace(/\/+$/, "");
}

/**
 * Server-only Strapi Content API token (`Authorization: Bearer …`).
 * Never expose via `NEXT_PUBLIC_*` — Public role has no content finds.
 */
export function getStrapiApiToken(env: CmsEnv = process.env): string {
  return env.STRAPI_API_TOKEN?.trim() || "";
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

export function defaultLocalStrapiUrl(): string {
  return `http://127.0.0.1:${DEFAULT_STRAPI_PORT}`;
}

export function isSiteLocalMediaPath(path: string): boolean {
  return SITE_LOCAL_MEDIA_PREFIXES.some(
    (prefix) => path === prefix || path.startsWith(prefix),
  );
}

/**
 * Base URL for CMS-hosted media (`/uploads/...`).
 * Prefer the public media origin so SSR and hydration resolve the same host.
 * `STRAPI_URL` is server-only, so Client Components cannot read it in the browser.
 * Otherwise match legacy markdown host selection.
 */
export function getStrapiMediaBaseUrl(env: CmsEnv = process.env): string {
  const publicMediaUrl = (
    env.NEXT_PUBLIC_STRAPI_MEDIA_URL?.trim() ||
    (env === process.env
      ? process.env.NEXT_PUBLIC_STRAPI_MEDIA_URL?.trim() || ""
      : "")
  ).replace(/\/+$/, "");
  if (publicMediaUrl) {
    return publicMediaUrl;
  }

  const configured = getStrapiBaseUrl(env);
  if (configured) {
    return configured;
  }

  const nodeEnv = env.NODE_ENV ?? process.env.NODE_ENV;
  if (nodeEnv === "production") {
    return PRODUCTION_STRAPI_URL;
  }

  return defaultLocalStrapiUrl();
}

/**
 * Resolve a media reference to a browser-loadable URL.
 * - Absolute / data URLs pass through
 * - Next `public/` paths (`/fixtures/...`, `/about/...`) stay site-relative
 * - Strapi-relative paths (`/uploads/...`) get the CMS host prefix
 */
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

  const path = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;

  if (isSiteLocalMediaPath(path)) {
    return path;
  }

  return `${getStrapiMediaBaseUrl(env)}${path}`;
}
