"use client";

import type { ReactNode } from "react";
import styled from "styled-components";

import { Button } from "@/design-system/Button/Button";

export const HOVER_LINK_SECTION_IDS = [
  "members",
  "publishing",
  "home",
  "discord",
] as const;

export type HoverLinkSectionId = (typeof HOVER_LINK_SECTION_IDS)[number];

export type HoverLinkCoords = {
  x: number;
  y: number;
};

export type HoverLinkProps = {
  children: ReactNode;
  coords: HoverLinkCoords;
  sectionID: HoverLinkSectionId;
  depth?: number;
};

function setLinks(sectionID: HoverLinkSectionId) {
  switch (sectionID) {
    case "members":
      return <Button to="/members">members</Button>;
    case "publishing":
      return (
        <>
          <Button to="/projects">projects</Button>{" "}
          <Button to="/releases">releases</Button>{" "}
        </>
      );
    case "home":
      return <Button to="/">home</Button>;
    case "discord":
      return <Button href="https://discord.gg/SrbjHEk">discord</Button>;
  }
}

export const HoverLink = ({
  children,
  coords,
  sectionID,
  depth,
}: HoverLinkProps) => {
  return (
    <Container style={{ transform: `translateZ(${depth ?? coords.x / 20}px)` }}>
      {children}
      <HoverArea>{setLinks(sectionID)}</HoverArea>
    </Container>
  );
};

const Container = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  padding: 1rem;
  box-shadow: 0px 0px 10px ${({ theme }) => theme.colors.box_shadow};

  @media (max-width: 1000px) {
    grid-column: span 2;
  }

  @media (max-width: 500px) {
    grid-column: span 3;
    p {
      font-size: 1.2rem;
    }
  }
`;

const HoverArea = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: ${({ theme }) => theme.colors.scale_6};
  opacity: 0;
  display: flex;
  justify-content: space-around;
  align-items: center;

  &:hover {
    cursor: pointer;
    opacity: 0.98;
  }
`;
