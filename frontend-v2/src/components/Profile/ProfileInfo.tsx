"use client";

import styled from "styled-components";

import { Avatar } from "@/design-system/Avatar/Avatar";
import { Flex } from "@/design-system/Flex/Flex";
import { Link } from "@/design-system/Link/Link";
import type { ImageAsset } from "@/lib/cms";
import { slugify } from "@/utils/slugify";

import { ProfileContact } from "./ProfileContact";
import { ProfileLinks, type ProfileLink } from "./ProfileLinks";

export type ProfileInfoProps = {
  name: string;
  avatar?: ImageAsset | null;
  email?: string;
  location?: string;
  links: ProfileLink[];
};

export const ProfileInfo = ({
  name,
  avatar,
  email,
  location,
  links,
}: ProfileInfoProps) => {
  return (
    <ProfileCard>
      <Flex direction="column" align="center">
        <AvatarNameGroup direction="column" align="center">
          <Link to={`/${slugify(name)}/posts`}>
            <ProfileAvatar image={avatar} />
          </Link>
          <h1>{name}</h1>
        </AvatarNameGroup>
        <ProfileContact location={location} email={email} />
        <ProfileLinks links={links} />
      </Flex>
    </ProfileCard>
  );
};

const ProfileAvatar = styled(Avatar)`
  width: 10rem;
  height: 10rem;
  border-radius: 50%;
  margin: 0 0 2rem 0;
  transition:
    0.2s ease-out opacity,
    0.15s ease-out transform;
  will-change: opacity, transform;

  &:hover {
    opacity: 0.9;
    transform: scale(1.05);
    cursor: pointer;
  }
`;

const ProfileCard = styled.div`
  position: sticky;
  top: 6rem;
  display: inline-block;
  padding: 4rem;
  margin-right: 6rem;
  background-color: ${(props) => props.theme.colors.scale_6};
  align-self: flex-start;
  box-shadow: 0px 3px 5px -5px rgba(0, 0, 0, 0.5);

  h1 {
    white-space: nowrap;
  }

  @media only screen and (max-width: 960px) {
    margin: 0 0 2rem 0;
    width: 100%;
    position: relative;
    top: 0;
    padding: 2rem;
  }
`;

const AvatarNameGroup = styled(Flex)`
  @media only screen and (max-width: 960px) {
    flex-direction: row;
    align-items: center;
    height: 70px;

    ${ProfileAvatar} {
      width: 5rem;
      height: 5rem;
      margin: 0 2rem 0 0;
    }

    h1 {
      margin-left: -15px;
    }
  }
`;
