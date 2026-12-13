"use client";

import styled from "styled-components";

import { Carousel } from "@/design-system/Carousel/Carousel";
import { CategoryList } from "@/design-system/CategoryList/CategoryList";
import { PostCard } from "@/design-system/PostCard/PostCard";
import { Title } from "@/design-system/Title/Title";
import type { PostSummary } from "@/lib/cms";

export type HomeViewProps = {
  carouselPosts: PostSummary[];
  recent: PostSummary[];
  communityPosts: PostSummary[];
};

export const HomeView = ({
  carouselPosts,
  recent,
  communityPosts,
}: HomeViewProps) => {
  return (
    <PostsContainer>
      <Projects>projects &amp; releases</Projects>
      <Carousel>
        {carouselPosts.map((post, index) => (
          <PostCard
            key={post.id}
            post={{
              title: post.title,
              type: post.type,
              authors: post.authors,
              thumbnail: post.thumbnail!,
            }}
            lift={false}
            preload={index < 2}
          />
        ))}
      </Carousel>
      <CategoryLists>
        <Category>
          <CategoryHeaders>recent posts</CategoryHeaders>
          <CategoryList posts={recent} />
        </Category>
        <Category>
          <CategoryHeaders>community posts</CategoryHeaders>
          <CategoryList posts={communityPosts} />
        </Category>
      </CategoryLists>
    </PostsContainer>
  );
};

export function HomeFallback() {
  return (
    <PostsContainer>
      <Projects>projects &amp; releases</Projects>
      <CarouselPlaceholder />
      <CategoryLists>
        <Category>
          <CategoryHeaders>recent posts</CategoryHeaders>
          <ListPlaceholder />
        </Category>
        <Category>
          <CategoryHeaders>community posts</CategoryHeaders>
          <ListPlaceholder />
        </Category>
      </CategoryLists>
    </PostsContainer>
  );
}

const PostsContainer = styled.div`
  &:last-child {
    margin-bottom: 2rem;
  }

  @media only screen and (max-width: ${(props) =>
      props.theme.measurements.breakpointMobileNav}px) {
    margin-top: 2rem;
  }

  @media only screen and (max-width: 400px) {
    margin-top: 1rem;
  }
`;

const CategoryHeaders = styled(Title)`
  margin-bottom: 2rem;
  user-select: none;

  @media (max-width: 1200px) {
    margin: 2rem 0;
  }
`;

const Category = styled.div`
  min-width: 40%;
  max-width: 35vw;

  @media (max-width: 1200px) {
    max-width: 100%;
  }
`;

const CategoryLists = styled.div`
  display: flex;
  justify-content: space-around;
  width: 100%;
  margin-top: 6rem;

  @media (max-width: 1200px) {
    flex-direction: column;
    justify-content: center;
    margin-top: 0;
  }
`;

const CarouselPlaceholder = styled.div`
  min-height: 22rem;
  margin: 2rem;
  background: ${({ theme }) => theme.colors.scale_4};

  @media only screen and (max-width: 1100px) {
    margin: 0;
  }
`;

const ListPlaceholder = styled.div`
  height: 480px;
  background: ${({ theme }) => theme.colors.card_odd};
`;

const Projects = styled(Title)`
  margin-left: calc(20px + (36px + 1.5vw));
  margin-top: 4rem;

  @media only screen and (max-width: 1090px) {
    margin-bottom: 2rem;
  }

  @media only screen and (max-width: ${(props) =>
      props.theme.measurements.breakpointMobileNav}px) {
    margin: 0 0 2rem 0;
  }
`;
