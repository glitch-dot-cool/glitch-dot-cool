"use client";

import styled from "styled-components";

import { ReleaseCard } from "@/design-system/ReleaseCard/ReleaseCard";
import { Title } from "@/design-system/Title/Title";
import type { PostSummary } from "@/lib/cms";
import { POST_TYPE } from "@/lib/postType";

export type ReleasesIndexProps = {
  posts: PostSummary[];
};

function setColumns(numReleases: number) {
  switch (numReleases) {
    case 1:
    case 2:
      return "repeat(2, 1fr)";
    default:
      return "repeat(3, 1fr)";
  }
}

export const ReleasesIndex = ({ posts }: ReleasesIndexProps) => {
  const safeReleases = posts.filter(
    (release) => release.authors?.length && release.thumbnail,
  );

  return (
    <>
      <Title>releases</Title>
      <PostsContainer $releaseCount={safeReleases.length}>
        {safeReleases.map((release, releaseIndex) => (
          <ReleaseCard
            key={release.id}
            post={{
              title: release.title,
              authors: release.authors.map((author, index) => ({
                id: author.id || String(index),
                author_name: author.author_name,
                avatar: author.avatar,
              })),
              thumbnail: release.thumbnail!,
            }}
            type={POST_TYPE.release}
            zoom={false}
            preload={releaseIndex === 0}
          />
        ))}
      </PostsContainer>
    </>
  );
};

const PostsContainer = styled.div<{ $releaseCount: number }>`
  margin: 4rem 0 6rem 0;
  display: grid;
  grid-template-columns: ${({ $releaseCount }) => setColumns($releaseCount)};
  grid-gap: 2rem;

  @media only screen and (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media only screen and (max-width: 700px) {
    grid-template-columns: repeat(1, 1fr);
  }
`;
