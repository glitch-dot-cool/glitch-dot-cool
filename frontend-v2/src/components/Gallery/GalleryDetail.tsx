"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import styled from "styled-components";

import { Flex } from "@/design-system/Flex/Flex";
import { Link } from "@/design-system/Link/Link";
import { slugify } from "@/utils/slugify";

export type GalleryDetailNeighbor = {
  title: string;
};

export type GalleryDetailProps = {
  author: string;
  prev: GalleryDetailNeighbor;
  next: GalleryDetailNeighbor;
  description: string;
  title: string;
};

export const GalleryDetail = ({
  author,
  prev,
  next,
  description,
  title,
}: GalleryDetailProps) => {
  const router = useRouter();
  const base = `/${slugify(author)}/gallery`;

  useEffect(() => {
    const keyboardNavigation = (e: KeyboardEvent) => {
      switch (e.key) {
        case "ArrowLeft":
          router.push(`${base}/${slugify(prev.title)}`);
          break;
        case "ArrowRight":
          router.push(`${base}/${slugify(next.title)}`);
          break;
        default:
          break;
      }
    };

    document.addEventListener("keydown", keyboardNavigation);
    return () => {
      document.removeEventListener("keydown", keyboardNavigation);
    };
  }, [base, next.title, prev.title, router]);

  return (
    <DetailsContainer>
      <h3>{title}</h3>
      <Description>{description}</Description>

      <NavContainer justify="space-between">
        <Link to={`${base}/${slugify(prev.title)}`}>
          <Button type="button">prev</Button>
        </Link>
        <Link to={`${base}/${slugify(next.title)}`}>
          <Button type="button">next</Button>
        </Link>
      </NavContainer>

      <Link to={base}>
        <Button type="button">back</Button>
      </Link>
    </DetailsContainer>
  );
};

const DetailsContainer = styled.div`
  position: sticky;
  top: 43.5rem;
  display: flex;
  width: calc(100% - 6rem);
  flex-direction: column;
  background-color: ${(props) => props.theme.colors.scale_6};
  padding: 2rem;
  margin: 3rem 6rem 0 0;

  @media only screen and (max-width: 960px) {
    margin: 0 0 4rem 0;
    width: 100%;
    align-items: center;

    button {
      width: 50%;
    }
  }
`;

const Description = styled.p`
  font-size: 14px;
`;

const StyledButton = styled.button`
  display: inline-block;
  padding: 1rem 2rem;
  min-width: 10rem;
  background-color: ${(props) => props.theme.colors.scale_4};
  color: ${(props) => props.theme.colors.scale_0};
  border: none;
  transition: 0.2s ease all;

  &:hover {
    cursor: pointer;
    background-color: ${(props) => props.theme.colors.scale_2};
    color: ${(props) => props.theme.colors.scale_6};
  }
`;

const Button = styled(StyledButton)`
  padding: 0.5rem 1rem;
  background-color: ${(props) => props.theme.colors.scale_4};
  color: ${(props) => props.theme.colors.scale_3};
  margin-top: 2rem;
  width: 100%;
  border: 1px solid ${({ theme }) => theme.colors.scale_6};

  &:hover {
    color: ${(props) => props.theme.colors.scale_6};
  }
`;

const NavContainer = styled(Flex)`
  a:first-of-type {
    @media only screen and (max-width: 960px) {
      margin-right: 2rem;
    }
  }
`;
