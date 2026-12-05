"use client";

import { useContext } from "react";
import styled, { ThemeContext } from "styled-components";

import { Flex } from "@/design-system/Flex/Flex";
import { Link } from "@/design-system/Link/Link";
import { UserCard, type UserCardUser } from "@/design-system/UserCard/UserCard";
import type { ImageAsset } from "@/lib/cms";
import { POST_TYPE, type PostType } from "@/lib/postType";
import { slugify } from "@/utils/slugify";

export type PostCardPost = {
  title: string;
  type: PostType;
  authors?: UserCardUser[] | null;
  thumbnail: ImageAsset;
};

export type PostCardProps = {
  post: PostCardPost;
  type?: PostType;
  padding?: string;
  zoom?: boolean;
  shrink?: boolean;
};

function setUrl(post: PostCardPost): string {
  const author = post.authors?.[0]?.author_name;
  switch (post.type) {
    case POST_TYPE.project:
      return `/projects/${slugify(post.title)}`;
    case POST_TYPE.blog:
      return `/${slugify(author ?? "")}/${slugify(post.title)}`;
    case POST_TYPE.release:
      return `/releases/${slugify(post.title)}`;
    case POST_TYPE.community:
      return `/community/${slugify(post.title)}`;
    default: {
      const _exhaustive: never = post.type;
      throw new Error(
        `Invalid post type ${_exhaustive}, must be one of: ${Object.values(POST_TYPE).join(", ")}`,
      );
    }
  }
}

export const PostCard = ({
  post,
  type = POST_TYPE.blog,
  padding,
  zoom = true,
  shrink = true,
}: PostCardProps) => {
  const theme = useContext(ThemeContext);
  const url = setUrl(post);
  const avatarSize = (post.authors?.length ?? 0) > 2 ? "micro" : "small";

  return (
    <CardLink to={url} $zoom={zoom} $shrink={shrink}>
      <Card $padding={padding} $backgroundImage={post.thumbnail.src}>
        <TextContainer $type={type}>
          <Title>{post.title}</Title>
          <Byline align="center">
            <By $size={avatarSize}>by</By>
            <Authors>
              {post.authors?.map((author, index) => (
                <UserCard
                  key={`${author.author_name}-${index}`}
                  index={index}
                  size={avatarSize}
                  user={author}
                  color={theme?.colors.scale_5}
                />
              ))}
            </Authors>
          </Byline>
        </TextContainer>
      </Card>
    </CardLink>
  );
};

const Card = styled.div<{ $padding?: string; $backgroundImage: string }>`
  padding: ${({ $padding }) => $padding || "6rem"};
  height: 100%;
  display: flex;
  background-image: url("${({ $backgroundImage }) => $backgroundImage}");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  @media only screen and (max-width: ${(props) =>
      props.theme.measurements.breakpointMobileNav}px) {
    padding: 2rem;
  }
`;

const CardLink = styled(Link)<{ $zoom: boolean; $shrink: boolean }>`
  will-change: transform, opacity, box-shadow;
  transform: scale(1) translate(0px, 0px);
  box-shadow: 0px 0px 0px ${(props) => props.theme.colors.box_shadow};
  transition:
    0.1s ease transform,
    0.1s ease transform opacity,
    0.1s ease transform box-shadow;
  overflow: hidden;

  &:hover {
    transform: scale(1.03) translate(-3px, -3px);
    box-shadow:
      9px 9px 0px ${(props) => props.theme.colors.box_shadow},
      6px 6px 0px ${(props) => props.theme.colors.box_shadow},
      3px 3px 0px ${(props) => props.theme.colors.box_shadow};

    > div > div {
      transform: ${({ $zoom }) => ($zoom === true ? "scale(1.05)" : null)};
    }
  }

  &:active {
    opacity: 1;
    transform: ${({ $shrink }) => $shrink && `scale(0.98) translate(0px, 0px)`};
    box-shadow: 0px 0px 0px ${(props) => props.theme.colors.box_shadow};
  }
`;

const TextContainer = styled.div<{ $type: PostType }>`
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 2rem;
  width: 100%;
  transition: 0.25s ease-out transform;
  will-change: transform;
  background-color: ${({ theme, $type }) =>
    $type === POST_TYPE.project
      ? theme.colors.project_card_overlay
      : theme.colors.card_overlay};

  h2,
  p {
    background-color: ${({ $type, theme }) =>
      $type === POST_TYPE.project ? theme.colors.scale_6 : null};
  }

  @media only screen and (max-width: ${(props) =>
      props.theme.measurements.breakpointMobileNav}px) {
    padding: 1.5rem;
  }
`;

const Title = styled.h2`
  align-self: flex-start;
`;

const Byline = styled(Flex)`
  margin-top: 1rem;
`;

const By = styled.p<{ $size: string }>`
  font-weight: bold;
  margin-right: ${({ $size }) => ($size === "micro" ? "3.25rem" : "1.5rem")};
`;

const Authors = styled.div`
  display: flex;
  flex-wrap: wrap;
`;
