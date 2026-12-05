"use client";

import NextLink from "next/link";
import styled from "styled-components";

import { chromaticAbberation } from "@/design-system/Animations/animations";

export type LinkOverlayProps = {
  to: string;
  /** Accessible name of the link; the overlay has no text of its own. */
  label: string;
};

/**
 * A box that is clickable as a whole and can still contain other links.
 *
 * HTML does not allow <a> inside <a>, so the box is not itself the link.
 * Instead an empty link is stretched across the box, underneath its content:
 *
 *   <LinkBox>
 *     <LinkOverlay to="/posts/hello" label="Hello" />
 *     <h2>Hello</h2>
 *     <Link to="/zorg">zorg</Link>
 *   </LinkBox>
 *
 * The content lets the pointer through to the overlay. Links inside it don't,
 * and because they are painted above the overlay they are hit first.
 */
export const LinkOverlay = ({ to, label }: LinkOverlayProps) => (
  <StyledLinkOverlay href={to} aria-label={label} />
);

const StyledLinkOverlay = styled(NextLink)`
  position: absolute;
  inset: 0;
  z-index: -1;

  &:focus-visible {
    outline: none;
  }
`;

export const LinkBox = styled.div`
  position: relative;
  /* Own stacking context, so the overlay's z-index: -1 stays inside the box. */
  isolation: isolate;
  pointer-events: none;

  a {
    pointer-events: auto;
  }

  /* Hovering the box is hovering a link, so its text glitches like one. */
  &:hover {
    ${chromaticAbberation}
  }

  /* The overlay sits under the content, so the box draws its focus ring. */
  &:has(> ${StyledLinkOverlay}:focus-visible) {
    outline: auto 1px Highlight;
    outline: auto 1px -webkit-focus-ring-color;
  }
`;
