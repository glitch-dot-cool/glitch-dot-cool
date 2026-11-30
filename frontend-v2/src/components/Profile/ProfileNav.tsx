"use client";

import styled from "styled-components";

import { Link } from "@/design-system/Link/Link";
import type { PillType } from "@/design-system/Pill/Pill";
import { lightTheme } from "@/styles/theme";
import { slugify } from "@/utils/slugify";

export type ProfileNavPost = {
  type: PillType | string;
};

export type ProfileNavProps = {
  name: string;
  gallery: readonly unknown[];
  posts: readonly ProfileNavPost[];
};

export const ProfileNav = ({ name, gallery, posts }: ProfileNavProps) => {
  const base = `/${slugify(name)}`;

  return (
    <SubNav>
      <Link to={base} activeStyle={lightTheme.activeNavStyles}>
        <h1>all</h1>
      </Link>

      <Link to={`${base}/posts`} activeStyle={lightTheme.activeNavStyles}>
        <h1>posts</h1>
      </Link>

      {posts.some((post) => post.type === "release") ? (
        <Link to={`${base}/releases`} activeStyle={lightTheme.activeNavStyles}>
          <h1>releases</h1>
        </Link>
      ) : null}

      {gallery.length ? (
        <Link to={`${base}/gallery`} activeStyle={lightTheme.activeNavStyles}>
          <h1>gallery</h1>
        </Link>
      ) : null}
    </SubNav>
  );
};

const SubNav = styled.nav`
  display: flex;
  flex-wrap: wrap;

  h1 {
    margin: 0 2rem 2rem 0;
    padding: 0.25rem 0.5rem;
    background-color: ${(props) => props.theme.colors.scale_4};
  }

  @media (max-width: 600px) {
    justify-content: space-between;
    h1 {
      margin: 0 0 2rem 0;
      font-size: 3rem;
    }
  }

  @media (max-width: 430px) {
    h1 {
      margin: 0 0 2rem 0;
      font-size: 2rem;
    }
  }
`;
