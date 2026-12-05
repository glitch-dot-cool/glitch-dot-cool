"use client";

import { useSyncExternalStore } from "react";
import styled from "styled-components";

import { Link } from "@/design-system/Link/Link";
import { lightTheme } from "@/styles/theme";

import { FooterLinks } from "./FooterIcons";

// Client snapshot only. The server snapshot stays empty so Cache Components
// can prerender without blocking.
const subscribeToNothing = () => () => {};
const getYear = () => new Date().getFullYear();
const getPrerenderYear = () => null;

export const Footer = () => {
  const currentYear = useSyncExternalStore(
    subscribeToNothing,
    getYear,
    getPrerenderYear,
  );

  return (
    <StyledFooter>
      <Nav>
        <Link dark to="/about" activeStyle={lightTheme.activeNavStyles}>
          about
        </Link>

        <Link dark to="/projects" activeStyle={lightTheme.activeNavStyles}>
          projects
        </Link>

        <Link dark to="/releases" activeStyle={lightTheme.activeNavStyles}>
          releases
        </Link>

        <Link dark to="/members" activeStyle={lightTheme.activeNavStyles}>
          members
        </Link>

        <Link dark to="/contact" activeStyle={lightTheme.activeNavStyles}>
          contact
        </Link>
      </Nav>
      <FooterLinks />
      <CopyrightFooter>
        © {currentYear == null ? "" : `${currentYear} `}glitch.cool
      </CopyrightFooter>
    </StyledFooter>
  );
};

const StyledFooter = styled.footer`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  position: fixed;
  bottom: 0;
  width: 100%;
  background-color: ${(props) => props.theme.colors.footer};

  a {
    font-size: calc(12px + 1vw);

    &:hover {
      background-color: ${({ theme }) => theme.colors.scale_6};
      color: ${({ theme }) => theme.colors.scale_1};
    }
  }

  @media only screen and (min-width: 1200px) {
    a {
      font-size: 2.4rem;
    }
  }

  @media only screen and (max-width: ${lightTheme.measurements
      .breakpointMobileNav}px) {
    padding: 1rem;
    height: auto;
  }
`;

const Nav = styled.nav`
  padding: 0.5rem;

  a:not(:last-child) {
    margin-right: 3rem;
  }

  a,
  a:visited {
    transition: 0.2s ease all;
  }

  @media only screen and (max-width: 450px) {
    a:last-of-type {
      display: none;
    }

    a:nth-child(4) {
      margin: 0;
    }
  }

  @media (max-width: 350px) {
    a:not(:nth-child(4)) {
      margin-right: 2rem;
    }
  }

  @media (max-width: 300px) {
    a:not(:nth-child(4)) {
      margin-right: 1rem;
    }
  }
`;

const CopyrightFooter = styled.p`
  text-align: center;
  font-size: 10px;
  color: ${lightTheme.colors.scale_4};
  margin-bottom: 0.25rem;
`;
