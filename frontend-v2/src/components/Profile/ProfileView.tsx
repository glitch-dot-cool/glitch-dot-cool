"use client";

import styled from "styled-components";

import type { GalleryEntry } from "@/components/Gallery/Gallery";
import { ProfileInfo } from "@/components/Profile/ProfileInfo";
import {
  ProfilePosts,
  type ProfilePost,
} from "@/components/Profile/ProfilePosts";
import type { AuthorDetail } from "@/lib/cms";
import { formatPostDate } from "@/utils/formatPostDate";

export type ProfileViewProps = {
  author: AuthorDetail;
  path: string;
};

export const ProfileView = ({ author, path }: ProfileViewProps) => {
  const posts: ProfilePost[] = [...author.posts]
    .sort(
      (a, b) =>
        new Date(b.published_date).getTime() -
        new Date(a.published_date).getTime(),
    )
    .map((post) => ({
      id: post.id,
      title: post.title,
      type: post.type,
      published_date: formatPostDate(post.published_date),
      slug: post.slug,
    }));

  const gallery: GalleryEntry[] = author.gallery
    .filter((item) => item.image)
    .map((item) => ({
      id: item.id,
      title: item.title,
      description: item.description ?? undefined,
      link: item.link ?? undefined,
      image: item.image!,
    }));

  return (
    <ProfileWrapper>
      <ProfileInfo
        name={author.author_name}
        avatar={author.avatar}
        email={author.email ?? undefined}
        location={author.location ?? undefined}
        links={author.link}
      />
      <ProfilePosts
        name={author.author_name}
        posts={posts}
        gallery={gallery}
        path={path}
      />
    </ProfileWrapper>
  );
};

const ProfileWrapper = styled.div`
  margin: 6rem 0 ${(props) => props.theme.measurements.footerHeight}rem 0;
  display: flex;

  @media only screen and (max-width: 960px) {
    flex-direction: column;
    margin-top: 2rem;
  }
`;
