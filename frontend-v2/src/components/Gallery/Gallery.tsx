"use client";

import styled from "styled-components";

import {
  GalleryItem,
  type GalleryItemData,
} from "@/components/Gallery/GalleryItem";

export type GalleryEntry = GalleryItemData & {
  id: string;
  description?: string;
  link?: string;
};

export type GalleryProps = {
  gallery: GalleryEntry[];
  author: string;
};

export const Gallery = ({ gallery, author }: GalleryProps) => {
  return (
    <GalleryContainer>
      {gallery.map((item, index) => (
        <GalleryItem
          key={item.id}
          img={item}
          author={author}
          preload={index < 3}
        />
      ))}
    </GalleryContainer>
  );
};

const GalleryContainer = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(auto, 1fr);
  grid-gap: 2rem;
  margin-top: 2rem;

  @media (max-width: 700px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 500px) {
    grid-template-columns: 1fr;
  }
`;
