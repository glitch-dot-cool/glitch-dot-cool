import { resolveMediaUrl, type CmsEnv } from "./config";
import { parseCms } from "./parse";
import {
  ImageAssetSchema,
  type ImageAsset,
  type StrapiMedia,
} from "./schemas";

export type { StrapiMedia };

export function mapStrapiMedia(
  media: StrapiMedia | undefined,
  options?: {
    alt?: string;
    env?: CmsEnv;
  },
): ImageAsset | null {
  const item = Array.isArray(media) ? media[0] : media;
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
