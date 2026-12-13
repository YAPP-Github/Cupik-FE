import Link from "next/link";
import type { ReactNode } from "react";

import { POST_CATEGORY_LABELS } from "../model/post-category";
import {
  POST_LIST_CATEGORY_FILTERS,
  type PostListCategoryFilter,
  serializePostListSearchParams,
} from "../model/post-list-search-params";
import { filterPostsByCategory, SAMPLE_POSTS } from "../model/sample-posts";

interface PostListPageProps {
  categoryFilter: PostListCategoryFilter;
}

export function PostListPage({ categoryFilter }: PostListPageProps): ReactNode {
  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-8">
      <h1 className="text-2xl font-semibold">글 목록</h1>
      <nav aria-label="카테고리" className="mt-4 flex gap-2">
        {POST_LIST_CATEGORY_FILTERS.map((filter) => (
          <Link
            key={filter}
            href={serializePostListSearchParams("/posts", { category: filter })}
            aria-current={filter === categoryFilter ? "page" : undefined}
            className="rounded-full border border-zinc-300 px-3 py-1 text-sm aria-[current=page]:border-zinc-900 aria-[current=page]:bg-zinc-900 aria-[current=page]:text-white dark:border-zinc-700 dark:aria-[current=page]:border-white dark:aria-[current=page]:bg-white dark:aria-[current=page]:text-black"
          >
            {filter === "all" ? "전체" : POST_CATEGORY_LABELS[filter]}
          </Link>
        ))}
      </nav>
      <ul className="mt-6 divide-y divide-zinc-200 dark:divide-zinc-800">
        {filterPostsByCategory(SAMPLE_POSTS, categoryFilter).map((post) => (
          <li key={post.id}>
            <Link href={`/posts/${post.id}`} className="flex items-center justify-between py-3">
              <span>{post.title}</span>
              <span className="text-sm text-zinc-500">{POST_CATEGORY_LABELS[post.category]}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
