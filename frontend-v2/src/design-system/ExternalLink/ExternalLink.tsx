"use client";

import type { ReactNode } from "react";
import styled from "styled-components";

export type ExternalLinkProps = {
  url: string;
  children: ReactNode;
  /** Optional; most call sites omit it. */
  dark?: boolean;
  className?: string;
};

export const ExternalLink = ({
  url,
  children,
  dark = false,
  className,
}: ExternalLinkProps) => {
  return (
    <StyledLink
      $dark={dark}
      href={url}
      rel="noopener noreferrer"
      target="_blank"
      className={className}
    >
      {children}
    </StyledLink>
  );
};

export const StyledLink = styled.a<{ $dark: boolean }>`
  text-decoration: none;
  color: ${(props) =>
    props.$dark ? props.theme.colors.scale_5 : props.theme.colors.scale_1};
  transition: 0.2s ease all;

  &:hover {
    color: ${(props) =>
      props.$dark ? props.theme.colors.scale_3 : props.theme.colors.scale_2};
  }
`;
