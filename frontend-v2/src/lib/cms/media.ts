import { resolveMediaUrl, type CmsEnv } from "./config";
import { parseCms } from "./parse";
import {
  ImageAssetSchema,
  type ImageAsset,
  type StrapiMedia,
} from "./schemas";

export type { StrapiMedia };

function firstMediaObject(
  media: NonNullable<StrapiMedia>,
): {
  url?: string | null;
  alternativeText?: string | null;
  name?: string | null;
  width?: number | null;
  height?: number | null;
} | null {
  if (Array.isArray(media)) {
    return media[0] ?? null;
  }

  // Defensive: older parses / odd wire shapes sometimes look like { "0": item }.
  const record = media as Record<string, unknown>;
  if (
    record &&
    typeof record === "object" &&
    record.url == null &&
    record["0"] &&
    typeof record["0"] === "object"
  ) {
    return record["0"] as {
      url?: string | null;
      alternativeText?: string | null;
      name?: string | null;
      width?: number | null;
      height?: number | null;
    };
  }

  return media;
}

export function mapStrapiMedia(
  media: StrapiMedia | undefined,
  options?: {
    alt?: string;
    env?: CmsEnv;
  },
): ImageAsset | null {
  if (media == null) {
    return null;
  }

  const item = firstMediaObject(media);
  if (!item?.url) {
    return null;
  }

  const src = resolveMediaUrl(item.url, options?.env);
  if (!src) {
    return null;
  }

  return parseCms(
    ImageAssetSchema,
    {
      src,
      alt: options?.alt ?? item.alternativeText ?? item.name ?? "",
      ...(item.width != null ? { width: item.width } : {}),
      ...(item.height != null ? { height: item.height } : {}),
    },
    "mapStrapiMedia",
  );
}
