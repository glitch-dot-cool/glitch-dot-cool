"use client";

import {
  faBandcamp,
  faDiscord,
  faFacebook,
  faInstagram,
  faPatreon,
  faSoundcloud,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import styled from "styled-components";

import { flicker } from "@/design-system/Animations/animations";
import { ExternalLink } from "@/design-system/ExternalLink/ExternalLink";
import { lightTheme } from "@/styles/theme";

export type LinkIconsProps = {
  className?: string;
};

export const LinkIcons = ({ className }: LinkIconsProps) => {
  return (
    <IconsContainer className={className}>
      <ExternalLink url="https://glitchdotcool.bandcamp.com/">
        <Icon icon={faBandcamp} />
      </ExternalLink>

      <ExternalLink url="https://soundcloud.com/glitch-dot-cool">
        <Icon icon={faSoundcloud} />
      </ExternalLink>

      <ExternalLink url="https://www.facebook.com/glitchdotcool/">
        <Icon icon={faFacebook} />
      </ExternalLink>

      <ExternalLink url="https://www.instagram.com/glitch.cool/">
        <Icon icon={faInstagram} />
      </ExternalLink>

      <ExternalLink url="https://discord.gg/SrbjHEk">
        <Icon icon={faDiscord} />
      </ExternalLink>

      <ExternalLink url="https://www.patreon.com/cw/glitchdotcool">
        <Icon icon={faPatreon} />
      </ExternalLink>
    </IconsContainer>
  );
};

const IconsContainer = styled.div`
  display: flex;
  justify-content: space-between;

  a {
    text-decoration: none;
  }

  a svg {
    margin-bottom: 0.5rem;
  }

  a:not(:last-of-type) {
    margin-right: 2rem;
  }
`;

const Icon = styled(FontAwesomeIcon)`
  font-size: 2rem;

  &:hover {
    animation: ${flicker} 0.2s forwards;
  }
`;

export const FooterLinks = styled(LinkIcons)`
  svg {
    margin-bottom: 1rem;
    color: ${(props) => props.theme.colors.scale_3};
  }

  a {
    background: transparent !important;
  }

  @media only screen and (max-width: ${lightTheme.measurements
      .breakpointMobileNav}px) {
    display: none;
  }
`;
