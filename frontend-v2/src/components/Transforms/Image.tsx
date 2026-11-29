"use client";

import styled from "styled-components";

export type ImageProps = {
  src: string;
  alt: string;
};

export const Image = ({ src, alt }: ImageProps) => {
  return (
    <Wrapper>
      <Img src={src} alt={alt} />
    </Wrapper>
  );
};

const Img = styled.img`
  max-width: 100%;
  margin: 3rem 0;
`;

const Wrapper = styled.div`
  display: flex;
  justify-content: center;
`;
