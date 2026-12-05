import * as v from "valibot";

import { POST_TYPE_VALUES, type PostType } from "@/lib/postType";

export type { PostType };

export const ImageAssetSchema = v.object({
  src: v.string(),
  alt: v.string(),
  width: v.optional(v.number()),
  height: v.optional(v.number()),
});
export type ImageAsset = v.InferOutput<typeof ImageAssetSchema>;

export const PostTypeSchema = v.picklist(POST_TYPE_VALUES);

export const CmsLinkSchema = v.object({
  id: v.string(),
  title: v.string(),
  url: v.string(),
});
export type CmsLink = v.InferOutput<typeof CmsLinkSchema>;

export const CmsTagSchema = v.object({
  id: v.string(),
  tag: v.string(),
});
export type CmsTag = v.InferOutput<typeof CmsTagSchema>;

export const AuthorSummarySchema = v.object({
  id: v.string(),
  author_name: v.string(),
  avatar: v.optional(v.nullable(ImageAssetSchema)),
});
export type AuthorSummary = v.InferOutput<typeof AuthorSummarySchema>;

export const PostSummarySchema = v.object({
  id: v.string(),
  title: v.string(),
  slug: v.string(),
  type: PostTypeSchema,
  published_date: v.string(),
  skip_frontpage: v.optional(v.boolean()),
  authors: v.array(AuthorSummarySchema),
  thumbnail: v.optional(v.nullable(ImageAssetSchema)),
  tags: v.optional(v.array(CmsTagSchema)),
});
export type PostSummary = v.InferOutput<typeof PostSummarySchema>;

export const PostDetailSchema = v.object({
  id: v.string(),
  title: v.string(),
  slug: v.string(),
  type: PostTypeSchema,
  published_date: v.string(),
  skip_frontpage: v.optional(v.boolean()),
  authors: v.array(AuthorSummarySchema),
  thumbnail: v.optional(v.nullable(ImageAssetSchema)),
  body: v.optional(v.nullable(v.string())),
  links: v.array(CmsLinkSchema),
  tags: v.array(CmsTagSchema),
  SEO: v.optional(
    v.nullable(
      v.object({
        description: v.optional(v.nullable(v.string())),
      }),
    ),
  ),
});
export type PostDetail = v.InferOutput<typeof PostDetailSchema>;

export const GalleryItemSchema = v.object({
  id: v.string(),
  title: v.string(),
  description: v.optional(v.nullable(v.string())),
  link: v.optional(v.nullable(v.string())),
  image: v.optional(v.nullable(ImageAssetSchema)),
});
export type GalleryItem = v.InferOutput<typeof GalleryItemSchema>;

export const AuthorDetailSchema = v.object({
  id: v.string(),
  author_name: v.string(),
  avatar: v.optional(v.nullable(ImageAssetSchema)),
  email: v.optional(v.nullable(v.string())),
  location: v.optional(v.nullable(v.string())),
  link: v.array(CmsLinkSchema),
  posts: v.array(PostSummarySchema),
  gallery: v.array(GalleryItemSchema),
});
export type AuthorDetail = v.InferOutput<typeof AuthorDetailSchema>;

export const TagDetailSchema = v.object({
  id: v.string(),
  tag: v.string(),
  posts: v.array(PostSummarySchema),
});
export type TagDetail = v.InferOutput<typeof TagDetailSchema>;

export const PostSummaryListSchema = v.array(PostSummarySchema);
export const AuthorSummaryListSchema = v.array(AuthorSummarySchema);
export const CmsTagListSchema = v.array(CmsTagSchema);

// strapi 5 wire shapes

const StrapiIdSchema = v.union([v.string(), v.number()]);

export const StrapiMediaObjectSchema = v.looseObject({
  url: v.nullish(v.string()),
  alternativeText: v.nullish(v.string()),
  name: v.nullish(v.string()),
  width: v.nullish(v.number()),
  height: v.nullish(v.number()),
});

// Array MUST come first: arrays are objects, so looseObject would otherwise
// "win" the union and turn `[{ url }]` into `{ "0": { url } }` (no top-level url).
export const StrapiMediaSchema = v.nullish(
  v.union([v.array(StrapiMediaObjectSchema), StrapiMediaObjectSchema]),
);
export type StrapiMedia = v.InferOutput<typeof StrapiMediaSchema>;

export const StrapiAuthorRefSchema = v.looseObject({
  id: v.optional(StrapiIdSchema),
  documentId: v.optional(v.string()),
  author_name: v.optional(v.string()),
  avatar: v.optional(StrapiMediaSchema),
});

