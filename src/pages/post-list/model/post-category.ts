export type PostCategory = "food" | "travel" | "fashion";

/** 필터 탭 순서. 원본은 PostCategory 유니온이다 */
export const POST_CATEGORIES = [
  "food",
  "travel",
  "fashion",
] as const satisfies readonly PostCategory[];

export const POST_CATEGORY_LABELS: Record<PostCategory, string> = {
  food: "음식",
  travel: "여행",
  fashion: "패션",
};
