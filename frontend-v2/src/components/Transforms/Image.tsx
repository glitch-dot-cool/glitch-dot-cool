"use client";

import styled from "styled-components";

import { CmsImage } from "@/components/CmsImage/CmsImage";

export type ImageProps = {
  src: string;
  alt: string;
};

export const Image = ({ src, alt }: ImageProps) => {
  return (
    <Wrapper>
      <Img
        src={src}
        alt={alt}
        width={1200}
        height={800}
        sizes="(max-width: 900px) 100vw, 40rem"
        style={{ width: "100%", height: "auto" }}
      />
    </Wrapper>
  );
};

const Img = styled(CmsImage)`
  max-width: 100%;
  margin: 3rem 0;
`;

const Wrapper = styled.div`
  display: flex;
  justify-content: center;
`;
