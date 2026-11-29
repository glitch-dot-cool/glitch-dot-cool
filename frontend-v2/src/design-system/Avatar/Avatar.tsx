"use client";

import styled, { css } from "styled-components";

export type AvatarImage = {
  src: string;
  srcSet?: string;
  sizes?: string;
  aspectRatio?: number;
  base64?: string;
};

export type AvatarProps = {
  image?: AvatarImage | null;
  size?: "small" | "large" | string;
  className?: string;
  index?: number;
};

export const Avatar = ({ image, className, size, index }: AvatarProps) => {
  if (image?.src) {
    return (
      <StyledAvatar
        src={image.src}
        srcSet={image.srcSet}
        sizes={image.sizes}
        alt=""
        className={className}
        $size={size}
        $index={index}
      />
    );
  }

  return (
    <PlaceholderAvatar className={className} $size={size} $index={index} />
  );
};

const avatarStyles = css<{ $size?: string; $index?: number }>`
  width: ${(props) => (props.$size === "small" ? `2rem` : `4rem`)};
  height: ${(props) => (props.$size === "small" ? `2rem` : `4rem`)};
  border-radius: 50%;
  margin-right: 1rem;
  box-shadow: 0px 0px 5px ${(props) => props.theme.colors.box_shadow};
  transition: 0.2s ease-out opacity;

  &:hover {
    opacity: 0.5;
  }
`;

const StyledAvatar = styled.img<{ $size?: string; $index?: number }>`
  ${avatarStyles}
  object-fit: cover;
`;

const PlaceholderAvatar = styled.div<{ $size?: string; $index?: number }>`
  ${avatarStyles}
  background-color: ${(props) => props.theme.colors.scale_3};
`;
