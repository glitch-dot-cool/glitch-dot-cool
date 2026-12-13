"use client";

import { useContext } from "react";
import styled, { ThemeContext } from "styled-components";

import { CmsImage } from "@/components/CmsImage/CmsImage";
import { Flex } from "@/design-system/Flex/Flex";
import { LinkBox, LinkOverlay } from "@/design-system/LinkBox/LinkBox";
import { UserCard, type UserCardUser } from "@/design-system/UserCard/UserCard";
import type { ImageAsset } from "@/lib/cms";
import { POST_TYPE } from "@/lib/postType";
import { slugify } from "@/utils/slugify";

export type ReleaseCardAuthor = UserCardUser & {
  id: string;
};

export type ReleaseCardPost = {
  title: string;
  authors: ReleaseCardAuthor[];
  thumbnail: ImageAsset;
};

export type ReleaseCardProps = {
  post: ReleaseCardPost;
  type: typeof POST_TYPE.release;
  zoom?: boolean;
  preload?: boolean;
};

export const ReleaseCard = ({
  post,
  zoom = true,
  preload = false,
}: ReleaseCardProps) => {
  const theme = useContext(ThemeContext);
  const url = `/releases/${slugify(post.title)}`;

  return (
    <CardBox $zoom={zoom}>
      <LinkOverlay to={url} label={post.title} />
      <Card>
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
        <TextContainer>
          <Title>{post.title}</Title>
          <Byline align="center">
            <p>by</p>
            <Authors>
              {post.authors.map((author, index) => (
                <UserCard
                  key={author.id}
                  index={index}
                  size={post.authors.length > 2 ? "micro" : "small"}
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

const Card = styled.div`
  padding-top: 100%;
  height: 0;
  display: flex;
  position: relative;
  overflow: hidden;
`;

const Cover = styled.div`
  position: absolute;
  inset: 0;
  z-index: 0;
`;

const TextContainer = styled.div`
  position: absolute;
  z-index: 1;
  top: 50%;
  transform: translate(0, -50%);
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 2rem;
  width: 100%;
  transition: 0.25s ease-out transform;
  will-change: transform;
  background-color: ${({ theme }) => theme.colors.card_overlay};

  @media only screen and (max-width: ${(props) =>
      props.theme.measurements.breakpointMobileNav}px) {
    padding: 1.5rem;
  }
`;

const CardBox = styled(LinkBox)<{ $zoom: boolean }>`
  will-change: transform, opacity, box-shadow;
  transform: scale(1) translate(0px, 0px);
  box-shadow: 0px 0px 0px ${(props) => props.theme.colors.box_shadow};
  /* Snaps in on hover, eases back out. */
  transition: 0.2s ease all;
  overflow: hidden;

  &:hover {
    transition: none;
    opacity: 0.9;
    transform: scale(1.03) translate(-3px, -3px);
    box-shadow:
      9px 9px 0px ${(props) => props.theme.colors.box_shadow},
      6px 6px 0px ${(props) => props.theme.colors.box_shadow},
      3px 3px 0px ${(props) => props.theme.colors.box_shadow};

    ${TextContainer} {
      transform: ${({ $zoom }) =>
        $zoom === true
          ? "translate(0, -50%) scale(1.05)"
          : "translate(0, -50%)"};
    }
  }

  &:active {
    opacity: 1;
    transform: scale(0.98) translate(0px, 0px);
    box-shadow: 0px 0px 0px ${(props) => props.theme.colors.box_shadow};
  }
`;

const Title = styled.h2`
  align-self: flex-start;
`;

const Byline = styled(Flex)`
  margin-top: 1rem;

  p:first-child {
    font-weight: bold;
    margin-right: 2.5rem;
  }

  p,
  a {
    margin-right: 0.5rem;
  }
`;

const Authors = styled.div`
  display: flex;
  flex-wrap: wrap;
`;
