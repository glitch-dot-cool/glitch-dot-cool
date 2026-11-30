"use client";

import styled from "styled-components";

import { Link } from "@/design-system/Link/Link";
import { lightTheme } from "@/styles/theme";

import { SiteTitle } from "./SiteTitle";

export const Nav = () => {
  return (
    <StyledNav>
      <SiteTitle />
      <Spacer />
      <Links>
        <Link activeStyle={lightTheme.activeNavStyles} to="/about">
          about
        </Link>
        <Link activeStyle={lightTheme.activeNavStyles} to="/projects">
          projects
        </Link>
        <Link activeStyle={lightTheme.activeNavStyles} to="/releases">
          releases
        </Link>
        <Link activeStyle={lightTheme.activeNavStyles} to="/members">
          members
        </Link>
        <Link activeStyle={lightTheme.activeNavStyles} to="/contact">
          contact
        </Link>
      </Links>
    </StyledNav>
  );
};

const StyledNav = styled.nav`
  display: flex;
  width: 100%;
`;

const Links = styled.div`
  @media only screen and (max-width: ${(props) =>
      props.theme.measurements.breakpointMobileNav}px) {
    display: none;
  }

  a:not(:last-child) {
    margin-right: 2rem;
  }

  a:hover {
    background-color: ${({ theme }) => theme.colors.scale_0};
    color: ${({ theme }) => theme.colors.scale_6};
  }
`;

const Spacer = styled.div`
  flex-grow: 1;
`;
