"use client";

import styled from "styled-components";

import { Title } from "@/design-system/Title/Title";
import { UserCard } from "@/design-system/UserCard/UserCard";
import type { AuthorDetail } from "@/lib/cms";

export type MembersListProps = {
  authors: AuthorDetail[];
};

const mapRange = (
  value: number,
  start1: number,
  stop1: number,
  start2: number,
  stop2: number,
) => ((value - start1) / (stop1 - start1)) * (stop2 - start2) + start2;

const colorMap: Record<number, string> = {
  0: "red",
  1: "yellow",
  2: "green",
};

function sortByRecency(members: AuthorDetail[]) {
  return members
    .filter((member) => member.author_name !== "glitch.cool")
    .filter((member) => member.posts.length > 0)
    .map((member) => ({
      ...member,
      timestamp: new Date(
        Math.max(
          ...member.posts.map((p) => new Date(p.published_date).getTime()),
        ),
      ),
    }))
    .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
    .map((member, index, arr) => {
      const color =
        colorMap[Math.round(mapRange(index, 0, Math.max(arr.length - 1, 1), 2, 0))];
      return { ...member, color };
    });
}

export const MembersList = ({ authors }: MembersListProps) => {
  const members = sortByRecency(authors);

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
            recency={member.color}
            lastPosted={member.timestamp}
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
