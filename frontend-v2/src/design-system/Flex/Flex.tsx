"use client";

import type { CSSProperties, ReactNode } from "react";
import styled from "styled-components";

export type FlexProps = {
  children: ReactNode;
  direction?: "row" | "column";
  justify?: "start" | "end" | "center" | "space-between" | "space-around";
  align?: "center" | "start" | "end";
  className?: string;
  style?: CSSProperties;
};

export const Flex = ({
  children,
  direction = "row",
  justify = "start",
  align = "start",
  className,
  style,
}: FlexProps) => {
  return (
    <StyledFlex
      $direction={direction}
      $justify={justify}
      $align={align}
      className={className}
      style={style}
    >
      {children}
    </StyledFlex>
  );
};

const StyledFlex = styled.div<{
  $direction: NonNullable<FlexProps["direction"]>;
  $justify: NonNullable<FlexProps["justify"]>;
  $align: NonNullable<FlexProps["align"]>;
}>`
  display: flex;
  flex-direction: ${(props) => props.$direction};
  justify-content: ${(props) => props.$justify};
  align-items: ${(props) => props.$align};
`;
