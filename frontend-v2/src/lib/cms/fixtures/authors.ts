import * as v from "valibot";

import { parseCms } from "../parse";
import { AuthorDetailSchema, type AuthorDetail } from "../schemas";
import { fixturePosts, toSummary } from "./posts";

const rawFixtureAuthors = [
  {
    id: "author-zorg",
    author_name: "zorg",
    email: "zorg@example.com",
    location: "Null Island",
    avatar: {
      src: "/fixtures/avatars/zorg.png",
      alt: "zorg",
      width: 128,
      height: 128,
    },
    link: [
      { id: "zorg-link-1", title: "site", url: "https://example.com/zorg" },
    ],
    posts: fixturePosts
      .filter((p) => p.authors.some((a) => a.author_name === "zorg"))
      .map(toSummary),
    gallery: [
      {
        id: "gallery-zorg-1",
        title: "Static Bloom",
        description: "Fixture gallery item",
        link: "https://example.com/static-bloom",
        image: {
          src: "/fixtures/gallery/static-bloom.jpg",
          alt: "Static Bloom",
          width: 1200,
          height: 800,
        },
      },
      {
        id: "gallery-zorg-2",
        title: "Neon Grid",
        description: "Second fixture gallery item",
        link: null,
        image: {
          src: "/fixtures/gallery/neon-grid.jpg",
          alt: "Neon Grid",
          width: 1200,
          height: 800,
        },
      },
    ],
  },
  {
    id: "author-borg",
    author_name: "borg",
    email: "borg@example.com",
    location: "Mesh City",
    avatar: {
      src: "/fixtures/avatars/borg.png",
      alt: "borg",
      width: 128,
      height: 128,
    },
    link: [
      { id: "borg-link-1", title: "site", url: "https://example.com/borg" },
    ],
    posts: fixturePosts
      .filter((p) => p.authors.some((a) => a.author_name === "borg"))
      .map(toSummary),
    gallery: [
      {
        id: "gallery-borg-1",
        title: "Neon Debris",
        description: "Another fixture gallery item",
        link: null,
        image: {
          src: "/fixtures/gallery/neon-debris.jpg",
          alt: "Neon Debris",
          width: 1200,
          height: 800,
        },
      },
      {
        id: "gallery-borg-2",
        title: "Borg Signal",
        description: "Second borg gallery fixture",
        link: "https://example.com/borg-signal",
        image: {
          src: "/fixtures/gallery/borg-signal.jpg",
          alt: "Borg Signal",
          width: 1200,
          height: 800,
        },
      },
    ],
  },
];

export const fixtureAuthors: AuthorDetail[] = parseCms(
  v.array(AuthorDetailSchema),
  rawFixtureAuthors,
  "fixtureAuthors",
);
