import type { ReactNode } from "react";

import { loadPostListSearchParams, PostListPage } from "@/pages/post-list";

export default async function Page({ searchParams }: PageProps<"/posts">): Promise<ReactNode> {
  const { category } = await loadPostListSearchParams(searchParams);
  return <PostListPage categoryFilter={category} />;
}
