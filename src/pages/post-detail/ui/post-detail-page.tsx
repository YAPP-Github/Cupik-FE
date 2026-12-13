import Link from "next/link";
import type { ReactNode } from "react";

export function PostDetailPage({ postId }: { postId: string }): ReactNode {
  return (
    <>
      <h1>post detail page: {postId}</h1>
      <Link href={`/posts/${postId}/comments`}>댓글 보기</Link>
    </>
  );
}
