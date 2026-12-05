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
    <ItemLink to={`/${slugify(author)}/gallery/${slugify(img.title)}`}>
      <ThumbnailContainer>
        {/*
          Don't pass intrinsic width/height — a definite HTML height makes
          browsers ignore CSS aspect-ratio and makes the cell waaaay too tall
        */}
        <GalleryThumbnail
          src={img.image.src}
          alt={img.image.alt || img.title}
        />
      </ThumbnailContainer>
    </ItemLink>
  );
};

const ItemLink = styled(Link)`
  display: block;
  width: 100%;
`;

const GalleryThumbnail = styled.img`
  will-change: opacity, transform;
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 1 / 1;
  object-fit: cover;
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
