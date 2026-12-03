import { Suspense } from "react";
import type { Metadata } from "next";

import { HomeFallback, HomeView } from "@/components/Home/HomeView";
import { listPosts } from "@/lib/cms";
import { POST_TYPE } from "@/lib/postType";
import { formatPostDate } from "@/utils/formatPostDate";

export const metadata: Metadata = {
  title: "home",
};

export default function HomePage() {
  return (
    <Suspense fallback={<HomeFallback />}>
      <HomePosts />
    </Suspense>
  );
}

async function HomePosts() {
  const posts = await listPosts({ skipFrontpage: false, limit: 120 });

  const carouselPosts = posts
    .filter(
      (post) =>
        post.type === POST_TYPE.release || post.type === POST_TYPE.project,
    )
    .filter((post) => post.thumbnail)
    .slice(0, 10);

  if (carouselPosts.length > 0) {
    const last = carouselPosts.pop();
    if (last) {
      carouselPosts.unshift(last);
    }
  }

  const recent = posts
    .filter((post) => post.type === POST_TYPE.blog && post.authors[0])
    .slice(0, 51)
    .map((post) => ({
      ...post,
      published_date: formatPostDate(post.published_date, "short"),
    }));

  const communityPosts = posts
    .filter((post) => post.type === POST_TYPE.community)
    .slice(0, 51)
    .map((post) => ({
      ...post,
      published_date: formatPostDate(post.published_date, "short"),
    }));

  return (
    <HomeView
      carouselPosts={carouselPosts}
      recent={recent}
      communityPosts={communityPosts}
    />
  );
}
