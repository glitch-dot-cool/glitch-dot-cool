"use client";

import type { CSSProperties, ReactNode } from "react";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import styled from "styled-components";

import { chromaticAbberation } from "@/design-system/Animations/animations";

export type LinkProps = {
  to: string;
  children: ReactNode;
  dark?: boolean | string;
  activeStyle?: CSSProperties;
  className?: string;
};

export const Link = ({
  to,
  children,
  dark = false,
  activeStyle,
  className,
}: LinkProps) => {
  const pathname = usePathname();
  const isActive = pathname === to;

  return (
    <StyledLink
      href={to}
      $dark={Boolean(dark)}
      className={className}
      style={isActive ? activeStyle : undefined}
    >
      {children}
    </StyledLink>
  );
};

export const StyledLink = styled(NextLink)<{ $dark: boolean }>`
  text-decoration: none;
  transition: 0.2s ease all;
  color: ${(props) =>
    props.$dark ? props.theme.colors.footer_text : props.theme.colors.scale_1};

  &:hover {
    color: ${(props) => props.theme.colors.scale_3};
    ${chromaticAbberation}
  }
`;
