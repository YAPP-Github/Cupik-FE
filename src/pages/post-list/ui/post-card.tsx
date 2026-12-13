import Link from "next/link";
import type { ReactNode } from "react";

import { calculateAuthorPostCount, formatLikeLabel, type Post } from "../model/sample-posts";

interface PostCardProps {
  post: Post;
  isCompact?: boolean;
  showAuthor?: boolean;
  showLikes?: boolean;
  isHighlighted?: boolean;
}

export function PostCard({
  post,
  isCompact,
  showAuthor,
  showLikes,
  isHighlighted,
}: PostCardProps): ReactNode {
  if (isCompact) {
    return <Link href={`/posts/${post.id}`}>{post.title}</Link>;
  }
  return (
    <article className={isHighlighted ? "border-2 border-amber-400 p-4" : "p-4"}>
      <Link href={`/posts/${post.id}`}>{post.title}</Link>
      {showAuthor ? (
        <p>
          {post.authorName} · 글 {calculateAuthorPostCount(post)}개
        </p>
      ) : undefined}
      {showLikes ? <p>{formatLikeLabel(post)}</p> : undefined}
    </article>
  );
}
