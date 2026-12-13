import type { ReactNode } from "react";

const BADGE_LABELS: Record<string, string> = {
  food: "음식",
  travel: "여행",
  fashion: "패션",
};

const BADGE_COLORS: Record<string, string> = {
  food: "bg-red-100",
  travel: "bg-blue-100",
  fashion: "bg-purple-100",
};

interface CategoryBadgeProps {
  category: string;
}

export function CategoryBadge({ category }: CategoryBadgeProps): ReactNode {
  return <span className={BADGE_COLORS[category]}>{BADGE_LABELS[category]}</span>;
}
