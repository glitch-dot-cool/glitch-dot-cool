"use client";

import styled from "styled-components";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronRight,
  faChevronLeft,
} from "@fortawesome/free-solid-svg-icons";

export const TRANSPORT_CHEVRON_TYPES = ["PREV", "NEXT"] as const;

export type TransportChevronType = (typeof TRANSPORT_CHEVRON_TYPES)[number];

export type TransportChevronProps = {
  type: TransportChevronType;
  onClick: () => void;
};

export const TransportChevron = ({ type, onClick }: TransportChevronProps) => {
  switch (type) {
    case "PREV":
      return <Icon icon={faChevronLeft} $type={type} onClick={onClick} />;
    case "NEXT":
      return <Icon icon={faChevronRight} $type={type} onClick={onClick} />;
    default: {
      throw new Error(
        `Invalid type prop - must be one of 'PREV' or 'NEXT': ${type}`,
      );
    }
  }
};

const Icon = styled(FontAwesomeIcon)<{ $type: TransportChevronType }>`
  font-size: calc(18px + 1.5vw);
  margin: ${({ $type }) => ($type === "PREV" ? "0 2rem 0 0" : "0 0 0 2rem")};
  transition:
    100ms ease-out transform,
    150ms ease-out opacity;
  will-change: transform;
  color: ${({ theme }) => theme.colors.scale_1};

  &:hover {
    cursor: pointer;
    transform: scale(1.075);
    opacity: 0.85;
  }

  &:active {
    transform: scale(0.9);
  }

  @media only screen and (max-width: ${(props) =>
      props.theme.measurements.breakpointMobileNav}px) {
    display: none;
  }
`;
