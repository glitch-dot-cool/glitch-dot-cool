"use client";

import { useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import styled from "styled-components";

import { GlobalStyles } from "@/design-system/globalStyles";

import { Backdrop } from "./Backdrop";
import { Drawer } from "./Drawer";
import { Footer } from "./Footer/Footer";
import { Header } from "./Header/Header";

export type LayoutProps = {
  children: ReactNode;
  page?: string;
};

export const Layout = ({ children, page }: LayoutProps) => {
  const pathname = usePathname();
  const layoutPage = page ?? (pathname === "/" ? "home" : undefined);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen);
  };

  const closeDrawer = () => {
    setIsDrawerOpen(false);
  };

  return (
    <Background>
      <GlobalStyles />
      <Wrapper $page={layoutPage}>
        <Header
          toggleDrawer={toggleDrawer}
          visible={isDrawerOpen}
          page={layoutPage}
        />
        <Drawer visible={isDrawerOpen} />
        <Backdrop visible={isDrawerOpen} closeDrawer={closeDrawer} />
        <Main>{children}</Main>
      </Wrapper>
      <Footer />
    </Background>
  );
};

const Background = styled.div`
  background-color: ${(props) => props.theme.colors.scale_5};
  transition: 0.6s ease-in-out background-color;
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
`;

const Wrapper = styled.div<{ $page?: string }>`
  min-height: calc(100vh - 4rem);
  margin: 0 auto;
  max-width: ${({ $page }) =>
    $page === "home" ? "calc(2160px - (20vw))" : "calc(2160px - (50vw))"};
  min-width: 50vw;
  padding: 0 3vw ${(props) => props.theme.measurements.footerHeight}rem 3vw;
  transition: 0.2s ease-out all;

  @media only screen and (max-width: ${(props) =>
      props.theme.measurements.breakpointMobileNav}px) {
    padding: 0 3vw ${(props) => props.theme.measurements.footerHeightMobile}rem
      3vw;
  }
`;

const Main = styled.main`
  padding-top: 4rem;
`;
