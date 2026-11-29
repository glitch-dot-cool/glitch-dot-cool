"use client";

import type { ReactNode } from "react";
import styled from "styled-components";

export type TitleProps = {
  children: ReactNode;
  className?: string;
};

export const Title = ({ children, className }: TitleProps) => {
  return <StyledTitle className={className}>{children}</StyledTitle>;
};

const StyledTitle = styled.h1``;
