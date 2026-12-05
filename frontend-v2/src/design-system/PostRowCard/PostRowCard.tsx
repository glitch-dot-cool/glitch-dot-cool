"use client";

import { memo } from "react";
import styled, { useTheme } from "styled-components";

import { CmsImage } from "@/components/CmsImage/CmsImage";
import { Flex } from "@/design-system/Flex/Flex";
import { LinkBox, LinkOverlay } from "@/design-system/LinkBox/LinkBox";
import { UserCard, type UserCardUser } from "@/design-system/UserCard/UserCard";
import type { ImageAsset } from "@/lib/cms";
import { POST_TYPE, type PostType } from "@/lib/postType";
import { slugify } from "@/utils/slugify";

export type PostRowCardPost = {
  title: string;
  type: PostType;
  authors: UserCardUser[];
  thumbnail?: ImageAsset | null;
};

export type PostRowCardProps = {
  post: PostRowCardPost;
  className?: string;
};

const setUrl = (post: PostRowCardPost, name?: string): string => {
  const author = name || post.authors[0]?.author_name;
  switch (post.type) {
    case POST_TYPE.project:
      return `/projects/${slugify(post.title)}`;
    case POST_TYPE.blog:
      return `/${slugify(author)}/${slugify(post.title)}`;
    case POST_TYPE.release:
      return `/releases/${slugify(post.title)}`;
    case POST_TYPE.community:
      return `/community/${slugify(post.title)}`;
    default: {
      const _exhaustive: never = post.type;
      throw new Error(
        `Invalid post type, must be one of: ${Object.values(POST_TYPE).join(", ")} (got ${_exhaustive})`,
      );
    }
  }
};

/** Deterministic angles so Cache Components can prerender without Math.random(). */
function placeholderAngles(seed: string): [string, string, string] {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  const a = hash % 360;
  const b = (hash >>> 8) % 360;
  const c = (hash >>> 16) % 360;
  return [`${a}deg`, `${b}deg`, `${c}deg`];
}

export const PostRowCard = memo(function PostRowCard({
  post,
  className,
}: PostRowCardProps) {
  const theme = useTheme();
  const postSlug = setUrl(post, post.authors[0]?.author_name);
  const size = post.authors.length > 2 ? "micro" : "small";
  const thumbnail = post.thumbnail;

  return (
    <Card className={className}>
      <LinkOverlay to={postSlug} label={post.title} />
      <Container align="center">
        {thumbnail?.src ? (
          <ThumbFrame>
            <CmsImage
              src={thumbnail.src}
              alt={thumbnail.alt}
              fill
              sizes="5rem"
              style={{ objectFit: "cover" }}
            />
          </ThumbFrame>
        ) : (
          <PlaceholderImage $gradientAngles={placeholderAngles(post.title)} />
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
  );
});

const Card = styled(LinkBox)`
  background-color: ${(props) => props.theme.colors.scale_6};
  padding: 2rem;

  &:hover {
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

const ThumbFrame = styled.div`
  position: relative;
  width: 5rem;
  height: 5rem;
  min-width: 5rem;
  margin-right: 2rem;
  overflow: hidden;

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
