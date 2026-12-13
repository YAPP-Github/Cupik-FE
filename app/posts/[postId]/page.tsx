import type { ReactNode } from "react";

import { PostDetailPage } from "@/pages/post-detail";

export default async function Page({ params }: PageProps<"/posts/[postId]">): Promise<ReactNode> {
  const { postId } = await params;
  return <PostDetailPage postId={postId} />;
}
