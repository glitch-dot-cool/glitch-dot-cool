import type { Metadata } from "next";

import { ProjectsIndex } from "@/components/Projects/ProjectsIndex";
import { listPosts } from "@/lib/cms";
import { POST_TYPE } from "@/lib/postType";

export const metadata: Metadata = {
  title: "projects",
};

export default async function ProjectsPage() {
  const posts = await listPosts({ type: POST_TYPE.project });
  return <ProjectsIndex posts={posts} />;
}
