"use client";

import styled from "styled-components";

import {
  PostRowCard,
  type PostRowCardProps,
} from "@/design-system/PostRowCard/PostRowCard";

export type ListItemProps = PostRowCardProps;

export const ListItem = styled(PostRowCard)`
  padding: 1.5rem;

  h2:first-of-type {
    font-size: 1.4rem;
  }

  p:first-of-type {
    font-size: 1.5rem;
  }

  &:hover {
    background: ${({ theme }) => theme.colors.scale_3} !important;

    h2:first-of-type,
    p:first-of-type {
      color: ${({ theme }) => theme.colors.scale_6};
    }
  }
`;
