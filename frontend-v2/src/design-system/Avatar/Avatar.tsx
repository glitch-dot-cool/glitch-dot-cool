"use client";

import styled, { css } from "styled-components";

import { CmsImage } from "@/components/CmsImage/CmsImage";
import type { ImageAsset } from "@/lib/cms";

export type AvatarProps = {
  image?: ImageAsset | null;
  size?: "small" | "large" | string;
  className?: string;
  index?: number;
};

export const Avatar = ({ image, className, size, index }: AvatarProps) => {
  if (image?.src) {
    const rem = size === "small" ? "2rem" : "4rem";
    return (
      <AvatarFrame className={className} $size={size} $index={index}>
        <CmsImage
          src={image.src}
          alt={image.alt}
          fill
          sizes={rem}
          style={{ objectFit: "cover" }}
        />
      </AvatarFrame>
    );
  }

  return (
    <PlaceholderAvatar className={className} $size={size} $index={index} />
  );
};

const avatarStyles = css<{ $size?: string; $index?: number }>`
  position: relative;
  overflow: hidden;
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

const AvatarFrame = styled.div<{ $size?: string; $index?: number }>`
  ${avatarStyles}
`;

const PlaceholderAvatar = styled.div<{ $size?: string; $index?: number }>`
  ${avatarStyles}
  background-color: ${(props) => props.theme.colors.scale_3};
`;
