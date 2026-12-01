import { POST_TYPE, type PostType } from "@/lib/postType";
import { slugify } from "@/utils/slugify";

export type SetUrlPost = {
  title: string;
  type: PostType;
  authors?: Array<{ author_name?: string }> | null;
};

export function setUrl(post: SetUrlPost, name?: string): string {
  const author = name || post.authors?.[0]?.author_name;
  switch (post.type) {
    case POST_TYPE.project:
      return `/projects/${slugify(post.title)}`;
    case POST_TYPE.blog:
      return `/${slugify(author ?? "")}/${slugify(post.title)}`;
    case POST_TYPE.release:
      return `/releases/${slugify(post.title)}`;
    case POST_TYPE.community:
      return `/community/${slugify(post.title)}`;
    default: {
      const _exhaustive: never = post.type;
      throw new Error(
        `Invalid post type, must be one of: ${Object.values(POST_TYPE).join(", ")} (got ${_exhaustive})`,
      );
    }
  }
}
