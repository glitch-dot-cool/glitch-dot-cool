import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import {
  PostArticle,
  PostArticleFallback,
} from "@/components/Posts/PostArticle";
import { getAuthorBySlug, getPostByPathSlug, listPosts } from "@/lib/cms";
import { POST_TYPE } from "@/lib/postType";
import { deriveDescriptionFromMarkdown } from "@/utils/deriveDescriptionFromMarkdown";
import { slugify } from "@/utils/slugify";

type PageProps = {
  params: Promise<{ author: string; slug: string }>;
};

const RESERVED_AUTHOR_SEGMENTS = new Set([
  "posts",
  "releases",
  "gallery",
  "about",
  "contact",
  "projects",
  "members",
  "tags",
  "community",
]);

export async function generateStaticParams() {
  const posts = await listPosts({ type: POST_TYPE.blog });
  const params: Array<{ author: string; slug: string }> = [];

  for (const post of posts) {
    for (const author of post.authors) {
      params.push({
        author: slugify(author.author_name),
        slug: slugify(post.title),
      });
    }
  }

  return params;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { author: authorSlug, slug } = await params;
  const post = await getPostByPathSlug(slug);
  if (!post || post.type !== POST_TYPE.blog) {
    return { title: "post" };
  }
  const authorOk = post.authors.some(
    (a) => slugify(a.author_name) === authorSlug,
  );
  if (!authorOk) {
    return { title: "post" };
  }
  return {
    title: post.title,
    description:
      post.SEO?.description ||
      deriveDescriptionFromMarkdown(post.body ?? ""),
  };
}

export default function BlogPostPage({ params }: PageProps) {
  return (
    <Suspense fallback={<PostArticleFallback />}>
      <BlogPost params={params} />
    </Suspense>
  );
}

async function BlogPost({ params }: PageProps) {
  const { author: authorSlug, slug } = await params;

  if (RESERVED_AUTHOR_SEGMENTS.has(slug)) {
    notFound();
  }

  const author = await getAuthorBySlug(authorSlug);
  if (!author) {
    notFound();
  }

  const post = await getPostByPathSlug(slug);
  if (
    !post ||
    post.type !== POST_TYPE.blog ||
    !post.authors.some((a) => slugify(a.author_name) === authorSlug)
  ) {
    notFound();
  }

  return <PostArticle post={post} />;
}
