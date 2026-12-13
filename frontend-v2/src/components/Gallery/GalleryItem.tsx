"use client";

import styled from "styled-components";

import { CmsImage } from "@/components/CmsImage/CmsImage";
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
  preload?: boolean;
};

export const GalleryItem = ({
  img,
  author,
  preload = false,
}: GalleryItemProps) => {
  return (
    <ItemLink to={`/${slugify(author)}/gallery/${slugify(img.title)}`}>
      <ThumbnailContainer>
        <CmsImage
          src={img.image.src}
          alt={img.image.alt || img.title}
          fill
          sizes="(max-width: 500px) 100vw, (max-width: 700px) 50vw, 33vw"
          style={{ objectFit: "cover" }}
          preload={preload}
        />
      </ThumbnailContainer>
    </ItemLink>
  );
};

const ItemLink = styled(Link)`
  display: block;
  width: 100%;
`;

const ThumbnailContainer = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 1 / 1;
  overflow: hidden;
  box-shadow: 0px 2px 5px rgba(0, 0, 0, 0.2);
  transition: 0.2s ease-out all;

  &:hover {
    box-shadow: 0px 3px 7px rgba(0, 0, 0, 0.3);

    img {
      opacity: 0.7;
      transform: scale(1.05);
    }
  }

  img {
    will-change: opacity, transform;
    transition: 0.2s ease-out all;
  }
`;
