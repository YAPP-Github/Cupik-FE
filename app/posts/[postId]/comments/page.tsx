import type { ReactNode } from "react";

import { PostCommentsPage } from "@/pages/post-comments";

export default async function Page({
  params,
}: PageProps<"/posts/[postId]/comments">): Promise<ReactNode> {
  const { postId } = await params;
  return <PostCommentsPage postId={postId} />;
}
