import type { ReactNode } from "react";

import { POPULAR_LIKE_COUNT, SAMPLE_POSTS } from "../model/sample-posts";
import { PostCard } from "./post-card";

export function PostListPage(): ReactNode {
  return (
    <>
      <h1>post list page</h1>
      {SAMPLE_POSTS.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          showAuthor
          showLikes
          isHighlighted={post.likeCount > POPULAR_LIKE_COUNT}
        />
      ))}
    </>
  );
}
