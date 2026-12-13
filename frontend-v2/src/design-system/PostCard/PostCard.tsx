"use client";

import { useContext } from "react";
import styled, { css, ThemeContext } from "styled-components";

import { CmsImage } from "@/components/CmsImage/CmsImage";
import { Flex } from "@/design-system/Flex/Flex";
import { LinkBox, LinkOverlay } from "@/design-system/LinkBox/LinkBox";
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
  /**
   * Lift the card on hover and, with `shrink`, press it in on click. Turn it
   * off where the container already does this, like carousel slides.
   */
  lift?: boolean;
  zoom?: boolean;
  shrink?: boolean;
  preload?: boolean;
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
  lift = true,
  zoom = true,
  shrink = true,
  preload = false,
}: PostCardProps) => {
  const theme = useContext(ThemeContext);
  const url = setUrl(post);
  const avatarSize = (post.authors?.length ?? 0) > 2 ? "micro" : "small";

  return (
    <CardBox $lift={lift} $zoom={zoom} $shrink={shrink}>
      <LinkOverlay to={url} label={post.title} />
      <Card $padding={padding}>
        <Cover aria-hidden>
          <CmsImage
            src={post.thumbnail.src}
            alt=""
            fill
            sizes="(max-width: 1100px) 95vw, 40rem"
            style={{ objectFit: "cover" }}
            preload={preload}
          />
        </Cover>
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
    </CardBox>
  );
};

const Card = styled.div<{ $padding?: string }>`
  position: relative;
  padding: ${({ $padding }) => $padding || "6rem"};
  height: 100%;
  display: flex;
  overflow: hidden;

  @media only screen and (max-width: ${(props) =>
      props.theme.measurements.breakpointMobileNav}px) {
    padding: 2rem;
  }
`;

const Cover = styled.div`
  position: absolute;
  inset: 0;
  z-index: 0;
`;

const lifted = css<{ $shrink: boolean }>`
  will-change: transform, opacity, box-shadow;
  transform: scale(1) translate(0px, 0px);
  box-shadow: 0px 0px 0px ${(props) => props.theme.colors.box_shadow};
  /* Snaps in on hover, eases back out. */
  transition: 0.2s ease all;
  overflow: hidden;

  &:hover {
    transition: none;
    transform: scale(1.03) translate(-3px, -3px);
    box-shadow:
      9px 9px 0px ${(props) => props.theme.colors.box_shadow},
      6px 6px 0px ${(props) => props.theme.colors.box_shadow},
      3px 3px 0px ${(props) => props.theme.colors.box_shadow};
  }

  &:active {
    opacity: 1;
    transform: ${({ $shrink }) => $shrink && `scale(0.98) translate(0px, 0px)`};
    box-shadow: 0px 0px 0px ${(props) => props.theme.colors.box_shadow};
  }
`;

const TextContainer = styled.div<{ $type: PostType }>`
  position: relative;
  z-index: 1;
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

const CardBox = styled(LinkBox)<{
  $lift: boolean;
  $zoom: boolean;
  $shrink: boolean;
}>`
  /* Card's own height: 100% needs a parent that fills the slot. */
  height: 100%;
  ${({ $lift }) => $lift && lifted}

  &:hover ${TextContainer} {
    transform: ${({ $zoom }) => ($zoom === true ? "scale(1.05)" : null)};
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
