"use client";

import styled from "styled-components";

import type { PostRowCardPost } from "@/design-system/PostRowCard/PostRowCard";

import { ListItem } from "./ListItem";

export type CategoryListPost = PostRowCardPost & {
  strapiId: number;
};

export type CategoryListProps = {
  posts: CategoryListPost[];
};

export const CategoryList = ({ posts }: CategoryListProps) => {
  return (
    <Container>
      {posts.map((post) => (
        <ListItem key={post.strapiId} post={post} />
      ))}
    </Container>
  );
};

const Container = styled.div`
  max-height: 480px;
  overflow-y: scroll;

  a:nth-child(odd) > div {
    background: ${({ theme }) => theme.colors.card_odd};
  }
`;
