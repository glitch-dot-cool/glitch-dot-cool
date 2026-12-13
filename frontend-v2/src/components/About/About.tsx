"use client";

import { useRef, type PointerEvent } from "react";
import styled from "styled-components";

import { CmsImage } from "@/components/CmsImage/CmsImage";
import { flicker } from "@/design-system/Animations/animations";
import type { ImageAsset } from "@/lib/cms";

import { HoverLink, type HoverLinkCoords } from "./HoverLink";

export type AboutProps = {
  images: readonly [ImageAsset, ImageAsset, ImageAsset, ImageAsset];
};

const REST_TILT: HoverLinkCoords = { x: 0, y: 0 };
const REST_COORDS: HoverLinkCoords = { x: 0, y: 0 };
const MAX_TILT_DEG = 14;
const LAYER_DEPTH = 40;

function clampUnit(value: number): number {
  return Math.min(1, Math.max(-1, value));
}

/** Normalized pointer offset from the section center, each axis in [-1, 1]. */
export function tiltFromPointer(
  clientX: number,
  clientY: number,
  rect: Pick<DOMRect, "left" | "top" | "width" | "height">,
): HoverLinkCoords {
  if (rect.width === 0 || rect.height === 0) {
    return REST_TILT;
  }

  return {
    x: clampUnit(((clientX - rect.left) / rect.width) * 2 - 1),
    y: clampUnit(((clientY - rect.top) / rect.height) * 2 - 1),
  };
}

/**
 * Tilt so the corner under the pointer recedes from the camera.
 */
export function aboutTiltTransform(tilt: HoverLinkCoords): string {
  const rotateX = tilt.y * -MAX_TILT_DEG;
  const rotateY = tilt.x * MAX_TILT_DEG;
  return `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
}

const REST_TRANSFORM = aboutTiltTransform(REST_TILT);

export const About = ({ images }: AboutProps) => {
  const hitAreaRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const applyTilt = (tilt: HoverLinkCoords) => {
    if (cardRef.current) {
      cardRef.current.style.transform = aboutTiltTransform(tilt);
    }
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const rect = hitAreaRef.current?.getBoundingClientRect();
    if (!rect) return;
    applyTilt(tiltFromPointer(event.clientX, event.clientY, rect));
  };

  const handlePointerLeave = () => {
    applyTilt(REST_TILT);
  };

  return (
    <HitArea
      ref={hitAreaRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <Wrapper ref={cardRef} lang="en" style={{ transform: REST_TRANSFORM }}>
        <Grid>
          <HoverLink
            coords={REST_COORDS}
            depth={LAYER_DEPTH}
            sectionID="members"
          >
            <p>
              <GlitchDotCool>glitch[dot]cool</GlitchDotCool> is a collective of
              producers, sound designers, programmers, and visual artists
              orbiting the glitch aesthetic, founded in 2019.
            </p>
          </HoverLink>

          <Img
            src={images[0].src}
            alt={images[0].alt}
            width={images[0].width ?? 800}
            height={images[0].height ?? 600}
            sizes="(max-width: 1000px) 50vw, 25vw"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `translateZ(${LAYER_DEPTH}px)`,
            }}
            preload
          />
          <Img
            src={images[1].src}
            alt={images[1].alt}
            width={images[1].width ?? 800}
            height={images[1].height ?? 600}
            sizes="(max-width: 1000px) 50vw, 25vw"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `translateZ(${LAYER_DEPTH}px)`,
            }}
            preload
          />
          <HoverLink
            coords={REST_COORDS}
            depth={LAYER_DEPTH}
            sectionID="publishing"
          >
            <p>
              we are a collectively operated publishing platform, releasing
              sample packs, albums, and educational content.
            </p>
          </HoverLink>
          <HoverLink coords={REST_COORDS} depth={LAYER_DEPTH} sectionID="home">
            <p>
              we seek to promote and encourage the development of burgeoning
              fields at the intersection of technology and the arts.
            </p>
          </HoverLink>
          <Img
            src={images[2].src}
            alt={images[2].alt}
            width={images[2].width ?? 800}
            height={images[2].height ?? 600}
            sizes="(max-width: 1000px) 50vw, 25vw"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `translateZ(${LAYER_DEPTH}px)`,
            }}
          />
          <Img
            src={images[3].src}
            alt={images[3].alt}
            width={images[3].width ?? 800}
            height={images[3].height ?? 600}
            sizes="(max-width: 1000px) 50vw, 25vw"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `translateZ(${LAYER_DEPTH}px)`,
            }}
          />
          <HoverLink
            coords={REST_COORDS}
            depth={LAYER_DEPTH}
            sectionID="discord"
          >
            <p>
              we also run a large discord server with an active community of
              audiovisual creatives and a focus on education, collaboration, and
              camaraderie.
            </p>
          </HoverLink>
        </Grid>
      </Wrapper>
    </HitArea>
  );
};

const HitArea = styled.div`
  @media (min-width: 1000px) {
    margin-top: 8rem;
  }
`;

const Wrapper = styled.div`
  padding: 4rem;
  border-radius: 5px;
  background-color: ${(props) => props.theme.colors.scale_6};
  hyphens: auto;
  color: ${(props) => props.theme.colors.scale_1};
  transform-style: preserve-3d;
  transform-origin: center center;
  transition: transform 120ms ease-out;
  box-shadow: 0px 0px 10px ${({ theme }) => theme.colors.box_shadow};

  p,
  strong {
    transform: translateZ(75px);
    font-size: 1.6rem;
  }

  strong {
    filter: ${({ theme }) =>
      `drop-shadow(0px 0px 3px ${theme.colors.scale_0})`};
  }

  @media (max-width: 400px) {
    padding: 2rem;
  }
`;

const Img = styled(CmsImage)`
  transform: translateZ(75px);
  box-shadow:
    0px 0px 10px ${({ theme }) => theme.colors.box_shadow},
    0px 0px 20px ${({ theme }) => theme.colors.box_shadow};
  transform-style: preserve-3d;
  grid-column: span 2;
  width: 100%;
  height: 100%;
  object-fit: cover;

  @media (max-width: 1000px) {
    grid-column: span 1;
  }

  @media (max-width: 500px) {
    max-height: 100px;
    grid-column: span 3;
  }
`;

const Grid = styled.div`
  width: 100%;
  display: grid;
  grid-gap: 2rem;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(4, minmax(50px, 100px));

  ${Img}:nth-last-child(2) {
    filter: ${({ theme }) => (theme.isDark ? "invert(1)" : "none")};
    // acct for the box shadow being inverted in dark mode
    box-shadow:
      0px 0px 10px
        ${({ theme }) =>
          theme.isDark ? theme.colors.scale_1 : theme.colors.box_shadow},
      0px 0px 20px
        ${({ theme }) =>
          theme.isDark ? theme.colors.scale_1 : theme.colors.box_shadow};
  }

  @media (max-width: 500px) {
    grid-template-rows: repeat(8, minmax(50px, 100px));

    ${Img}:nth-child(2) {
      grid-row-start: 1;
    }

    ${Img}:nth-last-child(3) {
      grid-row-start: 5;
    }
  }
`;

const GlitchDotCool = styled.strong`
  animation: ${flicker} 0.3s backwards 1;
`;
