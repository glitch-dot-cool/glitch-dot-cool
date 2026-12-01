"use client";

import styled from "styled-components";

export const PILL_TYPES = ["project", "blog", "release"] as const;

export type PillType = (typeof PILL_TYPES)[number];

export type PillProps = {
  type: PillType;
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
