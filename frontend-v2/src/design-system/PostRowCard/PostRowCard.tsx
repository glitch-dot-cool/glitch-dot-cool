"use client";

import { memo } from "react";
import styled, { useTheme } from "styled-components";

import type { AvatarImage } from "@/design-system/Avatar/Avatar";
import { Flex } from "@/design-system/Flex/Flex";
import { Link } from "@/design-system/Link/Link";
import { UserCard, type UserCardUser } from "@/design-system/UserCard/UserCard";
import { slugify } from "@/utils/slugify";

export type PostRowCardPostType = "project" | "blog" | "release" | "community";

export type PostRowCardPost = {
  title: string;
  type: PostRowCardPostType;
  authors: UserCardUser[];
  thumbnail?: {
    localFile?: {
      childImageSharp?: {
        fluid?: AvatarImage | null;
      };
    };
  } | null;
};

export type PostRowCardProps = {
  post: PostRowCardPost;
  className?: string;
};

const setUrl = (post: PostRowCardPost, name?: string): string => {
  const author = name || post.authors[0]?.author_name;
  switch (post.type) {
    case "project":
      return `/projects/${slugify(post.title)}`;
    case "blog":
      return `/${slugify(author)}/${slugify(post.title)}`;
    case "release":
      return `/releases/${slugify(post.title)}`;
    case "community":
      return `/community/${slugify(post.title)}`;
    default: {
      const _exhaustive: never = post.type;
      throw new Error(
        `Invalid post type, must be one of: project, blog, release, community (got ${_exhaustive})`,
      );
    }
  }
};

const randomDegree = () => `${Math.floor(Math.random() * 360)}deg`;

export const PostRowCard = memo(function PostRowCard({
  post,
  className,
}: PostRowCardProps) {
  const theme = useTheme();
  const postSlug = setUrl(post, post.authors[0]?.author_name);
  const size = post.authors.length > 2 ? "micro" : "small";
  const thumbnail = post.thumbnail?.localFile?.childImageSharp?.fluid;

  return (
    <Link to={postSlug}>
      <Card className={className}>
        <Container align="center">
          {thumbnail?.src ? (
            <Img
              src={thumbnail.src}
              srcSet={thumbnail.srcSet}
              sizes={thumbnail.sizes}
              alt=""
            />
          ) : (
            <PlaceholderImage
              $gradientAngles={[randomDegree(), randomDegree(), randomDegree()]}
            />
          )}
          <Subcontainer>
            <Title>{post.title}</Title>
            <Byline align="center" $size={size}>
              {post.authors.map((author, index) => (
                <UserCard
                  key={`${author.author_name}-${index}`}
                  size={size}
                  index={index}
                  user={author}
                  color={theme.colors.scale_5}
                />
              ))}
            </Byline>
          </Subcontainer>
        </Container>
      </Card>
    </Link>
  );
});

const Card = styled.div`
  background-color: ${(props) => props.theme.colors.scale_6};
  padding: 2rem;

  :hover {
    background-color: ${(props) => props.theme.colors.scale_4};
  }

  @media (max-width: 375px) {
    padding: 1rem !important;
  }
`;

const Title = styled.h2`
  @media (max-width: 600px) {
    margin-bottom: 1rem;
    font-size: 1.4rem;
  }
`;

const Container = styled(Flex)``;

const Byline = styled(Flex)<{ $size: string }>`
  margin-left: ${(props) => (props.$size === "small" ? "0rem" : "2rem")};
`;

const Subcontainer = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  flex-grow: 1;

  > h2,
  a {
    margin-right: 0.5rem;
  }

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

const Img = styled.img`
  width: 5rem;
  height: 5rem;
  object-fit: cover;
  margin-right: 2rem;

  @media (max-width: 350px) {
    display: none;
  }
`;

const PlaceholderImage = styled.div<{ $gradientAngles: string[] }>`
  width: 5rem;
  height: 5rem;
  min-width: 5rem;
  margin-right: 2rem;
  background-image: ${({ $gradientAngles }) => `linear-gradient(
      ${$gradientAngles[0]},
      rgba(200, 200, 200, 0.8),
      rgba(200, 200, 200, 0) 70.71%
    ),
    linear-gradient(
       ${$gradientAngles[1]},
      rgba(127, 127, 127, 0.8),
      rgba(127, 127, 127, 0) 70.71%
    ),
    linear-gradient(
       ${$gradientAngles[2]},
      rgba(0, 0, 0, 0.8),
      rgba(0, 0, 0, 0) 70.71%
    )`};

  @media (max-width: 350px) {
    display: none;
  }
`;
