"use client";

import styled from "styled-components";

import { CmsImage } from "@/components/CmsImage/CmsImage";
import { GalleryDetail } from "@/components/Gallery/GalleryDetail";
import { ProfileInfo } from "@/components/Profile/ProfileInfo";
import { Flex } from "@/design-system/Flex/Flex";
import type { AuthorDetail, GalleryItem } from "@/lib/cms";

export type GalleryDetailViewProps = {
  author: AuthorDetail;
  item: GalleryItem;
  prev: { title: string };
  next: { title: string };
};

export const GalleryDetailView = ({
  author,
  item,
  prev,
  next,
}: GalleryDetailViewProps) => {
  const image = item.image;
  const href = item.link ?? undefined;

  const media =
    image?.src != null ? (
      <GalleryImage
        src={image.src}
        alt={image.alt}
        width={image.width ?? 1600}
        height={image.height ?? 1200}
        sizes="(max-width: 960px) 100vw, 60vw"
        style={{ width: "100%", height: "auto" }}
        preload
      />
    ) : null;

  return (
    <ProfileWrapper>
      <Flex direction="column">
        <ProfileInfo
          name={author.author_name}
          avatar={author.avatar}
          email={author.email ?? undefined}
          location={author.location ?? undefined}
          links={author.link}
        />
        <GalleryDetail
          author={author.author_name}
          prev={prev}
          next={next}
          description={item.description ?? ""}
          title={item.title}
        />
      </Flex>
      {media ? (
        href ? (
          <MediaAnchor href={href} target="_blank" rel="noopener noreferrer">
            {media}
          </MediaAnchor>
        ) : (
          <MediaFrame>{media}</MediaFrame>
        )
      ) : null}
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

const GalleryImage = styled(CmsImage)`
  display: block;
`;

const MediaAnchor = styled.a`
  display: inline-block;
  width: 100%;

  &:hover ${GalleryImage} {
    opacity: 0.8;
  }
`;

const MediaFrame = styled.div`
  display: inline-block;
  width: 100%;
`;
