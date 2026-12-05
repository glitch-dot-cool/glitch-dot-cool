"use client";

import { useEffect, useState } from "react";
import styled from "styled-components";

import { CmsImage } from "@/components/CmsImage/CmsImage";
import { flicker } from "@/design-system/Animations/animations";
import type { ImageAsset } from "@/lib/cms";

import { HoverLink, type HoverLinkCoords } from "./HoverLink";

export type AboutProps = {
  images: readonly [ImageAsset, ImageAsset, ImageAsset, ImageAsset];
};

// Smooths out the initial jerkiness caused by mouse coords being
// initialized to null/0 by assuming the user clicked "about" in the nav
// and seeding coords near that screen ratio.
const setInitialCoords = (): HoverLinkCoords => {
  if (typeof window !== "undefined") {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const X_RATIO = 0.547;
    const Y_RATIO = 0.074;

    return {
      x: width * X_RATIO,
      y: height * Y_RATIO,
    };
  }

  // hardcoded values for 1080p
  return {
    x: 1050,
    y: 70,
  };
};

const throttle = <T extends unknown[]>(
  callback: (...args: T) => void,
  interval: number,
) => {
  let enableCall = true;

  return (...args: T) => {
    if (!enableCall) return;

    enableCall = false;
    callback(...args);
    setTimeout(() => {
      enableCall = true;
    }, interval);
  };
};

export const About = ({ images }: AboutProps) => {
  const [coords, setCoords] = useState<HoverLinkCoords>(setInitialCoords);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleMouseMove = ({ clientX, clientY }: MouseEvent) => {
      setCoords({ x: clientX, y: clientY });
    };

    const throttledMouseMove = throttle(handleMouseMove, 12);
    window.addEventListener("mousemove", throttledMouseMove);

    return () => {
      window.removeEventListener("mousemove", throttledMouseMove);
    };
  }, []);

  return (
    <Wrapper
      lang="en"
      style={{
        transform: `rotate3d(${coords.x}, ${coords.y}, 1, ${
          coords.x * -0.01 + coords.y * -0.01
        }deg)`,
      }}
    >
      <Grid>
        <HoverLink coords={coords} sectionID="members">
          <p>
            <GlitchDotCool>glitch[dot]cool</GlitchDotCool> is a collective of
            producers, sound designers, programmers, and visual artists orbiting
            the glitch aesthetic, founded in 2019.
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
            transform: `translateZ(${coords.x / 20}px)`,
          }}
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
            transform: `translateZ(${coords.x / 20}px)`,
          }}
        />
        <HoverLink coords={coords} sectionID="publishing">
          <p>
            we are a collectively operated publishing platform, releasing sample
            packs, albums, and educational content.
          </p>
        </HoverLink>
        <HoverLink coords={coords} sectionID="home">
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
            transform: `translateZ(${coords.x / 20}px)`,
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
            transform: `translateZ(${coords.x / 20}px)`,
          }}
        />
        <HoverLink coords={coords} sectionID="discord">
          <p>
            we also run a large discord server with an active community of
            audiovisual creatives and a focus on education, collaboration, and
            camaraderie.
          </p>
        </HoverLink>
      </Grid>
    </Wrapper>
  );
};

const Wrapper = styled.div`
  padding: 4rem;
  border-radius: 5px;
  background-color: ${(props) => props.theme.colors.scale_6};
  hyphens: auto;
  color: ${(props) => props.theme.colors.scale_1};
  transform-style: preserve-3d;
  box-shadow:
    inset 0px 0px 20px ${({ theme }) => theme.colors.box_shadow},
    0px 0px 10px ${({ theme }) => theme.colors.box_shadow};

  p,
  strong {
    transform: translateZ(75px);
    font-size: 1.6rem;
  }

  strong {
    filter: ${({ theme }) =>
      `drop-shadow(0px 0px 3px ${theme.colors.scale_0})`};
  }

  @media (min-width: 1000px) {
    margin-top: 8rem;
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
