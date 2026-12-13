"use client";

import type { ReactNode } from "react";

import { CategoryTabs } from "./category-tabs";

interface PostListToolbarProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  onPageReset: () => void;
}

export function PostListToolbar({
  selectedCategory,
  onCategoryChange,
  onPageReset,
}: PostListToolbarProps): ReactNode {
  const handleCategoryChange = (category: string): void => {
    onCategoryChange(category);
    onPageReset();
  };
  return (
    <CategoryTabs selectedCategory={selectedCategory} onCategoryChange={handleCategoryChange} />
  );
}
