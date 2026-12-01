import * as v from "valibot";

import { POST_TYPE } from "@/lib/postType";

import { parseCms } from "../parse";
import {
  PostDetailSchema,
  PostSummarySchema,
  type PostDetail,
  type PostSummary,
} from "../schemas";

const zorgAvatar = {
  src: "/fixtures/avatars/zorg.png",
  alt: "zorg",
  width: 128,
  height: 128,
};

const borgAvatar = {
  src: "/fixtures/avatars/borg.png",
  alt: "borg",
  width: 128,
  height: 128,
};

const rawFixturePosts = [
  {
    id: "post-blog-1",
    title: "Noise Floor Notes",
    slug: "noise-floor-notes",
    type: POST_TYPE.blog,
    published_date: "2024-06-01T12:00:00.000Z",
    skip_frontpage: false,
    authors: [{ id: "author-zorg", author_name: "zorg", avatar: zorgAvatar }],
    thumbnail: {
      src: "/fixtures/thumbs/noise-floor.jpg",
      alt: "Noise Floor Notes",
      width: 800,
      height: 450,
    },
    body: "## Hello\n\nFixture blog body from zorg.",
    links: [],
    tags: [{ id: "tag-glitch", tag: "glitch" }],
    SEO: { description: "Notes from under the noise floor." },
  },
  {
    id: "post-project-1",
    title: "Signal Garden",
    slug: "signal-garden",
    type: POST_TYPE.project,
    published_date: "2024-05-15T12:00:00.000Z",
    skip_frontpage: false,
    authors: [{ id: "author-borg", author_name: "borg", avatar: borgAvatar }],
    thumbnail: {
      src: "/fixtures/thumbs/signal-garden.jpg",
      alt: "Signal Garden",
      width: 800,
      height: 450,
    },
    body: "A fixture project.",
    links: [
      {
        id: "link-1",
        title: "demo",
        url: "https://example.com/signal-garden",
      },
    ],
    tags: [
      { id: "tag-glitch", tag: "glitch" },
      { id: "tag-code", tag: "code" },
    ],
    SEO: null,
  },
  {
    id: "post-release-1",
    title: "Broken Clock EP",
    slug: "broken-clock-ep",
    type: POST_TYPE.release,
    published_date: "2024-04-20T12:00:00.000Z",
    skip_frontpage: false,
    authors: [
      { id: "author-zorg", author_name: "zorg", avatar: zorgAvatar },
      { id: "author-borg", author_name: "borg", avatar: borgAvatar },
    ],
    thumbnail: {
      src: "/fixtures/thumbs/broken-clock.jpg",
      alt: "Broken Clock EP",
      width: 800,
      height: 800,
    },
    body: "Fixture release notes.",
    links: [
      {
        id: "link-2",
        title: "bandcamp",
        url: "https://example.com/broken-clock",
      },
    ],
    tags: [{ id: "tag-music", tag: "music" }],
    SEO: null,
  },
  {
    id: "post-community-1",
    title: "Open Call: Patch Notes",
    slug: "open-call-patch-notes",
    type: POST_TYPE.community,
    published_date: "2024-03-10T12:00:00.000Z",
    skip_frontpage: false,
    authors: [{ id: "author-borg", author_name: "borg", avatar: borgAvatar }],
    thumbnail: {
      src: "/fixtures/thumbs/patch-notes.jpg",
      alt: "Open Call: Patch Notes",
      width: 800,
      height: 450,
    },
    body: "Community fixture post.",
    links: [],
    tags: [{ id: "tag-community", tag: "community" }],
    SEO: null,
  },
];

export const fixturePosts: PostDetail[] = parseCms(
  v.array(PostDetailSchema),
  rawFixturePosts,
  "fixturePosts",
);

export function toSummary(post: PostDetail): PostSummary {
  const { body: _body, links: _links, SEO: _seo, ...summary } = post;
  return parseCms(
    PostSummarySchema,
    {
      ...summary,
      tags: post.tags,
    },
    "toSummary",
  );
}