export const StrapiTagRefSchema = v.looseObject({
  id: v.optional(StrapiIdSchema),
  documentId: v.optional(v.string()),
  tag: v.optional(v.string()),
});

export const StrapiLinkRefSchema = v.looseObject({
  id: v.optional(StrapiIdSchema),
  title: v.optional(v.string()),
  url: v.optional(v.string()),
});

export const StrapiPostRefSchema = v.looseObject({
  id: v.optional(StrapiIdSchema),
  documentId: v.optional(v.string()),
  title: v.optional(v.string()),
  slug: v.optional(v.string()),
  type: v.optional(PostTypeSchema),
  published_date: v.optional(v.string()),
  // Present when tags/authors populate nested post relations.
  authors: v.optional(v.array(StrapiAuthorRefSchema)),
  thumbnail: v.optional(StrapiMediaSchema),
});

export const StrapiPostDocSchema = v.looseObject({
  id: v.optional(StrapiIdSchema),
  documentId: v.optional(v.string()),
  title: v.optional(v.string()),
  slug: v.optional(v.string()),
  type: v.optional(PostTypeSchema),
  published_date: v.optional(v.string()),
  skip_frontpage: v.optional(v.boolean()),
  body: v.nullish(v.string()),
  thumbnail: v.optional(StrapiMediaSchema),
  authors: v.optional(v.array(StrapiAuthorRefSchema)),
  tags: v.optional(v.array(StrapiTagRefSchema)),
  links: v.optional(v.array(StrapiLinkRefSchema)),
  SEO: v.nullish(
    v.looseObject({
      description: v.nullish(v.string()),
    }),
  ),
});
export type StrapiPostDoc = v.InferOutput<typeof StrapiPostDocSchema>;

export const StrapiGalleryItemSchema = v.looseObject({
  id: v.optional(StrapiIdSchema),
  title: v.optional(v.string()),
  description: v.nullish(v.string()),
  link: v.nullish(v.string()),
  item: v.optional(StrapiMediaSchema),
});

export const StrapiAuthorDocSchema = v.looseObject({
  id: v.optional(StrapiIdSchema),
  documentId: v.optional(v.string()),
  author_name: v.optional(v.string()),
  email: v.nullish(v.string()),
  location: v.nullish(v.string()),
  avatar: v.optional(StrapiMediaSchema),
  link: v.optional(v.array(StrapiLinkRefSchema)),
  posts: v.optional(v.array(StrapiPostRefSchema)),
  gallery: v.optional(v.array(StrapiGalleryItemSchema)),
});
export type StrapiAuthorDoc = v.InferOutput<typeof StrapiAuthorDocSchema>;

export const StrapiTagDocSchema = v.looseObject({
  id: v.optional(StrapiIdSchema),
  documentId: v.optional(v.string()),
  tag: v.optional(v.string()),
  posts: v.optional(v.array(StrapiPostRefSchema)),
});
export type StrapiTagDoc = v.InferOutput<typeof StrapiTagDocSchema>;

const StrapiPaginationSchema = v.object({
  page: v.number(),
  pageSize: v.number(),
  pageCount: v.number(),
  total: v.number(),
});

export function strapiListResponseSchema<T extends v.GenericSchema>(item: T) {
  return v.object({
    data: v.array(item),
    meta: v.optional(
      v.object({
        pagination: v.optional(StrapiPaginationSchema),
      }),
    ),
  });
}

export function strapiSingleResponseSchema<T extends v.GenericSchema>(item: T) {
  return v.object({
    data: v.nullable(item),
  });
}

export type StrapiListResponse<T> = {
  data: T[];
  meta?: {
    pagination?: v.InferOutput<typeof StrapiPaginationSchema>;
  };
};

export type StrapiSingleResponse<T> = {
  data: T | null;
};

export const StrapiPostListResponseSchema =
  strapiListResponseSchema(StrapiPostDocSchema);
export const StrapiPostSingleResponseSchema =
  strapiSingleResponseSchema(StrapiPostDocSchema);
export const StrapiAuthorListResponseSchema = strapiListResponseSchema(
  StrapiAuthorDocSchema,
);
export const StrapiAuthorSingleResponseSchema = strapiSingleResponseSchema(
  StrapiAuthorDocSchema,
);
export const StrapiTagListResponseSchema =
  strapiListResponseSchema(StrapiTagDocSchema);
export const StrapiTagSingleResponseSchema =
  strapiSingleResponseSchema(StrapiTagDocSchema);
