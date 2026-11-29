"use client";

import styled from "styled-components";

export type HamburgerProps = {
  toggleDrawer: () => void;
  visible: boolean;
};

export const Hamburger = ({ toggleDrawer, visible }: HamburgerProps) => {
  return (
    <Container onClick={toggleDrawer} $visible={visible}>
      <HamburgerIcon $visible={visible} />
    </Container>
  );
};

const Container = styled.div<{ $visible: boolean }>`
  z-index: 4;
  position: ${(props) => (props.$visible ? "fixed" : "relative")};
  right: ${(props) => (props.$visible ? "20px" : "0")};
  width: 3rem;
  height: 3rem;
  margin-left: 1rem;
  cursor: pointer;
  transition: 0.3s ease-out right;
  will-change: right;

  @media (min-width: ${(props) =>
      props.theme.measurements.breakpointMobileNav}px) {
    display: none;
  }
`;

const HamburgerIcon = styled.div<{ $visible: boolean }>`
  width: 3rem;
  height: 0.4rem;
  background: ${(props) =>
    props.$visible ? "rgba(0, 0, 0, 0)" : props.theme.colors.scale_3};
  transition: 0.5s ease-out all;
  will-change: background, transform;
  border-radius: 2px;
  margin-top: 1rem;

  &::before,
  &::after {
    content: "";
    position: absolute;
    width: inherit;
    height: inherit;
    border-radius: inherit;
    background: ${(props) =>
      props.$visible
        ? props.theme.colors.scale_0
        : props.theme.colors.scale_3};
    transition: 0.5s ease-out all;
  }

  &::before {
    transform: ${(props) =>
      props.$visible
        ? "rotate(45deg) translate3d(0, 0, 0)"
        : "translate3d(0, -0.95rem, 0)"};
  }

  &::after {
    transform: ${(props) =>
      props.$visible
        ? "rotate(135deg) translate3d(0, 0, 0)"
        : "translate3d(0, 0.95rem, 0)"};
  }
`;
