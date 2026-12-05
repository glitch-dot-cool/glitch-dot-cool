import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { TagDetailView } from "@/components/Tags/TagDetailView";
import { getTagBySlug, listTags } from "@/lib/cms";
import { slugify } from "@/utils/slugify";

type PageProps = {
  params: Promise<{ tag: string }>;
};

export async function generateStaticParams() {
  const tags = await listTags();
  return tags.map((t) => ({ tag: slugify(t.tag) }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { tag: tagSlug } = await params;
  const tag = await getTagBySlug(tagSlug);
  return {
    title: tag ? `tagged: ${tag.tag}` : "tag",
  };
}

export default function TagDetailPage({ params }: PageProps) {
  return (
    <Suspense fallback={<div style={{ minHeight: "50vh" }} aria-hidden />}>
      <TagDetail params={params} />
    </Suspense>
  );
}

async function TagDetail({ params }: PageProps) {
  const { tag: tagSlug } = await params;
  const tag = await getTagBySlug(tagSlug);
  if (!tag) {
    notFound();
  }

  return <TagDetailView tagLabel={tag.tag} posts={tag.posts} />;
}
