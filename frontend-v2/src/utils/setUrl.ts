import { slugify } from "@/utils/slugify";

export type SetUrlPostType = "project" | "blog" | "release" | "community";

export type SetUrlPost = {
  title: string;
  type: SetUrlPostType;
  authors?: Array<{ author_name?: string }> | null;
};

export function setUrl(post: SetUrlPost, name?: string): string {
  const author = name || post.authors?.[0]?.author_name;
  switch (post.type) {
    case "project":
      return `/projects/${slugify(post.title)}`;
    case "blog":
      return `/${slugify(author ?? "")}/${slugify(post.title)}`;
    case "release":
      return `/releases/${slugify(post.title)}`;
    case "community":
      return `/community/${slugify(post.title)}`;
    default: {
      const _exhaustive: never = post.type;
      throw new Error(
        `Invalid post type, must be one of: project, blog, release, community (got ${_exhaustive})`,
      );
    }
  }
}
