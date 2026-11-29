"use client";

import { useState, type MouseEventHandler } from "react";
import styled from "styled-components";

import { Avatar, type AvatarImage } from "@/design-system/Avatar/Avatar";
import { Flex } from "@/design-system/Flex/Flex";
import { Link } from "@/design-system/Link/Link";
import { RecencyIndicator } from "@/design-system/RecencyIndicator/RecencyIndicator";
import { slugify } from "@/utils/slugify";

export type UserCardUser = {
  author_name: string;
  avatar?: Array<{
    localFile?: {
      childImageSharp?: {
        fluid?: AvatarImage | null;
      };
    };
  }> | null;
};

export type UserCardProps = {
  user: UserCardUser;
  size?: string;
  color?: string;
  index?: number;
  recency?: string;
  lastPosted?: Date;
};

export const UserCard = ({
  user: { author_name: name, avatar },
  size = "large",
  color,
  index,
  recency,
  lastPosted,
}: UserCardProps) => {
  const imgData = avatar?.[0]?.localFile?.childImageSharp?.fluid ?? null;
  const [isTooltipVisible, setIsTooltipVisible] = useState(false);

  if (size === "micro") {
    return (
      <MicroCard
        to={`/${slugify(name)}`}
        $color={color}
        $index={index}
        onMouseOver={() => setIsTooltipVisible(true)}
        onMouseOut={() => setIsTooltipVisible(false)}
      >
        <Tooltip $isVisible={isTooltipVisible} $index={index}>
          {name}
        </Tooltip>
        <MicroAvatar image={imgData} size="small" index={index} />
      </MicroCard>
    );
  }

  return (
    <Card $size={size} to={`/${slugify(name)}`} $color={color}>
      <Flex
        align="center"
        justify="space-between"
        style={{ width: "100%", background: "transparent" }}
      >
        <Flex align="center">
          <CardAvatar image={imgData} size={size} />
          <Name>{name}</Name>
        </Flex>
        {recency && lastPosted ? (
          <RecencyIndicator recency={recency} lastPosted={lastPosted} />
        ) : null}
      </Flex>
    </Card>
  );
};

const Card = styled(Link)<{ $size?: string; $color?: string }>`
  display: flex;
  align-items: center;
  width: ${(props) => (props.$size === "small" ? `auto` : `calc(50% - 1rem)`)};
  background-color: ${(props) =>
    props.$color ? props.$color : props.theme.colors.scale_6};
  padding: ${(props) => (props.$size === "small" ? `0.75rem 1rem` : `2rem`)};
  margin-top: ${(props) => (props.$size === "small" ? `0` : `2rem`)};
  border-radius: ${(props) => (props.$size === "small" ? `3px` : `0px`)};
  box-shadow: 0px 3px 5px -5px rgba(0, 0, 0, 0.5);
  white-space: nowrap;
  margin-right: ${({ $size }) => $size === "small" && "1rem"};

  h2 {
    font-size: ${(props) =>
      props.$size === "small" ? `1.4rem` : `calc(14px + 0.5vw)`} !important;

    font-weight: ${(props) => (props.$size === "small" ? `400` : `500`)};
  }

  &:hover {
    background-color: ${(props) => props.theme.colors.scale_2};

    h2 {
      color: ${(props) => props.theme.colors.scale_5};
    }
  }

  @media (max-width: 1000px) {
    width: ${(props) => (props.$size === "small" ? `inherit` : `100%`)};
    &:last-child {
      margin-bottom: ${(props) => (props.$size === "small" ? `0` : `2rem`)};
    }
  }
`;

const Name = styled.h2`
  color: ${({ theme }) => theme.colors.scale_0} !important;

  :hover {
    color: ${({ theme }) => theme.colors.scale_6} !important;
  }
`;

const MicroCard = styled(Link)<{
  $color?: string;
  $index?: number;
  onMouseOver?: MouseEventHandler<HTMLAnchorElement>;
  onMouseOut?: MouseEventHandler<HTMLAnchorElement>;
}>`
  width: calc(14px + 4vw);
  height: calc(14px + 4vw);
  max-width: 3rem;
  max-height: 3rem;
  margin: ${({ $index }) => ($index === 0 ? "0" : "0 0 0 -15px")};
`;

const Tooltip = styled.span<{ $isVisible: boolean; $index?: number }>`
  display: ${({ $isVisible }) => ($isVisible ? "inline" : "none")};
  position: absolute;
  margin-top: 8px;
  background-color: black;
  color: white;
  font-family: "Roboto-Mono", monospace;
  font-weight: 100;
  font-size: 1.3rem;
  z-index: 2;
  pointer-events: none;

  :hover + div {
    transform: scale(1.2);
    opacity: 0.9;
  }
`;

const CardAvatar = styled(Avatar)`
  @media (max-width: 400px) {
    display: none;
  }
`;

const MicroAvatar = styled(Avatar)`
  width: calc(14px + 4vw);
  height: calc(14px + 4vw);
  max-width: 3rem;
  max-height: 3rem;
  box-shadow: 0px 0px 0px 1.25px #fff;
  will-change: transform, opacity;
  transition:
    0.1s ease-out transform,
    opacity;

  :hover {
    transform: scale(1.2);
    opacity: 0.9;
  }
`;
