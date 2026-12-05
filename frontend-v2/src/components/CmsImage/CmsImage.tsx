"use client";

import NextImage, { type ImageProps as NextImageProps } from "next/image";

export type CmsImageProps = Omit<
  NextImageProps,
  "src" | "alt" | "width" | "height"
> & {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

const DEFAULT_WIDTH = 1200;
const DEFAULT_HEIGHT = 800;

/**
 * next/image wrapper for CMS and site media. Prefer `fill` + a sized parent when
 * CSS controls the box (gallery thumbs, card covers, avatars).
 */
export function CmsImage({
  src,
  alt,
  width,
  height,
  fill,
  sizes,
  ...rest
}: CmsImageProps) {
  if (fill) {
    return <NextImage src={src} alt={alt} fill sizes={sizes} {...rest} />;
  }

  return (
    <NextImage
      src={src}
      alt={alt}
      width={width ?? DEFAULT_WIDTH}
      height={height ?? DEFAULT_HEIGHT}
      sizes={sizes}
      {...rest}
    />
  );
}
