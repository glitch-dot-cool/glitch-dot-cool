"use client";

import { faMoon, faSun } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import styled from "styled-components";

import { useThemeManager } from "@/lib/AppThemeProvider";

export const ThemeToggle = () => {
  const { isDark, toggleDark } = useThemeManager();

  return (
    <ThemeIcon onClick={toggleDark}>
      {!isDark ? (
        <Icon size="2x" icon={faMoon} />
      ) : (
        <Icon size="2x" icon={faSun} />
      )}
    </ThemeIcon>
  );
};

const ThemeIcon = styled.div`
  svg {
    color: ${({ theme: { colors } }) => colors.scale_1};
    transition: 0.2s ease-out color;
  }

  &:hover {
    cursor: pointer;
  }

  &:hover svg {
    color: ${({ theme: { colors } }) => colors.scale_3};
  }

  [data-icon="sun"]:hover {
    color: #fcba03;
  }

  @media (max-width: ${(props) =>
      props.theme.measurements.breakpointMobileNav}px) {
    svg {
      margin-top: 2px;
    }
  }
`;

const Icon = styled(FontAwesomeIcon)`
  margin-left: 2rem;

  @media only screen and (max-width: ${(props) =>
      props.theme.measurements.breakpointMobileNav}px) {
    margin: 0 2rem;
  }
`;
