import * as v from "valibot";

import { parseCms } from "../parse";
import { TagDetailSchema, type TagDetail } from "../schemas";
import { fixturePosts, toSummary } from "./posts";

const tagNames = ["glitch", "code", "music", "community"] as const;

const rawFixtureTags = tagNames.map((tag) => ({
  id: `tag-${tag}`,
  tag,
  posts: fixturePosts
    .filter((p) => p.tags.some((t) => t.tag === tag))
    .map(toSummary),
}));

export const fixtureTags: TagDetail[] = parseCms(
  v.array(TagDetailSchema),
  rawFixtureTags,
  "fixtureTags",
);
