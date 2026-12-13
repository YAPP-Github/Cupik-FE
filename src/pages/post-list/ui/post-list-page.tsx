"use client";

import Link from "next/link";
import { type ReactNode, useState } from "react";

import { CATEGORY_QUERY_CODES } from "../model/category-query";
import { SAMPLE_POSTS } from "../model/sample-posts";
import { CategoryBadge } from "./category-badge";
import { PostListToolbar } from "./post-list-toolbar";

const PAGE_SIZE = 10;

export function PostListPage(): ReactNode {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [pageIndex, setPageIndex] = useState(0);
  const categoryQueryCode =
    selectedCategory === "all" ? undefined : CATEGORY_QUERY_CODES[selectedCategory];
  const visiblePosts = SAMPLE_POSTS.filter(
    (post) =>
      categoryQueryCode === undefined || CATEGORY_QUERY_CODES[post.category] === categoryQueryCode,
  ).slice(pageIndex * PAGE_SIZE, (pageIndex + 1) * PAGE_SIZE);

  return (
    <>
      <h1>post list page</h1>
      <PostListToolbar
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        onPageReset={() => setPageIndex(0)}
      />
      <ul>
        {visiblePosts.map((post) => (
          <li key={post.id}>
            <Link href={`/posts/${post.id}`}>{post.title}</Link>
            <CategoryBadge category={post.category} />
          </li>
        ))}
      </ul>
      <button type="button" onClick={() => setPageIndex(pageIndex + 1)}>
        다음
      </button>
    </>
  );
}
