"use client";

import styled from "styled-components";

import { PostCard } from "@/design-system/PostCard/PostCard";
import { Title } from "@/design-system/Title/Title";
import type { PostSummary } from "@/lib/cms";
import { POST_TYPE } from "@/lib/postType";

export type ProjectsIndexProps = {
  posts: PostSummary[];
};

export const ProjectsIndex = ({ posts }: ProjectsIndexProps) => {
  return (
    <>
      <Title>projects</Title>
      <PostsContainer>
        {posts
          .filter((post) => post.thumbnail)
          .map((post, index) => (
            <PostCard
              key={post.id}
              post={{
                title: post.title,
                type: post.type,
                authors: post.authors,
                thumbnail: post.thumbnail!,
              }}
              type={POST_TYPE.project}
              padding="0"
              zoom={false}
              shrink={false}
              preload={index === 0}
            />
          ))}
      </PostsContainer>
    </>
  );
};

const PostsContainer = styled.div`
  margin: 4rem 0 6rem 0;
  display: grid;
  grid-gap: 2rem;
`;
