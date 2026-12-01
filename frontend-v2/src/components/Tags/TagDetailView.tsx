"use client";

import styled from "styled-components";

import { Button } from "@/design-system/Button/Button";
import { PostRowCard } from "@/design-system/PostRowCard/PostRowCard";
import type { PostSummary } from "@/lib/cms";

export type TagDetailViewProps = {
  tagLabel: string;
  posts: PostSummary[];
};

export const TagDetailView = ({ tagLabel, posts }: TagDetailViewProps) => {
  return (
    <>
      <Container>
        <Header>posts tagged with &quot;{tagLabel}&quot;</Header>
        <div>
          <Button to="/tags">view all tags</Button>
          <Button to="/posts">view all posts</Button>
        </div>
      </Container>
      <PostsContainer>
        {posts.map((post) => (
          <PostRowCard key={post.id} post={post} />
        ))}
      </PostsContainer>
    </>
  );
};

const Header = styled.h1``;

const Container = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 2rem;

  a:not(:last-child) {
    margin-right: 2rem;
  }

  @media (max-width: 1200px) {
    flex-direction: column;

    div {
      margin-top: 1.5rem;
    }
  }
`;

const PostsContainer = styled.div`
  margin-top: 2rem;

  > a > div,
  > div {
    margin-bottom: 2rem;
  }
`;
