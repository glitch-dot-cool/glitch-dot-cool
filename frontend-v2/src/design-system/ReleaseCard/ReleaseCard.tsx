"use client";

import { useContext } from "react";
import styled, { ThemeContext } from "styled-components";

import { Flex } from "@/design-system/Flex/Flex";
import { Link } from "@/design-system/Link/Link";
import { UserCard, type UserCardUser } from "@/design-system/UserCard/UserCard";
import { slugify } from "@/utils/slugify";

export type ReleaseCardThumbnailImage = {
  src: string;
  srcSet?: string;
  sizes?: string;
  aspectRatio?: number;
  base64?: string;
};

export type ReleaseCardAuthor = UserCardUser & {
  id: string | number;
};

export type ReleaseCardPost = {
  title: string;
  authors: ReleaseCardAuthor[];
  thumbnail: {
    localFile: {
      childImageSharp: {
        fluid: ReleaseCardThumbnailImage;
      };
    };
  };
};

export type ReleaseCardProps = {
  post: ReleaseCardPost;
  type: "release";
  zoom?: boolean;
};

export const ReleaseCard = ({ post, zoom = true }: ReleaseCardProps) => {
  const thumbnail = post.thumbnail.localFile.childImageSharp.fluid;
  const theme = useContext(ThemeContext);
  const url = `/releases/${slugify(post.title)}`;

  return (
    <CardLink to={url} $zoom={zoom}>
      <Card $backgroundImage={thumbnail.src}>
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
    </CardLink>
  );
};

const Card = styled.div<{ $backgroundImage: string }>`
  padding-top: 100%;
  height: 0;
  display: flex;
  position: relative;
  background-image: url(${({ $backgroundImage }) => $backgroundImage});
  background-size: cover;
  background-position: center;
`;

const CardLink = styled(Link)<{ $zoom: boolean }>`
  will-change: transform, opacity, box-shadow;
  transform: scale(1) translate(0px, 0px);
  box-shadow: 0px 0px 0px ${(props) => props.theme.colors.box_shadow};
  transition:
    0.1s ease transform,
    0.1s ease transform opacity,
    0.1s ease transform box-shadow;
  overflow: hidden;

  :hover {
    opacity: 0.9;
    transform: scale(1.03) translate(-3px, -3px);
    box-shadow:
      9px 9px 0px ${(props) => props.theme.colors.box_shadow},
      6px 6px 0px ${(props) => props.theme.colors.box_shadow},
      3px 3px 0px ${(props) => props.theme.colors.box_shadow};

    > div > div {
      transform: ${({ $zoom }) => ($zoom === true ? "scale(1.05)" : null)};
    }
  }

  :active {
    opacity: 1;
    transform: scale(0.98) translate(0px, 0px);
    box-shadow: 0px 0px 0px ${(props) => props.theme.colors.box_shadow};
  }
`;

const TextContainer = styled.div`
  position: absolute;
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
