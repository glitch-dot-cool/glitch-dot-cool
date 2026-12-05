"use client";

import styled from "styled-components";

import { PostHeader } from "@/components/Posts/PostHeader/PostHeader";
import { MarkdownHTML } from "@/components/Transforms/MarkdownHTML";
import { Button } from "@/design-system/Button/Button";
import { Tag } from "@/design-system/Tag/Tag";
import type { PostDetail } from "@/lib/cms";
import { formatPostDate } from "@/utils/formatPostDate";

export type PostArticleProps = {
  post: PostDetail;
};

export const PostArticle = ({ post }: PostArticleProps) => {
  return (
    <PostLayout>
      <PostHeader
        title={post.title}
        publishDate={formatPostDate(post.published_date)}
        authors={post.authors.map((author) => ({
          id: author.id,
          author_name: author.author_name,
          avatar: author.avatar,
        }))}
      />

      <PostFormatting>
        <MarkdownHTML source={post.body ?? ""} />
      </PostFormatting>

      <Links>
        {post.links.length ? (
          <>
            <LinkHeader>links:</LinkHeader>
            <LinkGroup>
              {post.links.map((link) => (
                <Button key={link.id} href={link.url}>
                  {link.title}
                </Button>
              ))}
            </LinkGroup>
          </>
        ) : null}

        {post.tags.length ? (
          <>
            <LinkHeader>tags:</LinkHeader>
            <LinkGroup>
              {post.tags.map(({ tag, id }) => (
                <Tag key={id}>{tag}</Tag>
              ))}
            </LinkGroup>
          </>
        ) : null}
      </Links>
    </PostLayout>
  );
};

/** Instant-nav shell placeholder while `params` + post data stream in. */
export function PostArticleFallback() {
  return <PostLayout aria-hidden />;
}

const PostLayout = styled.div`
  display: block;
  width: calc(1920px - (65vw));
  margin: 0 auto;
  max-width: 100%;
  transition: 0.2s ease-out all;

  @media only screen and (min-width: 1921px) {
    min-width: 600px;
  }
`;

const Links = styled.div`
  margin-top: 2rem;
`;

const LinkGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  margin: 1rem 0 1rem 0;

  a {
    margin-right: 1rem;
    margin-bottom: 1rem;
  }
`;

const LinkHeader = styled.p`
  ${({ theme }) => theme.text.baseMonoMixin}
  font-size: 1.6rem;
`;

const PostFormatting = styled.div`
  p,
  pre {
    margin-bottom: 2rem;
  }

  a {
    text-decoration: underline;
  }
`;
