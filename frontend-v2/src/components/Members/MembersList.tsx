"use client";

import styled from "styled-components";

import { Title } from "@/design-system/Title/Title";
import { UserCard } from "@/design-system/UserCard/UserCard";
import type { AuthorDetail } from "@/lib/cms";

export type MembersListProps = {
  authors: AuthorDetail[];
};

function formatMembersForDisplay(members: AuthorDetail[]) {
  return members
    .filter((member) => member.author_name !== "glitch.cool")
    .filter((member) => member.posts.length > 0)
    .sort((a, b) => a.author_name.localeCompare(b.author_name));
}

export const MembersList = ({ authors }: MembersListProps) => {
  const members = formatMembersForDisplay(authors);

  return (
    <>
      <Title>members</Title>
      <CardContainer>
        {members.map((member) => (
          <UserCard
            key={member.id}
            user={{
              author_name: member.author_name,
              avatar: member.avatar,
            }}
          />
        ))}
      </CardContainer>
    </>
  );
};

const CardContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  margin-bottom: 2rem;
`;
