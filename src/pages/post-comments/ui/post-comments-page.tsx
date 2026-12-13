import type { ReactNode } from "react";

export function PostCommentsPage({ postId }: { postId: string }): ReactNode {
  return <h1>post comments page: {postId}</h1>;
}
