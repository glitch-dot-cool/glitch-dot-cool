export const POST_TYPE = {
  blog: "blog",
  project: "project",
  release: "release",
  community: "community",
} as const;

export type PostType = (typeof POST_TYPE)[keyof typeof POST_TYPE];

export const POST_TYPE_VALUES = [
  POST_TYPE.blog,
  POST_TYPE.project,
  POST_TYPE.release,
  POST_TYPE.community,
] as const satisfies readonly PostType[];
