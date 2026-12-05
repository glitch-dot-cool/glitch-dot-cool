import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProfileView } from "@/components/Profile/ProfileView";
import { getAuthorBySlug, listAuthorDetails } from "@/lib/cms";
import { slugify } from "@/utils/slugify";

type PageProps = {
  params: Promise<{ author: string }>;
};

export async function generateStaticParams() {
  const authors = await listAuthorDetails();
  return authors.map((author) => ({
    author: slugify(author.author_name),
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { author: authorSlug } = await params;
  const author = await getAuthorBySlug(authorSlug);
  return { title: author?.author_name ?? "posts" };
}

export default function AuthorPostsPage({ params }: PageProps) {
  return (
    <Suspense fallback={<ProfileFallback />}>
      <AuthorPosts params={params} />
    </Suspense>
  );
}

async function AuthorPosts({ params }: PageProps) {
  const { author: authorSlug } = await params;
  const author = await getAuthorBySlug(authorSlug);
  if (!author) {
    notFound();
  }

  return (
    <ProfileView
      author={author}
      path={`/${slugify(author.author_name)}/posts`}
    />
  );
}

function ProfileFallback() {
  return <div style={{ minHeight: "50vh" }} aria-hidden />;
}
