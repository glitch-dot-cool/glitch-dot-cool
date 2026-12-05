"use client";

import styled from "styled-components";

import { Link } from "@/design-system/Link/Link";
import { slugify } from "@/utils/slugify";

export type TagProps = {
  children: string;
};

export const Tag = ({ children }: TagProps) => {
  return (
    <Link to={`/tags/${slugify(children)}`}>
      <StyledTag>
        <Text>{children}</Text>
      </StyledTag>
    </Link>
  );
};

const Text = styled.p`
  color: ${({ theme }) => theme.colors.scale_2};
  font-size: 1.4rem;
`;

const StyledTag = styled.div`
  display: inline-block;
  padding: 0.5rem 1rem;
  background-color: ${({ theme }) => theme.colors.scale_4};

  &:hover {
    background-color: ${({ theme }) => theme.colors.scale_6};
  }
`;
