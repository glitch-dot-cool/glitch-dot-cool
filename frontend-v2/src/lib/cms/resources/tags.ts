import { POST_TYPE } from "@/lib/postType";
import { slugify } from "@/utils/slugify";

import { shouldUseFixtures, type CmsEnv } from "../config";
import { cmsFetch, cmsFetchAllPages } from "../fetch";
import { fixtureTags } from "../fixtures";
import { mapStrapiMedia } from "../media";
import { parseCms } from "../parse";
import {
  CmsTagListSchema,
  CmsTagSchema,
  PostSummarySchema,
  StrapiTagListResponseSchema,
  StrapiTagSingleResponseSchema,
  TagDetailSchema,
  type CmsTag,
  type PostSummary,
  type StrapiTagDoc,
  type TagDetail,
} from "../schemas";

const TAG_POPULATE =
  "populate[posts][populate][0]=authors&populate[posts][populate][1]=thumbnail";

function mapPostRef(
  post: NonNullable<StrapiTagDoc["posts"]>[number],
  env?: CmsEnv,
): PostSummary {
  return parseCms(
    PostSummarySchema,
    {
      id: String(post.documentId ?? post.id ?? ""),
      title: post.title ?? "",
      slug: post.slug ?? "",
      type: post.type ?? POST_TYPE.blog,
      published_date: post.published_date ?? "",
      authors: (post.authors ?? []).map((author) => ({
        id: String(author.documentId ?? author.id ?? ""),
        author_name: author.author_name ?? "",
        avatar: mapStrapiMedia(author.avatar, {
          alt: author.author_name,
          env,
        }),
      })),
      thumbnail: mapStrapiMedia(post.thumbnail, {
        alt: post.title,
        env,
      }),
    },
    "mapTagPostRef",
  );
}

function mapTagDoc(doc: StrapiTagDoc, env?: CmsEnv): TagDetail {
  return parseCms(
    TagDetailSchema,
    {
      id: String(doc.documentId ?? doc.id ?? ""),
      tag: doc.tag ?? "",
      posts: (doc.posts ?? []).map((post) => mapPostRef(post, env)),
    },
    "mapTagDoc",
  );
}

export async function listTags(env: CmsEnv = process.env): Promise<CmsTag[]> {
  if (shouldUseFixtures(env)) {
    const tags = fixtureTags.map(({ id, tag }) => ({ id, tag }));
    return parseCms(CmsTagListSchema, tags, "listTags fixtures");
  }

  const docs = await cmsFetchAllPages({
    path: "/api/tags",
    schema: StrapiTagListResponseSchema,
    env,
  });

  const tags = docs.map((doc) =>
    parseCms(
      CmsTagSchema,
      {
        id: String(doc.documentId ?? doc.id ?? ""),
        tag: doc.tag ?? "",
      },
      "listTags live item",
    ),
  );
  return parseCms(CmsTagListSchema, tags, "listTags live");
}

export async function getTagByName(
  tagName: string,
  env: CmsEnv = process.env,
): Promise<TagDetail | null> {
  if (shouldUseFixtures(env)) {
    const tag = fixtureTags.find(
      (t) => t.tag.toLowerCase() === tagName.toLowerCase(),
    );
    return tag
      ? parseCms(TagDetailSchema, tag, `getTagByName fixtures:${tagName}`)
      : null;
  }

  const response = await cmsFetch({
    path: `/api/tags?${TAG_POPULATE}`,
    schema: StrapiTagListResponseSchema,
    query: {
      "filters[tag][$eq]": tagName,
      "pagination[pageSize]": 1,
    },
    env,
  });

  const doc = response.data[0];
  return doc ? mapTagDoc(doc, env) : null;
}

export async function getTagById(
  id: string,
  env: CmsEnv = process.env,
): Promise<TagDetail | null> {
  if (shouldUseFixtures(env)) {
    const tag = fixtureTags.find((t) => t.id === id);
    return tag
      ? parseCms(TagDetailSchema, tag, `getTagById fixtures:${id}`)
      : null;
  }

  const response = await cmsFetch({
    path: `/api/tags/${encodeURIComponent(id)}?${TAG_POPULATE}`,
    schema: StrapiTagSingleResponseSchema,
    env,
  });

  return response.data ? mapTagDoc(response.data, env) : null;
}

export async function getTagBySlug(
  slug: string,
  env: CmsEnv = process.env,
): Promise<TagDetail | null> {
  if (shouldUseFixtures(env)) {
    const tag = fixtureTags.find((t) => slugify(t.tag) === slug);
    return tag
      ? parseCms(TagDetailSchema, tag, `getTagBySlug fixtures:${slug}`)
      : null;
  }

  const tags = await listTags(env);
  const match = tags.find((t) => slugify(t.tag) === slug);
  return match ? getTagById(match.id, env) : null;
}
