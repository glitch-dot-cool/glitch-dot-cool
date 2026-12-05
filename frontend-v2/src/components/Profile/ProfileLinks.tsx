"use client";

import styled from "styled-components";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faExternalLinkAlt as linkIcon } from "@fortawesome/free-solid-svg-icons";

import { ExternalLink } from "@/design-system/ExternalLink/ExternalLink";

export type ProfileLink = {
  id: string | number;
  title: string;
  url: string;
};

export type ProfileLinksProps = {
  links: ProfileLink[];
};

export const ProfileLinks = ({ links }: ProfileLinksProps) => {
  return (
    <LinkContainer>
      {links.map((link) => (
        <StyledLink key={link.id} url={link.url}>
          <Icon icon={linkIcon} />
          {link.title.toLowerCase()}
        </StyledLink>
      ))}
    </LinkContainer>
  );
};

const Icon = styled(FontAwesomeIcon)`
  font-size: 1.6rem;
  color: ${(props) => props.theme.colors.scale_3};
  margin-right: 0.25rem;
`;

const StyledLink = styled(ExternalLink)`
  font-family: var(--font-roboto-mono), monospace;
  font-size: 13px;
  padding: 0.25rem;

  &:hover {
    background-color: ${(props) => props.theme.colors.scale_4};

    svg path {
      fill: black;
    }
  }
`;

const LinkContainer = styled.div`
  margin-top: 1rem;
  display: flex;
  flex-direction: column;
`;
