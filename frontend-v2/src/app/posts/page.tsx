import type { Metadata } from "next";

import { PostsIndex } from "@/components/Posts/PostsIndex";
import { listPosts } from "@/lib/cms";

export const metadata: Metadata = {
  title: "posts",
};

export default async function PostsPage() {
  const posts = await listPosts();
  return <PostsIndex posts={posts} />;
}
