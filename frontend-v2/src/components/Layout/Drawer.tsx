"use client";

import type { CSSProperties } from "react";
import styled from "styled-components";

import { Flex } from "@/design-system/Flex/Flex";
import { Link } from "@/design-system/Link/Link";
import { lightTheme } from "@/styles/theme";

import { LinkIcons } from "./Footer/FooterIcons";

export type DrawerProps = {
  visible: boolean;
};

export const Drawer = ({ visible }: DrawerProps) => {
  const slideOut: CSSProperties = visible
    ? { transform: "translateX(0)" }
    : { transform: "translateX(110%)" };
  const foldOut: CSSProperties = visible
    ? { transform: "rotate3d(1, 1, 1, 0)" }
    : { transform: "rotate3d(0, 1, 0, -90deg)" };

  return (
    <StyledDrawer style={slideOut}>
      <Nav style={foldOut}>
        <Centered $column>
          <Spacer />

          <Flex direction="column" style={{ marginTop: "24px" }}>
            <DrawerLink to="/" activeStyle={lightTheme.activeNavStyles}>
              home
            </DrawerLink>

            <DrawerLink to="/about" activeStyle={lightTheme.activeNavStyles}>
              about
            </DrawerLink>

            <DrawerLink to="/projects" activeStyle={lightTheme.activeNavStyles}>
              projects
            </DrawerLink>

            <DrawerLink to="/releases" activeStyle={lightTheme.activeNavStyles}>
              releases
            </DrawerLink>

            <DrawerLink to="/members" activeStyle={lightTheme.activeNavStyles}>
              members
            </DrawerLink>

            <DrawerLink to="/contact" activeStyle={lightTheme.activeNavStyles}>
              contact
            </DrawerLink>
          </Flex>

          <NavLinkIcons />
        </Centered>
      </Nav>
    </StyledDrawer>
  );
};

const StyledDrawer = styled.nav`
  height: 100%;
  background-image: linear-gradient(
    to bottom right,
    ${(props) => props.theme.colors.scale_5},
    ${(props) => props.theme.colors.scale_4}
  );
  box-shadow: -15px 0px 20px rgba(0, 0, 0, 0.45);
  position: fixed;
  top: 0;
  right: 0;
  width: 67%;
  min-width: 280px;
  z-index: 3;
  transition: 0.2s ease-out transform;
`;

const Centered = styled.div<{ $column?: boolean }>`
  display: flex;
  height: 100%;
  flex-direction: ${(props) => (props.$column ? "column" : "row")};
  justify-content: space-between;
  align-items: left;
  padding: 2rem;

  a {
    margin-bottom: 2rem;
  }
`;

const Nav = styled.div`
  height: 100%;
  transition: 0.15s ease transform 0.2s;
  margin-bottom: 2rem;
`;

const DrawerLink = styled(Link)`
  font-size: 4rem;
  background-color: ${(props) => props.theme.colors.scale_1};
  color: ${(props) => props.theme.colors.scale_5};
`;

const NavLinkIcons = styled(LinkIcons)`
  display: flex;
  justify-content: space-between;
  width: 100%;
  margin-bottom: 0;

  a {
    margin: 0;
  }
`;

const Spacer = styled.div`
  height: 1px;
`;
