import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { GalleryDetailView } from "@/components/Gallery/GalleryDetailView";
import { getAuthorBySlug, listAuthorDetails } from "@/lib/cms";
import { slugify } from "@/utils/slugify";

type PageProps = {
  params: Promise<{ author: string; item: string }>;
};

export async function generateStaticParams() {
  const authors = await listAuthorDetails();
  const params: Array<{ author: string; item: string }> = [];

  for (const author of authors) {
    for (const galleryItem of author.gallery) {
      params.push({
        author: slugify(author.author_name),
        item: slugify(galleryItem.title),
      });
    }
  }

  return params;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { author: authorSlug, item: itemSlug } = await params;
  const author = await getAuthorBySlug(authorSlug);
  if (!author) {
    return { title: "gallery" };
  }
  const item = author.gallery.find((g) => slugify(g.title) === itemSlug);
  return {
    title: item ? `${author.author_name} - ${item.title}` : "gallery",
  };
}

export default function GalleryItemPage({ params }: PageProps) {
  return (
    <Suspense fallback={<div style={{ minHeight: "50vh" }} aria-hidden />}>
      <GalleryItem params={params} />
    </Suspense>
  );
}

async function GalleryItem({ params }: PageProps) {
  const { author: authorSlug, item: itemSlug } = await params;
  const author = await getAuthorBySlug(authorSlug);
  if (!author) {
    notFound();
  }

  const gallery = author.gallery;
  const index = gallery.findIndex((g) => slugify(g.title) === itemSlug);
  if (index < 0) {
    notFound();
  }

  const item = gallery[index]!;
  const prev = gallery[index - 1] ?? gallery[gallery.length - 1]!;
  const next = gallery[index + 1] ?? gallery[0]!;

  return (
    <GalleryDetailView
      author={author}
      item={item}
      prev={{ title: prev.title }}
      next={{ title: next.title }}
    />
  );
}
