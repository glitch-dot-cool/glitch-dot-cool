"use client";

import styled from "styled-components";

import { Link } from "@/design-system/Link/Link";
import type { ImageAsset } from "@/lib/cms";
import { slugify } from "@/utils/slugify";

export type GalleryItemData = {
  title: string;
  image: ImageAsset;
};

export type GalleryItemProps = {
  img: GalleryItemData;
  author: string;
};

export const GalleryItem = ({ img, author }: GalleryItemProps) => {
  return (
    <Link to={`/${slugify(author)}/gallery/${slugify(img.title)}`}>
      <ThumbnailContainer>
        <GalleryThumbnail
          src={img.image.src}
          alt={img.image.alt || img.title}
          width={img.image.width}
          height={img.image.height}
        />
      </ThumbnailContainer>
    </Link>
  );
};

const GalleryThumbnail = styled.img`
  will-change: opacity, transform;
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
  display: block;
  transition: 0.2s ease-out all;

  &:hover {
    opacity: 0.7;
    transform: scale(1.05);
  }
`;

const ThumbnailContainer = styled.div`
  overflow: hidden;
  box-shadow: 0px 2px 5px rgba(0, 0, 0, 0.2);
  transition: 0.2s ease-out all;

  &:hover {
    box-shadow: 0px 3px 7px rgba(0, 0, 0, 0.3);
  }
`;
