import * as v from "valibot";

import { POST_TYPE } from "@/lib/postType";
import { slugify } from "@/utils/slugify";

import { shouldUseFixtures, type CmsEnv } from "../config";
import { cmsFetch, cmsFetchAllPages } from "../fetch";
import { fixtureAuthors } from "../fixtures";
import { mapStrapiMedia } from "../media";
import { parseCms } from "../parse";
import {
  AuthorDetailSchema,
  AuthorSummaryListSchema,
  GalleryItemSchema,
  PostSummarySchema,
  StrapiAuthorListResponseSchema,
  StrapiAuthorSingleResponseSchema,
  type AuthorDetail,
  type AuthorSummary,
  type GalleryItem,
  type PostSummary,
  type StrapiAuthorDoc,
} from "../schemas";

const AUTHOR_POPULATE =
  "populate[avatar]=true&populate[link]=true&populate[posts]=true&populate[gallery][populate]=item";

function mapPostRef(
  post: NonNullable<StrapiAuthorDoc["posts"]>[number],
): PostSummary {
  return parseCms(
    PostSummarySchema,
    {
      id: String(post.documentId ?? post.id ?? ""),
      title: post.title ?? "",
      slug: post.slug ?? "",
      type: post.type ?? POST_TYPE.blog,
      published_date: post.published_date ?? "",
      authors: [],
      thumbnail: null,
    },
    "mapAuthorPostRef",
  );
}

function mapGalleryItem(
  item: NonNullable<StrapiAuthorDoc["gallery"]>[number],
  env?: CmsEnv,
): GalleryItem {
  const title = item.title ?? "";
  return parseCms(
    GalleryItemSchema,
    {
      id: String(item.id ?? ""),
      title,
      description: item.description ?? null,
      link: item.link ?? null,
      image: mapStrapiMedia(item.item, { alt: title, env }),
    },
    "mapGalleryItem",
  );
}

function mapAuthorDoc(doc: StrapiAuthorDoc, env?: CmsEnv): AuthorDetail {
  const author_name = doc.author_name ?? "";
  return parseCms(
    AuthorDetailSchema,
    {
      id: String(doc.documentId ?? doc.id ?? ""),
      author_name,
      email: doc.email ?? null,
      location: doc.location ?? null,
      avatar: mapStrapiMedia(doc.avatar, { alt: author_name, env }),
      link: (doc.link ?? []).map((l) => ({
        id: String(l.id ?? ""),
        title: l.title ?? "",
        url: l.url ?? "",
      })),
      posts: (doc.posts ?? []).map(mapPostRef),
      gallery: (doc.gallery ?? []).map((g) => mapGalleryItem(g, env)),
    },
    "mapAuthorDoc",
  );
}

export async function listAuthors(
  env: CmsEnv = process.env,
): Promise<AuthorSummary[]> {
  if (shouldUseFixtures(env)) {
    const summaries = fixtureAuthors.map(({ id, author_name, avatar }) => ({
      id,
      author_name,
      avatar,
    }));
    return parseCms(
      AuthorSummaryListSchema,
      summaries,
      "listAuthors fixtures",
    );
  }

  const docs = await cmsFetchAllPages({
    path: `/api/authors?${AUTHOR_POPULATE}`,
    schema: StrapiAuthorListResponseSchema,
    env,
  });

  const summaries = docs.map((doc) => {
    const detail = mapAuthorDoc(doc, env);
    return {
      id: detail.id,
      author_name: detail.author_name,
      avatar: detail.avatar,
    };
  });
  return parseCms(AuthorSummaryListSchema, summaries, "listAuthors live");
}

export async function listAuthorDetails(
  env: CmsEnv = process.env,
): Promise<AuthorDetail[]> {
  if (shouldUseFixtures(env)) {
    return parseCms(
      v.array(AuthorDetailSchema),
      fixtureAuthors,
      "listAuthorDetails fixtures",
    );
  }

  const docs = await cmsFetchAllPages({
    path: `/api/authors?${AUTHOR_POPULATE}`,
    schema: StrapiAuthorListResponseSchema,
    env,
  });

  return docs.map((doc) => mapAuthorDoc(doc, env));
}

export async function getAuthorBySlug(
  slug: string,
  env: CmsEnv = process.env,
): Promise<AuthorDetail | null> {
  const authors = await listAuthorDetails(env);
  return authors.find((a) => slugify(a.author_name) === slug) ?? null;
}

export async function getAuthorByName(
  authorName: string,
  env: CmsEnv = process.env,
): Promise<AuthorDetail | null> {
  if (shouldUseFixtures(env)) {
    const author = fixtureAuthors.find(
      (a) => a.author_name.toLowerCase() === authorName.toLowerCase(),
    );
    return author
      ? parseCms(
          AuthorDetailSchema,
          author,
          `getAuthorByName fixtures:${authorName}`,
        )
      : null;
  }

  const response = await cmsFetch({
    path: `/api/authors?${AUTHOR_POPULATE}`,
    schema: StrapiAuthorListResponseSchema,
    query: {
      "filters[author_name][$eq]": authorName,
      "pagination[pageSize]": 1,
    },
    env,
  });

  const doc = response.data[0];
  return doc ? mapAuthorDoc(doc, env) : null;
}

export async function getAuthorById(
  id: string,
  env: CmsEnv = process.env,
): Promise<AuthorDetail | null> {
  if (shouldUseFixtures(env)) {
    const author = fixtureAuthors.find((a) => a.id === id);
    return author
      ? parseCms(AuthorDetailSchema, author, `getAuthorById fixtures:${id}`)
      : null;
  }

  const response = await cmsFetch({
    path: `/api/authors/${encodeURIComponent(id)}?${AUTHOR_POPULATE}`,
    schema: StrapiAuthorSingleResponseSchema,
    env,
  });

  return response.data ? mapAuthorDoc(response.data, env) : null;
}
