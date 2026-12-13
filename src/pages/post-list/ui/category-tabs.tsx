"use client";

import type { ReactNode } from "react";

const CATEGORY_TABS = [
  { id: "all", label: "전체" },
  { id: "food", label: "음식" },
  { id: "travel", label: "여행" },
  { id: "fashion", label: "패션" },
];

interface CategoryTabsProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

export function CategoryTabs({ selectedCategory, onCategoryChange }: CategoryTabsProps): ReactNode {
  return (
    <nav className="flex gap-2">
      {CATEGORY_TABS.map((tab) => (
        <button
          key={tab.id}
          type="button"
          aria-pressed={tab.id === selectedCategory}
          onClick={() => onCategoryChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  );
}
