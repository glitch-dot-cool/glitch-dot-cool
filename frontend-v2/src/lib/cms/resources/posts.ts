import { POST_TYPE } from "@/lib/postType";
import { slugify } from "@/utils/slugify";

import { shouldUseFixtures, type CmsEnv } from "../config";
import { cmsFetch } from "../fetch";
import { fixturePosts, toSummary } from "../fixtures";
import { mapStrapiMedia } from "../media";
import { parseCms } from "../parse";
import {
  PostDetailSchema,
  PostSummaryListSchema,
  StrapiPostListResponseSchema,
  StrapiPostSingleResponseSchema,
  type PostDetail,
  type PostSummary,
  type PostType,
  type StrapiPostDoc,
} from "../schemas";

export type ListPostsOptions = {
  type?: PostType;
  skipFrontpage?: boolean;
  limit?: number;
  env?: CmsEnv;
};

function mapAuthorRef(
  author: NonNullable<StrapiPostDoc["authors"]>[number],
  env?: CmsEnv,
) {
  const id = String(author.documentId ?? author.id ?? "");
  return {
    id,
    author_name: author.author_name ?? "",
    avatar: mapStrapiMedia(author.avatar, {
      alt: author.author_name,
      env,
    }),
  };
}

function mapPostDoc(doc: StrapiPostDoc, env?: CmsEnv): PostDetail {
  const id = String(doc.documentId ?? doc.id ?? "");
  const title = doc.title ?? "";

  return parseCms(
    PostDetailSchema,
    {
      id,
      title,
      slug: doc.slug ?? "",
      type: doc.type ?? POST_TYPE.blog,
      published_date: doc.published_date ?? "",
      skip_frontpage: doc.skip_frontpage,
      authors: (doc.authors ?? []).map((a) => mapAuthorRef(a, env)),
      thumbnail: mapStrapiMedia(doc.thumbnail, { alt: title, env }),
      body: doc.body ?? null,
      links: (doc.links ?? []).map((link) => ({
        id: String(link.id ?? ""),
        title: link.title ?? "",
        url: link.url ?? "",
      })),
      tags: (doc.tags ?? []).map((tag) => ({
        id: String(tag.documentId ?? tag.id ?? ""),
        tag: tag.tag ?? "",
      })),
      SEO: doc.SEO ?? null,
    },
    "mapPostDoc",
  );
}

const POST_POPULATE =
  "populate[authors][populate]=avatar&populate[tags]=true&populate[links]=true&populate[thumbnail]=true&populate[SEO]=true";

export async function listPosts(
  options: ListPostsOptions = {},
): Promise<PostSummary[]> {
  const env = options.env ?? process.env;

  if (shouldUseFixtures(env)) {
    let posts = fixturePosts.map(toSummary);
    if (options.type) {
      posts = posts.filter((p) => p.type === options.type);
    }
    if (options.skipFrontpage === false) {
      posts = posts.filter((p) => !p.skip_frontpage);
    }
    if (options.limit != null) {
      posts = posts.slice(0, options.limit);
    }
    return parseCms(PostSummaryListSchema, posts, "listPosts fixtures");
  }

  const query: Record<string, string | number | boolean> = {
    "sort[0]": "published_date:desc",
  };
  if (options.type) {
    query["filters[type][$eq]"] = options.type;
  }
  if (options.skipFrontpage === false) {
    query["filters[skip_frontpage][$eq]"] = false;
  }
  if (options.limit != null) {
    query["pagination[pageSize]"] = options.limit;
  }

  const response = await cmsFetch({
    path: `/api/posts?${POST_POPULATE}`,
    schema: StrapiPostListResponseSchema,
    query,
    env,
  });

  const summaries = response.data.map((doc) => toSummary(mapPostDoc(doc, env)));
  return parseCms(PostSummaryListSchema, summaries, "listPosts live");
}

export async function getPostBySlug(
  slug: string,
  env: CmsEnv = process.env,
): Promise<PostDetail | null> {
  if (shouldUseFixtures(env)) {
    const post = fixturePosts.find((p) => p.slug === slug);
    return post
      ? parseCms(PostDetailSchema, post, `getPostBySlug fixtures:${slug}`)
      : null;
  }

  const response = await cmsFetch({
    path: `/api/posts?${POST_POPULATE}`,
    schema: StrapiPostListResponseSchema,
    query: {
      "filters[slug][$eq]": slug,
      "pagination[pageSize]": 1,
    },
    env,
  });

  const doc = response.data[0];
  return doc ? mapPostDoc(doc, env) : null;
}

export async function getPostById(
  id: string,
  env: CmsEnv = process.env,
): Promise<PostDetail | null> {
  if (shouldUseFixtures(env)) {
    const post = fixturePosts.find((p) => p.id === id);
    return post
      ? parseCms(PostDetailSchema, post, `getPostById fixtures:${id}`)
      : null;
  }

  const response = await cmsFetch({
    path: `/api/posts/${encodeURIComponent(id)}?${POST_POPULATE}`,
    schema: StrapiPostSingleResponseSchema,
    env,
  });

  return response.data ? mapPostDoc(response.data, env) : null;
}

export async function getPostByPathSlug(
  pathSlug: string,
  env: CmsEnv = process.env,
): Promise<PostDetail | null> {
  const bySlug = await getPostBySlug(pathSlug, env);
  if (bySlug) {
    return bySlug;
  }

  if (shouldUseFixtures(env)) {
    const post = fixturePosts.find((p) => slugify(p.title) === pathSlug);
    return post
      ? parseCms(
          PostDetailSchema,
          post,
          `getPostByPathSlug fixtures:${pathSlug}`,
        )
      : null;
  }

  const listed = await listPosts({ env });
  const match = listed.find(
    (p) => p.slug === pathSlug || slugify(p.title) === pathSlug,
  );
  return match ? getPostById(match.id, env) : null;
}
