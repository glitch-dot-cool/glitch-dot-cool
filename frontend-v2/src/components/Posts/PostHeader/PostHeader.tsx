"use client";

import styled from "styled-components";

import { UserCard, type UserCardUser } from "@/design-system/UserCard/UserCard";

export type PostHeaderAuthor = UserCardUser & {
  id: string;
};

export type PostHeaderProps = {
  title: string;
  publishDate: string;
  authors?: PostHeaderAuthor[] | null;
};

export const PostHeader = ({
  title,
  authors,
  publishDate,
}: PostHeaderProps) => {
  const avatarSize = authors && authors.length > 2 ? "micro" : "small";
  const noAuthors = !authors?.length;

  return (
    <div>
      <h1>{title}</h1>
      <Date $noAuthors={noAuthors}>{publishDate.toLowerCase()}</Date>
      {authors?.length ? (
        <Authors>
          <By $size={avatarSize}>by</By>
          {authors.map((author, index) => (
            <UserCard
              index={index}
              key={author.id}
              size={avatarSize}
              user={author}
            />
          ))}
        </Authors>
      ) : null}
    </div>
  );
};

const Authors = styled.div`
  display: flex;
  margin: 1rem 0 4rem 0;
  align-items: center;
`;

const Date = styled.h5<{ $noAuthors: boolean }>`
  font-family: var(--font-roboto-mono), monospace;
  font-weight: 400;
  letter-spacing: -0.5px;
  color: ${(props) => props.theme.colors.scale_2};
  opacity: 0.8;
  margin: ${({ $noAuthors }) => $noAuthors && "0 0 4rem 0"};
`;

const By = styled.p<{ $size: string }>`
  font-weight: bold;
  margin-right: ${({ $size }) => ($size === "micro" ? "3.25rem" : "1.5rem")};
`;
