"use client";

import { useEffect, useState } from "react";
import styled from "styled-components";

import { Filter } from "@/components/Filter/Filter";
import { PostRowCard } from "@/design-system/PostRowCard/PostRowCard";
import { Title } from "@/design-system/Title/Title";
import type { PostSummary } from "@/lib/cms";

export type PostsIndexProps = {
  posts: PostSummary[];
};

export const PostsIndex = ({ posts }: PostsIndexProps) => {
  const [filterTerm, setFilterTerm] = useState("");
  const [filterResult, setFilterResult] = useState(posts);

  useEffect(() => {
    setFilterResult(
      posts.filter(({ title }) =>
        title.toLowerCase().includes(filterTerm.toLowerCase()),
      ),
    );
  }, [filterTerm, posts]);

  return (
    <>
      <Title>posts</Title>
      <Filter setFilterTerm={setFilterTerm} path="/tags" />
      <PostsContainer>
        {filterResult.map((post) => (
          <PostRowCard key={post.id} post={post} />
        ))}
      </PostsContainer>
    </>
  );
};

const PostsContainer = styled.div`
  margin-top: 2rem;

  > a > div,
  > div {
    margin-bottom: 2rem;
  }
`;
