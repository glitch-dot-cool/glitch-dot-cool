"use client";

import styled from "styled-components";

import type { PostType } from "@/lib/postType";

export type PillProps = {
  type: PostType;
};

export const Pill = ({ type }: PillProps) => {
  return <StyledPill>{type}</StyledPill>;
};

const StyledPill = styled.span`
  border-radius: 3px;
  color: ${({ theme }) => theme.colors.scale_3};
  background-color: ${({ theme }) => theme.colors.scale_6};
  font-size: 1.2rem;
  font-family: var(--font-roboto-mono), monospace;
  padding: 0.5rem 1rem;
`;
