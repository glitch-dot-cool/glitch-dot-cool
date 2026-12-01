import type { Metadata } from "next";

import { ReleasesIndex } from "@/components/Releases/ReleasesIndex";
import { listPosts } from "@/lib/cms";
import { POST_TYPE } from "@/lib/postType";

export const metadata: Metadata = {
  title: "releases",
};

export default async function ReleasesPage() {
  const posts = await listPosts({ type: POST_TYPE.release });
  return <ReleasesIndex posts={posts} />;
}
