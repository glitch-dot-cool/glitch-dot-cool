import type { Metadata } from "next";

import { TagsIndex } from "@/components/Tags/TagsIndex";
import { listTags } from "@/lib/cms";

export const metadata: Metadata = {
  title: "tags",
};

export default async function TagsPage() {
  const tags = await listTags();
  return <TagsIndex tags={tags} />;
}
