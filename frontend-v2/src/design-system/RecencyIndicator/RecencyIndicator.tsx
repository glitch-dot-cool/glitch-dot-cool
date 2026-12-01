"use client";

import { useState } from "react";
import styled from "styled-components";

export type RecencyIndicatorProps = {
  recency: string;
  lastPosted: Date;
};

export const RecencyIndicator = ({
  recency,
  lastPosted,
}: RecencyIndicatorProps) => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <Icon
      $recency={recency}
      onMouseOver={() => setIsVisible(true)}
      onMouseOut={() => setIsVisible(false)}
    >
      <ToolTip $isVisible={isVisible}>
        {`last posted on: ${lastPosted.toUTCString()}`}
      </ToolTip>
    </Icon>
  );
};

const Icon = styled.div<{ $recency: string }>`
  position: relative;
  width: 15px;
  height: 15px;
  border-radius: 50%;
  background-color: ${({ theme, $recency }) =>
    theme.colors.recencyIndicator[
      $recency as keyof typeof theme.colors.recencyIndicator
    ] ?? $recency};
`;

const ToolTip = styled.span<{ $isVisible: boolean }>`
  position: absolute;
  left: -280px;
  min-width: 270px;
  z-index: 1000;
  display: ${({ $isVisible }) => ($isVisible ? "inline" : "none")};
  font-size: 10px;
  font-family: var(--font-roboto-mono), monospace;
  color: ${({ theme }) => theme.colors.scale_0};
  background-color: ${({ theme }) => theme.colors.scale_6};
`;
