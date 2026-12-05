import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import {
  PostArticle,
  PostArticleFallback,
} from "@/components/Posts/PostArticle";
import { getPostByPathSlug, listPosts } from "@/lib/cms";
import { POST_TYPE } from "@/lib/postType";
import { deriveDescriptionFromMarkdown } from "@/utils/deriveDescriptionFromMarkdown";
import { slugify } from "@/utils/slugify";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const posts = await listPosts({ type: POST_TYPE.project });
  return posts.map((post) => ({ slug: slugify(post.title) }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostByPathSlug(slug);
  if (!post || post.type !== POST_TYPE.project) {
    return { title: POST_TYPE.project };
  }
  return {
    title: post.title,
    description:
      post.SEO?.description ||
      deriveDescriptionFromMarkdown(post.body ?? ""),
  };
}

export default function ProjectDetailPage({ params }: PageProps) {
  return (
    <Suspense fallback={<PostArticleFallback />}>
      <ProjectDetail params={params} />
    </Suspense>
  );
}

async function ProjectDetail({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostByPathSlug(slug);
  if (!post || post.type !== POST_TYPE.project) {
    notFound();
  }
  return <PostArticle post={post} />;
}
