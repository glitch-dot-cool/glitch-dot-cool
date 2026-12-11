import { timingSafeEqual } from "node:crypto";

/** Cache tag applied to published CMS fetches so webhooks can revalidate. */
export const CMS_CACHE_TAG = "cms";

export function secretsMatch(
  provided: string | null | undefined,
  expected: string | undefined,
): boolean {
  if (!provided || !expected) {
    return false;
  }

  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  if (a.length !== b.length) {
    return false;
  }
  return timingSafeEqual(a, b);
}

/** Relative in-app path only — blocks open redirects. */
export function safePreviewPath(url: string | null | undefined): string | null {
  if (!url) {
    return null;
  }
  if (!url.startsWith("/") || url.startsWith("//") || url.includes("\\")) {
    return null;
  }
  if (url.includes("://")) {
    return null;
  }
  return url;
}

/**
 * Draft mode is request-scoped. Outside Next (tests, scripts) this is false.
 */
export async function isCmsPreviewEnabled(): Promise<boolean> {
  try {
    const { draftMode } = await import("next/headers");
    const draft = await draftMode();
    return draft.isEnabled;
  } catch {
    return false;
  }
}
