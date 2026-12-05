"use client";

import { useEffect, useState } from "react";
import styled from "styled-components";

import { Filter } from "@/components/Filter/Filter";
import { Link } from "@/design-system/Link/Link";
import { Title } from "@/design-system/Title/Title";
import type { CmsTag } from "@/lib/cms";
import { slugify } from "@/utils/slugify";

export type TagsIndexProps = {
  tags: CmsTag[];
};

export const TagsIndex = ({ tags }: TagsIndexProps) => {
  const [filterTerm, setFilterTerm] = useState("");
  const [filterResult, setFilterResult] = useState(tags);

  useEffect(() => {
    setFilterResult(
      tags.filter(({ tag }) =>
        tag.toLowerCase().includes(filterTerm.toLowerCase()),
      ),
    );
  }, [filterTerm, tags]);

  return (
    <>
      <Title>tags</Title>
      <Filter setFilterTerm={setFilterTerm} path="/posts" />
      <TagContainer>
        {filterResult.map(({ tag, id }) => (
          <Tag to={`/tags/${slugify(tag)}`} key={id}>
            <h2>{tag}</h2>
          </Tag>
        ))}
      </TagContainer>
    </>
  );
};

const TagContainer = styled.div`
  display: grid;
  grid-gap: 2rem;
  margin: 2rem 0 2rem 0;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));

  @media (max-width: 700px) {
    grid-template-columns: repeat(auto-fit, minmax(50%, 1fr));
  }

  @media (max-width: 450px) {
    grid-template-columns: repeat(auto-fit, minmax(100%, 1fr));
  }
`;

const Tag = styled(Link)`
  display: inline-block;
  padding: 1rem;
  background-color: ${(props) => props.theme.colors.scale_6};

  h2 {
    font-size: 1.6rem;
    transition: 0s;
  }

  &:hover {
    background-color: ${(props) => props.theme.colors.scale_4};
    h2 {
      color: ${(props) => props.theme.colors.scale_6};
    }
  }
`;
