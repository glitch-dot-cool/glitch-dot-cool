/**
 * Keep in sync with frontend's `slugify` helper and App Router paths.
 * Preview opens these paths through Next draft mode.
 */

const DIACRITICS = "àáäâãåăæçèéëêǵḧìíïîḿńǹñòóöôœøṕŕßśșțùúüûǘẃẍÿź·/_,:;";
const REPLACEMENTS = "aaaaaaaaceeeeghiiiimnnnooooooprssstuuuuuwxyz------";
const DIACRITIC_RE = new RegExp(DIACRITICS.split("").join("|"), "g");

export const CONTENT_UID = {
  post: "api::post.post",
  author: "api::author.author",
  tag: "api::tag.tag",
} as const;

export const POST_TYPE = {
  blog: "blog",
  project: "project",
  release: "release",
  community: "community",
} as const;

export const PREVIEW_ROUTE = {
  tags: "/tags",
  project: "/projects",
  release: "/releases",
  community: "/community",
} as const;

type PreviewAuthor = { author_name?: string | null };

type PreviewDocument = {
  title?: string | null;
  type?: string | null;
  author_name?: string | null;
  tag?: string | null;
  authors?: PreviewAuthor[] | null;
};

type PreviewPathBuilder = (document: PreviewDocument) => string | null;

function postPath(document: PreviewDocument): string | null {
  const title = document.title?.trim();
  if (!title) {
    return null;
  }

  const slug = slugify(title);
  switch (document.type) {
    case POST_TYPE.project:
      return `${PREVIEW_ROUTE.project}/${slug}`;
    case POST_TYPE.release:
      return `${PREVIEW_ROUTE.release}/${slug}`;
    case POST_TYPE.community:
      return `${PREVIEW_ROUTE.community}/${slug}`;
    case POST_TYPE.blog:
    default: {
      const author = document.authors?.find((item) => item.author_name?.trim());
      if (!author?.author_name) {
        return null;
      }
      return `/${slugify(author.author_name)}/${slug}`;
    }
  }
}

const PREVIEW_PATH: Record<string, PreviewPathBuilder> = {
  [CONTENT_UID.author]: (document) => {
    const name = document.author_name?.trim();
    return name ? `/${slugify(name)}` : null;
  },
  [CONTENT_UID.tag]: (document) => {
    const tag = document.tag?.trim();
    return tag ? `${PREVIEW_ROUTE.tags}/${slugify(tag)}` : null;
  },
  [CONTENT_UID.post]: postPath,
};

export function slugify(value: string): string {
  return value
    .toString()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(DIACRITIC_RE, (char) =>
      REPLACEMENTS.charAt(DIACRITICS.indexOf(char)),
    )
    .replace(/&/g, "-and-")
    .replace(/[^\w-]+/g, "")
    .replace(/--+/g, "-")
    .replace(/^-+/, "")
    .replace(/-+$/, "");
}

export function getPreviewPathname(
  uid: string,
  document: PreviewDocument | null | undefined,
): string | null {
  if (!document) {
    return null;
  }

  return PREVIEW_PATH[uid]?.(document) ?? null;
}

export function previewNeedsAuthors(uid: string): boolean {
  return uid === CONTENT_UID.post;
}
